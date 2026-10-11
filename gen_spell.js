// Създава правописен речник за Bulgar Latin (във формат Hunspell).
// Източник: data/bg_BG/bg_BG.dic + bg_BG.aff (bgOffice / LibreOffice, GPL v2).
// Изход:    data/bg_Latn/hunspell/bg_Latn.dic, bg_Latn.aff
// Употреба: npm run build:spell
//
// Метод. Кирилските афиксни правила не могат да се преобразуват направо: я/ю на латиница стават ä/ü или ja/ju според
// предходната буква (D-049, D-050), тоест един и същ кирилски афикс получава различна латинска форма при различните основи. Затова:
//  1. Всички словоформи на всяка дума се разгръщат с кирилските правила.
//  2. Основата и всяка форма минават през преобразувателя; латинското правило се извежда от разликата между двете
//     (общото начало се отхвърля, останалите краища стават „премахни“ и „добави“; условието са последните букви на основата).
//  3. Изведените латински правила се прилагат отново върху същите основи. Ако резултатът не съвпада точно с латинското
//     съответствие на множеството от стъпка 1, думата се записва без флагове и формите ѝ се добавят една по една.
// Така множеството от форми, които речникът разпознава, е точното латинско съответствие на разпознаваните от кирилския речник;
// накрая скриптът проверява това още веднъж за целия речник и ако не се потвърди, не записва файлове.
const fs = require("fs");
const path = require("path");
const { toLatin, toCyrillic } = require("./src/translit");

const SRC = path.join(__dirname, "data", "bg_BG");
const OUT = path.join(__dirname, "data", "bg_Latn", "hunspell");

// ---- Кирилски .aff: само SFX правила
const affLines = fs.readFileSync(path.join(SRC, "bg_BG.aff"), "utf8").normalize("NFC").split(/\r?\n/);
const rules = new Map(); // флаг -> [{strip, add, re}]
for (const line of affLines) {
  const p = line.trim().split(/\s+/);
  if (p[0] === "PFX") throw new Error("не се очакваше PFX правило");
  if (p[0] !== "SFX" || p.length === 4) continue;   // заглавен ред: SFX F Y n (четири полета); правилото има пет или повече
  const [, flag, strip0, add0, cond] = p;
  if (add0.includes("/")) throw new Error("не се очакваше флаг за продължение: " + line);
  const strip = strip0 === "0" ? "" : strip0, add = add0 === "0" ? "" : add0;
  if (!rules.has(flag)) rules.set(flag, []);
  rules.get(flag).push({ strip, add, re: new RegExp((cond === "." ? "" : cond) + "$", "u") });
}

// ---- Кирилски .dic
const dicLines = fs.readFileSync(path.join(SRC, "bg_BG.dic"), "utf8").normalize("NFC").split(/\r?\n/).slice(1);
const entries = dicLines.map(l => l.trim()).filter(Boolean).map(l => {
  const [w, fl = ""] = l.split("/");
  return { w, flags: [...fl] };
});

// Грешни кирилски форми, породени от афиксните правила на изходния речник: не влизат в латинския речник.
// "хвърлейа": флагът C сляпо добавя "а" към съществително на -й; правилната бройна форма е "хвърлея".
// В българския няма последователност "йа" (D-049), затова формата не може и да се преобразува обратно.
const SOURCE_ARTIFACTS = new Set(["хвърлейа"]);
// Грешен флаг в изходния речник: "хвърлей/C" (флагът C е за съществителни на съгласна) дава хвърлейа, хвърлейи, хвърлейите,
// хвърлейът. Правилната парадигма е като на "славей/O": хвърлеи, хвърлеите, хвърлея, хвърлеят (Речник на българския език,
// ibl.bas.bg/rbe/lang/bg/хвърлей/; Официален правописен речник, beron.mon.bg; прегледани на 11.10.2026).
// Латинският речник получава формите по поправения флаг; статистиката за източника (cyrAll, stats.json) остава по неговия.
const SOURCE_FLAG_FIXES = new Map([["хвърлей", "O"]]);
const skipped = [];
// Думи (на кирилица), които липсват в изходния речник, но се добавят в латинския.
// "ѝ": много често кратко местоимение; няма го в речника на bgOffice (има само "и").
const SUPPLEMENT = ["ѝ"];
const sourceEntryCount = entries.length;
for (const w of SUPPLEMENT) entries.push({ w, flags: [], sup: true });

const lat = w => {
  const l = toLatin(w);
  if (toCyrillic(l) !== w) throw new Error(`двупосочното преобразуване е нарушено: ${w} -> ${l}`);
  return l;
};

// ---- 1-2: разгръщане и извеждане на латинските правила
const latRules = new Map(); // флаг -> Map(ключ -> {strip, add, cond})
const want = [];            // за всеки запис: {L, flags, forms:Set(латиница)}
let cyrFormCount = 0;
const cyrAll = new Set();   // всички разгърнати кирилски форми от изходния речник (без добавените думи)
const latOwner = new Map(); // латинска форма -> кирилска форма (проверка за колизии)
let collisionCount = 0;   // при колизия скриптът спира, затова записаната стойност е 0
const own = (L, c) => { if (latOwner.has(L) && latOwner.get(L) !== c) { collisionCount++; throw new Error(`колизия: ${latOwner.get(L)} / ${c} -> ${L}`); } latOwner.set(L, c); };
for (const e of entries) {
  const L = lat(e.w);
  if (!e.sup) cyrAll.add(e.w);
  own(L, e.w);
  const fix = SOURCE_FLAG_FIXES.get(e.w);
  if (fix) {
    // формите на източника влизат само в статистиката; в латинския речник отиват формите по поправения флаг
    for (const f of e.flags) for (const r of rules.get(f)) {
      if (!e.w.endsWith(r.strip) || !r.re.test(e.w)) continue;
      const cf = e.w.slice(0, e.w.length - r.strip.length) + r.add;
      cyrAll.add(cf);
      if (SOURCE_ARTIFACTS.has(cf)) skipped.push(cf);
    }
    e.flags = [...fix];
  }
  const forms = new Set();
  for (const f of e.flags) {
    for (const r of rules.get(f) || (() => { throw new Error(`недефиниран флаг ${f}`); })()) {
      if (!e.w.endsWith(r.strip) || !r.re.test(e.w)) continue;
      const cf = e.w.slice(0, e.w.length - r.strip.length) + r.add;
      if (!e.sup && !fix) cyrAll.add(cf);
      if (SOURCE_ARTIFACTS.has(cf)) { skipped.push(cf); continue; }
      const Lf = lat(cf);
      own(Lf, cf);
      forms.add(Lf);
      let k = 0;
      while (k < L.length && k < Lf.length && L[k] === Lf[k]) k++;
      const strip = L.slice(k), add = Lf.slice(k);
      const cond = strip.length >= 2 ? strip : L.slice(-Math.min(2, L.length));
      if (!latRules.has(f)) latRules.set(f, new Map());
      const key = `${strip}\t${add}\t${cond}`;
      const rule = latRules.get(f).get(key) || { strip, add, cond, stems: new Set() };
      rule.stems.add(L);
      latRules.get(f).set(key, rule);
    }
  }
  cyrFormCount += forms.size;
  want.push({ L, flags: e.flags, forms });
}

// Правило, изведено от една-единствена основа (омограф като надял, неправилна форма), не влиза в .aff: приложено към
// другите основи със същия край, то би им добавило несъществуващи форми и те щяха да се разгърнат без флагове.
// Самата основа тогава не съвпада с очакваното множество и се записва без флагове, с формите си една по една.
for (const m of latRules.values()) for (const [k, r] of m) if (r.stems.size < 2) m.delete(k);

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

// ---- 3: проверка и резервен вариант
const dicOut = new Map(); // латинска дума -> множество от флагове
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
// Ако една и съща латинска дума идва от няколко записа и флаговете им са се обединили, провери отново.
const accepted = new Set();
for (const [w, fl] of dicOut) { accepted.add(w); for (const f of expandLat(w, [...fl])) accepted.add(f); }
const expected = new Set();
for (const e of want) { expected.add(e.L); for (const f of e.forms) expected.add(f); }
if (!sameSet(accepted, expected)) {
  const extra = [...accepted].filter(x => !expected.has(x)).slice(0, 10);
  const missing = [...expected].filter(x => !accepted.has(x)).slice(0, 10);
  throw new Error(`множеството на речника не съвпада; излишни: ${extra.join(", ")} | липсващи: ${missing.join(", ")}`);
}

// ---- .aff
const letters = new Map();
for (const w of expected) for (const ch of w.toLowerCase()) letters.set(ch, (letters.get(ch) || 0) + 1);
const tryLower = [...letters.entries()].filter(([c]) => /\p{L}/u.test(c)).sort((a, b) => b[1] - a[1]).map(([c]) => c).join("");
const aff = [
  "# Правописен речник за Bulgar Latin (Hunspell). Генериран файл: gen_spell.js.",
  "# Източник: речникът bg_BG на bgOffice (LibreOffice dictionaries), GNU GPL v2; този файл също е под GPL v2.",
  "SET UTF-8",
  `TRY ${tryLower}${tryLower.toUpperCase()}`,
  "WORDCHARS -",
  "# Съседни клавиши (Bulgar Latin - подредба BG Phonetic)",
  "KEY ävertyuiopšü|asdfghjklďč|zöcžbnm",
  "# Смесвани букви: писане без диакритични знаци",
  "MAP 7", "MAP aä", "MAP oö", "MAP uü", "MAP cč", "MAP sš", "MAP zž", "MAP dď",
  "# Чести грешки: правилото за я/ю (D-049), стар правопис и разпространени диграфи",
  "REP 16",
  "REP ä ja", "REP ja ä", "REP ü ju", "REP ju ü", "REP iä ija", "REP iü iju",
  "REP ş št", "REP ș št", "REP sht št", "REP sh š", "REP ch č", "REP zh ž", "REP dž ď", "REP dzh ď", "REP ya ja", "REP yu ju",
  "",
];
for (const f of [...latRules.keys()].sort()) {
  // подреждане по кодови единици, не по локал: файлът е еднакъв на всяка машина
  const key = r => r.cond + "\t" + r.strip + "\t" + r.add;
  const rs = [...latRules.get(f).values()].sort((a, b) => (key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0));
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
// Числа, които четат разработката и тестът (двупосочното преобразуване е проверено по-горе за всяка форма; при колизия скриптът би спрял).
const notRestored = [...new Set(skipped)].sort();
const withSeq = s => [...cyrAll].filter(w => w.toLowerCase().includes(s)).sort();
fs.writeFileSync(path.join(OUT, "stats.json"), JSON.stringify({
  source: "data/bg_BG/bg_BG.dic + bg_BG.aff", script: "gen_spell.js",
  source_entries: sourceEntryCount, cyrillic_forms: cyrAll.size, roundtrip_ok: cyrAll.size - notRestored.length,
  not_restored: notRestored, collisions: collisionCount, supplement: SUPPLEMENT,
  source_flag_fixes: Object.fromEntries(SOURCE_FLAG_FIXES), recognized_latin_forms: expected.size,
  forms_with: { "шт": withSeq("шт"), "йа": withSeq("йа"), "йу": withSeq("йу") },
}, null, 1) + "\n", "utf8");
const ruleCount = [...latRules.values()].reduce((n, m) => n + m.size, 0);
console.log(`записи ${entries.length}; разпознати форми ${expected.size}; редове в .dic ${dic.length}; латински правила ${ruleCount} (${latRules.size} флага); ` +
  `думи, разгърнати без флагове ${fallback}; добавени думи ${SUPPLEMENT.length}; пропуснати грешки на източника ${skipped.length} (${skipped.join(", ")}); кирилски правила ${[...rules.values()].reduce((n, r) => n + r.length, 0)}`);
