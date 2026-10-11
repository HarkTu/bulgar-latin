// Bulgar Latin yazım denetimi sözlüğü (Hunspell biçimi) üretir.
// Kaynak: data/bg_BG/bg_BG.dic + bg_BG.aff (bgOffice / LibreOffice, GPL v2).
// Çıktı:  data/bg_Latn/hunspell/bg_Latn.dic, bg_Latn.aff
// Kullanım: npm run build:spell
//
// Yöntem. Kiril ek kuralları doğrudan çevrilemez: я/ю Latin'de önceki harfe göre ä/ü ya da ja/ju olur
// (D-049, D-050), yani aynı Kiril ek farklı köklerde farklı Latin biçim alır. Bu yüzden:
//  1. Her sözcüğün bütün çekimli biçimleri Kiril kurallarla açılır.
//  2. Kök ve her biçim dönüştürücüden geçirilir; Latin kural, ikisinin farkından türetilir
//     (ortak ön ek atılır, kalan uçlar "sök" ve "ekle" olur; koşul kökün son harfleridir).
//  3. Türetilen Latin kurallar aynı köklere yeniden uygulanır. Sonuç 1. adımdaki kümenin Latin
//     karşılığıyla birebir aynı değilse o sözcük bayraksız yazılır ve biçimleri tek tek eklenir.
// Böylece sözlüğün tanıdığı biçimler kümesi, Kiril sözlüğün tanıdıklarının tam Latin karşılığıdır;
// betik bunu en sonda bütün sözlük için yeniden doğrular, tutmazsa dosya yazmaz.
const fs = require("fs");
const path = require("path");
const { toLatin, toCyrillic } = require("./src/translit");

const SRC = path.join(__dirname, "data", "bg_BG");
const OUT = path.join(__dirname, "data", "bg_Latn", "hunspell");

// ---- Kiril .aff: yalnız SFX kuralları
const affLines = fs.readFileSync(path.join(SRC, "bg_BG.aff"), "utf8").normalize("NFC").split(/\r?\n/);
const rules = new Map(); // bayrak -> [{strip, add, re}]
for (const line of affLines) {
  const p = line.trim().split(/\s+/);
  if (p[0] === "PFX") throw new Error("PFX kuralı beklenmiyordu");
  if (p[0] !== "SFX" || p.length < 5 || /^[YN]$/.test(p[2])) continue;   // başlık satırı: SFX F Y n
  const [, flag, strip0, add0, cond] = p;
  if (add0.includes("/")) throw new Error("devam bayrağı beklenmiyordu: " + line);
  const strip = strip0 === "0" ? "" : strip0, add = add0 === "0" ? "" : add0;
  if (!rules.has(flag)) rules.set(flag, []);
  rules.get(flag).push({ strip, add, re: new RegExp((cond === "." ? "" : cond) + "$", "u") });
}

function expandCyr(word, flags) {
  const forms = new Set();
  for (const f of flags) {
    const rs = rules.get(f);
    if (!rs) throw new Error(`tanımsız bayrak ${f}: ${word}`);
    for (const r of rs) {
      if (!word.endsWith(r.strip) || !r.re.test(word)) continue;
      forms.add(word.slice(0, word.length - r.strip.length) + r.add);
    }
  }
  return forms;
}

// ---- Kiril .dic
const dicLines = fs.readFileSync(path.join(SRC, "bg_BG.dic"), "utf8").normalize("NFC").split(/\r?\n/).slice(1);
const entries = dicLines.map(l => l.trim()).filter(Boolean).map(l => {
  const [w, fl = ""] = l.split("/");
  return { w, flags: [...fl] };
});

// Kaynak sözlüğün ek kurallarından doğan hatalı Kiril biçimler: Latin sözlüğe alınmaz.
// "хвърлейа": C bayrağı -й ile biten ada körlemesine "а" ekliyor; doğru sayı biçimi "хвърлея"dır.
// Bulgarcada "йа" dizisi yoktur (D-049), bu yüzden biçim geri de çevrilemez.
const SOURCE_ARTIFACTS = new Set(["хвърлейа"]);
const skipped = [];
// Kaynak sözlükte bulunmayan, ama Latin sözlüğe eklenen sözcükler (Kiril).
// "ѝ": çok sık kullanılan kısa zamir; bgOffice sözlüğünde yok (yalnız "и" var).
const SUPPLEMENT = ["ѝ"];
const sourceEntryCount = entries.length;
for (const w of SUPPLEMENT) entries.push({ w, flags: [], sup: true });

const lat = w => {
  const l = toLatin(w);
  if (toCyrillic(l) !== w) throw new Error(`gidiş-dönüş bozuk: ${w} -> ${l}`);
  return l;
};

// ---- 1-2: açılım ve Latin kural türetme
const latRules = new Map(); // bayrak -> Map(anahtar -> {strip, add, cond})
const want = [];            // her giriş için: {L, flags, forms:Set(Latin)}
let cyrFormCount = 0;
const cyrAll = new Set();   // kaynak sözlüğün açılmış bütün Kiril biçimleri (ek sözcükler hariç)
const latOwner = new Map(); // Latin biçim -> Kiril biçim (çakışma denetimi)
const own = (L, c) => { if (latOwner.has(L) && latOwner.get(L) !== c) throw new Error(`çakışma: ${latOwner.get(L)} / ${c} -> ${L}`); latOwner.set(L, c); };
for (const e of entries) {
  const L = lat(e.w);
  if (!e.sup) cyrAll.add(e.w);
  own(L, e.w);
  const forms = new Set();
  for (const f of e.flags) {
    for (const r of rules.get(f) || (() => { throw new Error(`tanımsız bayrak ${f}`); })()) {
      if (!e.w.endsWith(r.strip) || !r.re.test(e.w)) continue;
      const cf = e.w.slice(0, e.w.length - r.strip.length) + r.add;
      if (!e.sup) cyrAll.add(cf);
      if (SOURCE_ARTIFACTS.has(cf)) { skipped.push(cf); continue; }
      const Lf = lat(cf);
      own(Lf, cf);
      forms.add(Lf);
      let k = 0;
      while (k < L.length && k < Lf.length && L[k] === Lf[k]) k++;
      const strip = L.slice(k), add = Lf.slice(k);
      const cond = strip.length >= 2 ? strip : L.slice(-Math.min(2, L.length));
      if (!latRules.has(f)) latRules.set(f, new Map());
      latRules.get(f).set(`${strip}\t${add}\t${cond}`, { strip, add, cond });
    }
  }
  cyrFormCount += forms.size;
  want.push({ L, flags: e.flags, forms });
}

function expandLat(L, flags) {
  const out = new Set();
  for (const f of flags) {
    for (const r of (latRules.get(f) || new Map()).values()) {
      if (!L.endsWith(r.cond) || !L.endsWith(r.strip)) continue;
      out.add(L.slice(0, L.length - r.strip.length) + r.add);
    }
  }
  return out;
}
const sameSet = (a, b) => a.size === b.size && [...a].every(x => b.has(x));

// ---- 3: doğrulama ve geri çekilme
const dicOut = new Map(); // Latin sözcük -> bayrak kümesi
const addEntry = (w, flags) => {
  if (!dicOut.has(w)) dicOut.set(w, new Set());
  for (const f of flags) dicOut.get(w).add(f);
};
let fallback = 0;
for (const e of want) {
  if (e.flags.length && sameSet(expandLat(e.L, e.flags), e.forms)) {
    addEntry(e.L, e.flags);
  } else {
    if (e.flags.length) fallback++;
    addEntry(e.L, []);
    for (const f of e.forms) addEntry(f, []);
  }
}
// Aynı Latin sözcük birden çok girişten gelip bayrakları birleştiyse yeniden doğrula.
const accepted = new Set();
for (const [w, fl] of dicOut) { accepted.add(w); for (const f of expandLat(w, [...fl])) accepted.add(f); }
const expected = new Set();
for (const e of want) { expected.add(e.L); for (const f of e.forms) expected.add(f); }
if (!sameSet(accepted, expected)) {
  const extra = [...accepted].filter(x => !expected.has(x)).slice(0, 10);
  const missing = [...expected].filter(x => !accepted.has(x)).slice(0, 10);
  throw new Error(`sözlük kümesi tutmuyor; fazla: ${extra.join(", ")} | eksik: ${missing.join(", ")}`);
}

// ---- .aff
const letters = new Map();
for (const w of expected) for (const ch of w.toLowerCase()) letters.set(ch, (letters.get(ch) || 0) + 1);
const tryLower = [...letters.entries()].filter(([c]) => /\p{L}/u.test(c)).sort((a, b) => b[1] - a[1]).map(([c]) => c).join("");
const aff = [
  "# Bulgar Latin yazım denetimi sözlüğü (Hunspell). Üretilmiş dosyadır: gen_spell.js.",
  "# Kaynak: bgOffice bg_BG sözlüğü (LibreOffice dictionaries), GNU GPL v2; bu dosya da GPL v2.",
  "SET UTF-8",
  `TRY ${tryLower}${tryLower.toUpperCase()}`,
  "WORDCHARS -",
  "# Klavye komşulukları (Bulgar Latin - BG Phonetic düzeni)",
  "KEY ävertyuiopšü|asdfghjklďč|zöcžbnm",
  "# Karışan harfler: diakritiksiz yazım",
  "MAP 7", "MAP aä", "MAP oö", "MAP uü", "MAP cč", "MAP sš", "MAP zž", "MAP dď",
  "# Sık yanlışlar: я/ю kuralı (D-049), eski yazım ve yaygın digraflar",
  "REP 16",
  "REP ä ja", "REP ja ä", "REP ü ju", "REP ju ü", "REP iä ija", "REP iü iju",
  "REP ş št", "REP ș št", "REP sht št", "REP sh š", "REP ch č", "REP zh ž", "REP dž ď", "REP dzh ď", "REP ya ja", "REP yu ju",
  "",
];
for (const f of [...latRules.keys()].sort()) {
  const rs = [...latRules.get(f).values()].sort((a, b) => (a.cond + a.strip + a.add).localeCompare(b.cond + b.strip + b.add));
  aff.push(`SFX ${f} Y ${rs.length}`);
  for (const r of rs) aff.push(`SFX ${f} ${r.strip || "0"} ${r.add || "0"} ${r.cond}`);
  aff.push("");
}

// ---- .dic
const dic = [...dicOut.entries()].sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
  .map(([w, fl]) => (fl.size ? `${w}/${[...fl].sort().join("")}` : w));

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, "bg_Latn.aff"), aff.join("\n"), "utf8");
fs.writeFileSync(path.join(OUT, "bg_Latn.dic"), dic.length + "\n" + dic.join("\n") + "\n", "utf8");
// Tezin ve testin okuduğu sayılar (gidiş-dönüş yukarıda her biçim için denetlendi; çakışma olsaydı betik dururdu).
const notRestored = [...new Set(skipped)].sort();
const withSeq = s => [...cyrAll].filter(w => w.toLowerCase().includes(s)).sort();
fs.writeFileSync(path.join(OUT, "stats.json"), JSON.stringify({
  source: "data/bg_BG/bg_BG.dic + bg_BG.aff", script: "gen_spell.js",
  source_entries: sourceEntryCount, cyrillic_forms: cyrAll.size, roundtrip_ok: cyrAll.size - notRestored.length,
  not_restored: notRestored, collisions: 0, supplement: SUPPLEMENT, recognized_latin_forms: expected.size,
  forms_with: { "шт": withSeq("шт"), "йа": withSeq("йа"), "йу": withSeq("йу") },
}, null, 1) + "\n", "utf8");
const ruleCount = [...latRules.values()].reduce((n, m) => n + m.size, 0);
console.log(`giriş ${entries.length}; tanınan biçim ${expected.size}; .dic satırı ${dic.length}; Latin kural ${ruleCount} (${latRules.size} bayrak); ` +
  `bayraksız açılan sözcük ${fallback}; ek sözcük ${SUPPLEMENT.length}; atlanan kaynak hatası ${skipped.length} (${skipped.join(", ")}); Kiril kural ${[...rules.values()].reduce((n, r) => n + r.length, 0)}`);
