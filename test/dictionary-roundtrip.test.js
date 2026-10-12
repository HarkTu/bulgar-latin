"use strict";
// Тест за двупосочно преобразуване върху целия речник (T-025).
// Източник: data/bg_BG/bg_BG.dic (hunspell bg_BG, bgoffice; вж. data/bg_BG/SOURCE.md).
// Твърдение: за съвременен български текст, нормализиран до NFC, toCyrillic(toLatin(w)) === w.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { toLatin, toCyrillic, BOUNDARY_RE, JA_BOUNDARY_RE, DJ_STEMS, JA_BOUNDARY_STEMS, ALPHABET } = require("../src/translit.js");

const DIC = path.join(__dirname, "..", "data", "bg_BG", "bg_BG.dic");
const lines = fs.readFileSync(DIC, "utf8").normalize("NFC").split(/\r?\n/);
const declared = Number(lines[0]);
const WORDS = lines
  .slice(1)
  .map(l => l.split("/")[0].trim())
  .filter(w => w && /^[Ѐ-ӿ]+$/u.test(w));

// Латинска изходна азбука: 30 букви (главни + малки) и извън азбуката i с ударение (ѝ -> ì).
const LATIN_LETTERS = new Set();
for (const L of ALPHABET) { LATIN_LETTERS.add(L); LATIN_LETTERS.add(L.toLowerCase()); }
LATIN_LETTERS.add("Ì"); LATIN_LETTERS.add("ì");

// Съвпадения на правилото за граница между представка и корен (над-/под-/пред- + жив-, жън-, жанр-; D-057), проверени едно по едно
// в T-002 и T-048: всичките са действителна граница (/d/ + /ʒ/).
// Ако списъкът се промени, значи се е променило правилото или речникът; новите записи трябва да се проверят на око.
const BOUNDARY_SNAPSHOT = [
  "надживея", "надживявам", "надживяване",
  "наджъна", "наджънвам", "наджънване",
];
// Речниковите единици, които започват с над-/под-/пред- + ж, но не са под правилото: в тях дж е /d͡ʒ/ (на + джасам, на + джаскам).
// Нова единица тук означава дума с ж след такава представка, чийто корен не е в списъка – проверява се на око.
const FORMAL_ONLY_SNAPSHOT = ["наджасвам", "наджасване", "наджасквам", "наджаскване"];

test("речникът е прочетен и е с очаквания размер", () => {
  assert.equal(declared, 78238);
  assert.equal(WORDS.length, declared);
});

test("всяка дума от речника се запазва при двупосочно преобразуване (малки букви)", () => {
  const bad = [];
  for (const w of WORDS) {
    const back = toCyrillic(toLatin(w));
    if (back !== w) bad.push(`${w} -> ${toLatin(w)} -> ${back}`);
  }
  assert.deepEqual(bad.slice(0, 20), [], `${bad.length} грешки`);
});

test("формите изцяло с главни букви и с главна първа буква също се запазват", () => {
  const bad = [];
  for (const w of WORDS) {
    const upper = w.toUpperCase();
    const title = w[0].toUpperCase() + w.slice(1);
    // Самостоятелните двубуквени ДЖ/ЬО са известно ограничение за регистъра (вж. README); в речника няма такива записи.
    for (const v of [upper, title]) {
      const back = toCyrillic(toLatin(v));
      if (back !== v) bad.push(`${v} -> ${toLatin(v)} -> ${back}`);
    }
  }
  assert.deepEqual(bad.slice(0, 20), [], `${bad.length} грешки`);
});

test("две различни кирилски думи не дават една и съща латинска форма", () => {
  const seen = new Map();
  const collisions = [];
  for (const w of WORDS) {
    const l = toLatin(w);
    if (seen.has(l) && seen.get(l) !== w) collisions.push(`${seen.get(l)} / ${w} -> ${l}`);
    seen.set(l, w);
  }
  assert.deepEqual(collisions, []);
});

test("в латинския изход няма букви извън 30-те букви и ì", () => {
  const foreign = new Set();
  for (const w of WORDS) for (const ch of toLatin(w)) if (!LATIN_LETTERS.has(ch)) foreign.add(ch);
  assert.deepEqual([...foreign], []);
});

test("съвпаденията в речника на правилото за граница между представка и корен са фиксирани", () => {
  const hits = WORDS.filter(w => BOUNDARY_RE.test(w.toLowerCase())).sort();
  assert.deepEqual(hits, BOUNDARY_SNAPSHOT);
  for (const w of hits) assert.ok(toLatin(w).includes("dž"), `${w} -> ${toLatin(w)}: очаква се d+ž`);
  const formal = WORDS.filter(w => /^(?:не|пре|по|за|из|раз|без|въз)*(?:над|под|пред)ж/.test(w.toLowerCase()) && !BOUNDARY_RE.test(w.toLowerCase())).sort();
  assert.deepEqual(formal, FORMAL_ONLY_SNAPSHOT);
  for (const w of formal) assert.ok(toLatin(w).includes("ď") && !toLatin(w).includes("dž"), `${w} -> ${toLatin(w)}: очаква се ď`);
  assert.deepEqual([...DJ_STEMS], []);
});

// D-050: я/ю след представка (обява, изясня) се пишат ja/ju. Съвпаденията на правилото в речника
// са фиксирани; ако списъкът се промени, ръчно се проверява, че не е влязло грешно съвпадение, и се обновява тук.
const JA_BOUNDARY_SNAPSHOT = [
  "безядрен", "доизяждам", "доизяждане", "доизям", "доизясненост", "доизясня", "доизяснявам", "доизясняване",
  "дообясня", "дообяснявам", "дообясняване", "заобяснявам", "изява", "изявител", "изявителен", "изявление",
  "изюден", "изявя", "изявявам", "изявяване", "изяждам", "изяждане", "изям", "изяснение", "изясненост", "изяснител",
  "изяснителен", "изясня", "изяснявам", "изясняване", "изящен", "изящество", "изящност", "надяждам",
  "надяждане", "надям", "наобядвам", "наобядване", "неизявен", "неизяден", "неизяснен",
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

test("съвпаденията в речника на правилото за граница при я/ю са фиксирани", () => {
  const hits = [...new Set(WORDS.filter(w => JA_BOUNDARY_RE.test(w.toLowerCase())))].sort();
  assert.deepEqual(hits, [...JA_BOUNDARY_SNAPSHOT].sort());
});

// Всички словоформи: речниковите основи се разгръщат с афиксните правила от bg_BG.aff (само SFX; няма PFX) и всяка форма се проверява
// при двупосочно преобразуване. Разгръщането е написано независимо от gen_spell.js; числата се сравняват със stats.json, който той създава.
test("всички словоформи се запазват при двупосочно преобразуване и няма колизии", () => {
  const dir = path.join(__dirname, "..", "data", "bg_BG");
  const rules = new Map();
  for (const line of fs.readFileSync(path.join(dir, "bg_BG.aff"), "utf8").normalize("NFC").split(/\r?\n/)) {
    const p = line.trim().split(/\s+/);
    assert.notEqual(p[0], "PFX");
    if (p[0] !== "SFX" || p.length === 4) continue;   // заглавен ред има четири полета
    const strip = p[2] === "0" ? "" : p[2], add = p[3] === "0" ? "" : p[3];
    if (!rules.has(p[1])) rules.set(p[1], []);
    rules.get(p[1]).push({ strip, add, re: new RegExp((p[4] === "." ? "" : p[4]) + "$", "u") });
  }
  const forms = new Set();
  // D-050 важи за цялата парадигма: ако основата е на граница (из-ял), всяка нейна словоформа, която запазва
  // представката и има я/ю на същото място (изялата, изялите), също се пише с j на разреза.
  const inconsistent = [];
  const boundaryForms = new Set();   // словоформите на основите с граница (и самите основи)
  for (const l of lines.slice(1)) {
    if (!l.trim()) continue;
    const [w, fl = ""] = l.trim().split("/");
    forms.add(w);
    const own = [];
    for (const f of fl) for (const r of rules.get(f)) {
      if (w.endsWith(r.strip) && r.re.test(w)) { const x = w.slice(0, w.length - r.strip.length) + r.add; forms.add(x); own.push(x); }
    }
    const m = w.toLowerCase().match(JA_BOUNDARY_RE);
    if (m) {
      const cut = m[1].length, latPrefix = toLatin(w.slice(0, cut)).toLowerCase();
      boundaryForms.add(w);
      for (const x of own) {
        if (x.slice(0, cut) !== w.slice(0, cut)) continue;
        boundaryForms.add(x);
        if (/[яю]/i.test(x[cut] || "") && !toLatin(x).toLowerCase().startsWith(latPrefix + "j")) inconsistent.push(x);
      }
    }
  }
  // Парадигмата на всяка основа с граница е последователна. Омографът надял (над + ям и надея се) се пише по
  // книжовния глагол надям (D-058), затова и тук няма отклонение.
  assert.deepEqual(inconsistent, []);
  // Обратната посока: правилото не бива да се задейства при словоформа, чиято основа не е на граница
  // (предял от преда, заразял от заразя). Такива корени се вписват в JA_BOUNDARY_STEMS.
  const misfires = [];
  for (const x of forms) {
    const m = x.toLowerCase().match(JA_BOUNDARY_RE);
    if (!m || boundaryForms.has(x)) continue;   // надял, надяла … са и форми на надям: влизат в boundaryForms
    const cut = m[1].length;
    if (toLatin(x).toLowerCase().startsWith(toLatin(x.slice(0, cut)).toLowerCase() + "j")) misfires.push(x);
  }
  assert.deepEqual(misfires, []);
  assert.deepEqual([...JA_BOUNDARY_STEMS], ["предял", "заразял", "поразял"]);
  // Сложни думи (D-062): шевът се задейства само при словоформи, чиято втора съставка сама е под правилото.
  // В речника това са формите на само- (самоизява, самоизяждам, самоизям, самообявя) и на полуизям.
  // Признак за разрез: латинска съгласна, различна от j, пред ja/ju.
  const compound = [...forms].filter(x => {
    const lw = x.toLowerCase();
    return !JA_BOUNDARY_RE.test(lw) && !BOUNDARY_RE.test(lw) && /[^aeiouyäöüj\W]j[au]/.test(toLatin(lw));
  });
  assert.ok(compound.length > 0);
  assert.deepEqual(compound.filter(x => !/^(само|полу)/i.test(x)).slice(0, 20), []);
  const notRestored = [], collisions = [], owner = new Map();
  for (const c of forms) {
    const l = toLatin(c);
    if (toCyrillic(l) !== c) notRestored.push(c);
    if (owner.has(l) && owner.get(l) !== c) collisions.push(`${owner.get(l)} / ${c} -> ${l}`);
    owner.set(l, c);
  }
  // Единственото изключение е грешка на самия изходен речник: -а, сляпо добавено към съществително на -й (правилно е хвърлея).
  assert.deepEqual(notRestored, ["хвърлейа"]);
  assert.deepEqual(collisions, []);
  assert.deepEqual([...forms].filter(w => w.toLowerCase().includes("шт")), ["пустошта"]);
  const stats = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "bg_Latn", "hunspell", "stats.json"), "utf8"));
  assert.equal(forms.size, stats.cyrillic_forms);
  assert.equal(forms.size - notRestored.length, stats.roundtrip_ok);
  assert.deepEqual(stats.not_restored, notRestored);
});
