// Проверява генерирания правописен речник за Bulgar Latin (data/bg_Latn/hunspell).
// Проверяващият код тук е независим от gen_spell.js и имитира афиксната проверка на Hunspell:
// от края на формата се маха частта „добави“, връща се частта „премахни“ и ако условието отговаря на основата,
// основата се търси в речника с този флаг. Самият речник е изпробван и с истинския Hunspell (Notepad++ с DSpellCheck, Floorp, Zen; вж. data/bg_Latn/SOURCE.md);
// този тест не стартира Hunspell, за да не добавя зависимост.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { toLatin } = require("../src/translit.js");
const { SAMPLE } = require("../src/sample-text.js");

const DIR = path.join(__dirname, "..", "data", "bg_Latn", "hunspell");
const aff = fs.readFileSync(path.join(DIR, "bg_Latn.aff"), "utf8").split(/\r?\n/);
const dicLines = fs.readFileSync(path.join(DIR, "bg_Latn.dic"), "utf8").split(/\r?\n/);

const dic = new Map(); // дума -> флагове
for (const l of dicLines.slice(1)) {
  if (!l) continue;
  const [w, fl = ""] = l.split("/");
  dic.set(w, (dic.get(w) || "") + fl);
}
const rules = []; // {flag, strip, add, cond}
for (const l of aff) {
  const p = l.split(/\s+/);
  if (p[0] !== "SFX" || p.length === 4) continue;   // заглавен ред има четири полета
  rules.push({ flag: p[1], strip: p[2] === "0" ? "" : p[2], add: p[3] === "0" ? "" : p[3], cond: p[4] });
}
const byAdd = new Map();
for (const r of rules) {
  if (!byAdd.has(r.add)) byAdd.set(r.add, []);
  byAdd.get(r.add).push(r);
}

const MAX_ADD = Math.max(...rules.map(r => r.add.length));   // най-дългото окончание в .aff, не константа

function checkExact(w) {
  if (dic.has(w)) return true;
  for (let n = 0; n <= Math.min(w.length, MAX_ADD); n++) {
    const add = n ? w.slice(-n) : "";
    for (const r of byAdd.get(add) || []) {
      const stem = w.slice(0, w.length - n) + r.strip;
      if (stem.endsWith(r.cond) && (dic.get(stem) || "").includes(r.flag)) return true;
    }
  }
  return false;
}
// Правило на Hunspell за главните букви: речникова дума с малки букви се приема и с Главна Първа Буква, и ИЗЦЯЛО С ГЛАВНИ.
function check(w) {
  if (checkExact(w)) return true;
  const lower = w.toLowerCase();
  if (w === w.toUpperCase() && w !== lower) return checkExact(lower) || checkExact(w[0] + lower.slice(1));
  if (w[0] !== w[0].toLowerCase() && w.slice(1) === lower.slice(1)) return checkExact(lower);
  return false;
}

test("файловете на речника са съгласувани: брой в заглавния ред и заглавни редове на правилата", () => {
  assert.equal(Number(dicLines[0]), dic.size);
  assert.ok(dic.size > 70000 && rules.length > 5000);   // основите са около 78 хил.; по-голям брой означава много думи, разгърнати без флагове
  for (const l of aff) {
    const p = l.split(/\s+/);
    if (p[0] === "SFX" && /^[YN]$/.test(p[2])) {
      assert.equal(rules.filter(r => r.flag === p[1]).length, Number(p[3]), `SFX ${p[1]}: брой правила`);
    }
  }
});

test("всички думи от примерния текст са в речника", () => {
  const words = toLatin(SAMPLE).match(/\p{L}+/gu);
  const unknown = [...new Set(words.filter(w => !check(w)))];
  assert.deepEqual(unknown, []);
});

test("словоформи и главни букви", () => {
  for (const w of ["jabylka", "jabylkata", "jabylki", "Jabylka", "JABYLKA", "kyšta", "kyštata", "kyšti",
    "objasni", "objasnenie", "objasnenieto", "Sofija", "SOFIJA", "näma", "štastie", "štastieto", "ďuďe", "ďuďeta",
    // хвърлей: правилната парадигма (в изходния речник думата е с грешен флаг; вж. gen_spell.js)
    "hvyrlej", "hvyrleja", "hvyrlejat", "hvyrlei", "hvyrleite",
    // поправките от T-050: надясно, причастията на -ял
    "nadäsno", "nadjal", "nadjala", "predäla", "izjal", "izjalata"]) {
    assert.ok(check(w), w);
  }
});

test("грешните и старите изписвания се отхвърлят", () => {
  for (const w of ["Sofiä", "äbylka", "obäva", "obäsni", "şastie", "shtastie", "kashta", "jabilka", "stolitsa",
    "Bulgaria", "ďuďetoto", "xyz", "kyštta",
    // грешните форми на хвърлей от изходния речник и изписванията отпреди T-050
    "hvyrleji", "hvyrlejite", "hvyrlejyt", "nadjasno", "nadäl", "predjala"]) {
    assert.ok(!check(w), w);
  }
});
