"use strict";
// Sozluk capinda gidis-donus testi (T-025).
// Kaynak: data/bg_BG/bg_BG.dic (hunspell bg_BG, bgoffice; bkz. data/bg_BG/SOURCE.md).
// Iddia: NFC'ye normallestirilmis cagdas Bulgarca metin icin toCyrillic(toLatin(w)) === w.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { toLatin, toCyrillic, BOUNDARY_RE, JA_BOUNDARY_RE, ALPHABET } = require("../src/translit.js");

const DIC = path.join(__dirname, "..", "data", "bg_BG", "bg_BG.dic");
const lines = fs.readFileSync(DIC, "utf8").normalize("NFC").split(/\r?\n/);
const declared = Number(lines[0]);
const WORDS = lines
  .slice(1)
  .map(l => l.split("/")[0].trim())
  .filter(w => w && /^[Ѐ-ӿ]+$/u.test(w));

// Latin cikti alfabesi: 31 harf (buyuk + kucuk) ve alfabe disi vurgulu i (ѝ -> ì).
const LATIN_LETTERS = new Set();
for (const L of ALPHABET) { LATIN_LETTERS.add(L); LATIN_LETTERS.add(L.toLowerCase()); }
LATIN_LETTERS.add("Ì"); LATIN_LETTERS.add("ì");

// T-002'de tek tek dogrulanan on ek siniri eslesmeleri (над-/под-/пред- + ж = /d/ + /ʒ/).
// Liste degisirse kural ya da sozluk degismis demektir; yeni girdiler gozle dogrulanmali.
const BOUNDARY_SNAPSHOT = [
  "наджасвам", "наджасване", "наджасквам", "наджаскване",
  "надживея", "надживявам", "надживяване",
  "наджъна", "наджънвам", "наджънване",
];

test("sozluk okunabildi ve beklenen buyuklukte", () => {
  assert.equal(declared, 78238);
  assert.equal(WORDS.length, declared);
});

test("sozlukteki her sozcuk gidis-donuste korunur (kucuk harf)", () => {
  const bad = [];
  for (const w of WORDS) {
    const back = toCyrillic(toLatin(w));
    if (back !== w) bad.push(`${w} -> ${toLatin(w)} -> ${back}`);
  }
  assert.deepEqual(bad.slice(0, 20), [], `${bad.length} hata`);
});

test("tamami buyuk ve bas harfi buyuk bicimler de korunur", () => {
  const bad = [];
  for (const w of WORDS) {
    const upper = w.toUpperCase();
    const title = w[0].toUpperCase() + w.slice(1);
    // Yalin iki harfli ДЖ/ЬО bilinen kasa siniridir (bkz. README); sozlukte bu tur girdi yoktur.
    for (const v of [upper, title]) {
      const back = toCyrillic(toLatin(v));
      if (back !== v) bad.push(`${v} -> ${toLatin(v)} -> ${back}`);
    }
  }
  assert.deepEqual(bad.slice(0, 20), [], `${bad.length} hata`);
});

test("iki farkli Kiril sozcuk ayni Latin bicime dusmez", () => {
  const seen = new Map();
  const collisions = [];
  for (const w of WORDS) {
    const l = toLatin(w);
    if (seen.has(l) && seen.get(l) !== w) collisions.push(`${seen.get(l)} / ${w} -> ${l}`);
    seen.set(l, w);
  }
  assert.deepEqual(collisions, []);
});

test("Latin ciktida 30 harf ve ì disinda harf yok", () => {
  const foreign = new Set();
  for (const w of WORDS) for (const ch of toLatin(w)) if (!LATIN_LETTERS.has(ch)) foreign.add(ch);
  assert.deepEqual([...foreign], []);
});

test("on ek siniri kuralinin sozlukteki eslesmeleri sabit", () => {
  const hits = WORDS.filter(w => BOUNDARY_RE.test(w.toLowerCase())).sort();
  assert.deepEqual(hits, BOUNDARY_SNAPSHOT);
  for (const w of hits) assert.ok(toLatin(w).includes("dž"), `${w} -> ${toLatin(w)} d+ž bekleniyor`);
});

// D-050: on ekten sonra gelen я/ю (обява, изясня) iki sestir ve ja/ju yazilir. Kuralin sozlukteki
// eslesmeleri sabittir; liste degisirse yanlis eslesme girmedigi elle dogrulanip burasi guncellenir.
const JA_BOUNDARY_SNAPSHOT = [
  "безядрен", "доизяждам", "доизяждане", "доизям", "доизясненост", "доизясня", "доизяснявам", "доизясняване",
  "дообясня", "дообяснявам", "дообясняване", "заобяснявам", "изява", "изявител", "изявителен", "изявление",
  "изявя", "изявявам", "изявяване", "изяждам", "изяждане", "изям", "изяснение", "изясненост", "изяснител",
  "изяснителен", "изясня", "изяснявам", "изясняване", "изящен", "изящество", "изящност", "надяждам",
  "надяждане", "надям", "надясно", "наобядвам", "наобядване", "неизявен", "неизяден", "неизяснен",
  "неизясненост", "неизясним", "неизяснимост", "неизящен", "необявен", "необядвал", "необязден", "необяснен",
  "необясним", "необяснимост", "необятен", "необятност", "обява", "обявен", "обявител", "обявление", "обявя",
  "обявявам", "обявяване", "обяд", "обядвам", "обядване", "обяздвам", "обяздване", "обяздя", "обяснение",
  "обясним", "обяснител", "обяснителен", "обясня", "обяснявам", "обясняване", "обятие", "отявлен", "отядам",
  "отям", "подядам", "подядане", "подяждам", "подяждане", "подям", "предявител", "предявителка", "предявя",
  "предявявам", "предявяване", "предястие", "разюздан", "разюзданост", "разюздая", "разюздвам", "разюздване",
  "разюздя", "разядка", "разядлив", "разядосам", "разядосане", "разядосвам", "разядосване", "разяждам",
  "разяждане", "разям", "разярен", "разяря", "разярявам", "разяряване", "разяснение", "разяснител",
  "разяснителен", "разясня", "разяснявам", "разясняване",
];

test("я/ю on ek siniri kuralinin sozlukteki eslesmeleri sabit", () => {
  const hits = [...new Set(WORDS.filter(w => JA_BOUNDARY_RE.test(w.toLowerCase())))].sort();
  assert.deepEqual(hits, [...JA_BOUNDARY_SNAPSHOT].sort());
});

// Bütün çekimli biçimler: sözlük kökleri bg_BG.aff ek kurallarıyla açılır (yalnız SFX; PFX yok) ve her biçim
// gidiş-dönüşte sınanır. Açılım gen_spell.js'ten bağımsız yazılmıştır; sayılar onun ürettiği stats.json ile karşılaştırılır.
test("butun cekimli bicimler gidis-donuste korunur ve cakismaz", () => {
  const dir = path.join(__dirname, "..", "data", "bg_BG");
  const rules = new Map();
  for (const line of fs.readFileSync(path.join(dir, "bg_BG.aff"), "utf8").normalize("NFC").split(/\r?\n/)) {
    const p = line.trim().split(/\s+/);
    assert.notEqual(p[0], "PFX");
    if (p[0] !== "SFX" || p.length < 5 || /^[YN]$/.test(p[2])) continue;
    const strip = p[2] === "0" ? "" : p[2], add = p[3] === "0" ? "" : p[3];
    if (!rules.has(p[1])) rules.set(p[1], []);
    rules.get(p[1]).push({ strip, add, re: new RegExp((p[4] === "." ? "" : p[4]) + "$", "u") });
  }
  const forms = new Set();
  for (const l of lines.slice(1)) {
    if (!l.trim()) continue;
    const [w, fl = ""] = l.trim().split("/");
    forms.add(w);
    for (const f of fl) for (const r of rules.get(f)) {
      if (w.endsWith(r.strip) && r.re.test(w)) forms.add(w.slice(0, w.length - r.strip.length) + r.add);
    }
  }
  const notRestored = [], collisions = [], owner = new Map();
  for (const c of forms) {
    const l = toLatin(c);
    if (toCyrillic(l) !== c) notRestored.push(c);
    if (owner.has(l) && owner.get(l) !== c) collisions.push(`${owner.get(l)} / ${c} -> ${l}`);
    owner.set(l, c);
  }
  // Tek istisna kaynak sözlüğün kendi hatasıdır: -й ile biten ada körlemesine eklenen -а (doğrusu хвърлея).
  assert.deepEqual(notRestored, ["хвърлейа"]);
  assert.deepEqual(collisions, []);
  assert.deepEqual([...forms].filter(w => w.toLowerCase().includes("шт")), ["пустошта"]);
  const stats = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "bg_Latn", "hunspell", "stats.json"), "utf8"));
  assert.equal(forms.size, stats.cyrillic_forms);
  assert.equal(forms.size - notRestored.length, stats.roundtrip_ok);
  assert.deepEqual(stats.not_restored, notRestored);
});
