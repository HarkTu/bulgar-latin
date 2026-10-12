// Генерираните файлове и повторените правила трябва да съответстват на преобразувателя.
// Тези проверки хващат остарял файл: променено правило в src/translit.js без повторно генериране
// (npm run build:wordlist, build:spell) или без обновяване на копието на правилата в research/letter_freq.py.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const T = require("../src/translit.js");

const ROOT = path.join(__dirname, "..");
const read = rel => fs.readFileSync(path.join(ROOT, rel), "utf8");

test("списъкът с думи на латиница (bg_Latn.tsv, bg_Latn.txt) отговаря на преобразувателя", () => {
  const rows = read("data/bg_Latn/bg_Latn.tsv").split(/\r?\n/).filter(Boolean).map(l => l.split("\t"));
  const stale = rows.filter(([lat, cyr]) => T.toLatin(cyr) !== lat).map(([lat, cyr]) => `${cyr}: ${lat} (сега ${T.toLatin(cyr)})`);
  assert.deepEqual(stale.slice(0, 20), [], `${stale.length} остарели реда; изпълни npm run build:wordlist`);
  const source = new Set(read("data/bg_BG/bg_BG.dic").normalize("NFC").split(/\r?\n/).slice(1).map(l => l.split("/")[0].trim()).filter(Boolean));
  assert.equal(rows.length, source.size);
  assert.deepEqual(read("data/bg_Latn/bg_Latn.txt").split(/\r?\n/).filter(Boolean), rows.map(r => r[0]));
});

test("основите в правописния речник (bg_Latn.dic) са във вида, който дава преобразувателят", () => {
  const stems = read("data/bg_Latn/hunspell/bg_Latn.dic").split(/\r?\n/).slice(1).filter(Boolean).map(l => l.split("/")[0]);
  const stale = stems.filter(s => T.toLatin(T.toCyrillic(s)) !== s);
  assert.deepEqual(stale.slice(0, 20), [], `${stale.length} остарели основи; изпълни npm run build:spell`);
});

test("копието на правилата в research/letter_freq.py съвпада с преобразувателя", () => {
  const py = read("research/letter_freq.py");
  const raw = name => { const m = py.match(new RegExp("^" + name + String.raw` = re\.compile\(r"([^"]*)"\)`, "m")); assert.ok(m, name); return m[1]; };
  const tuple = name => { const m = py.match(new RegExp("^" + name + String.raw` = \(([^)]*)\)`, "m")); assert.ok(m, name); return [...m[1].matchAll(/"([^"]*)"/g)].map(x => x[1]); };
  assert.equal(raw("BOUNDARY_RE"), T.BOUNDARY_RE.source);
  assert.equal(raw("JA_BOUNDARY_RE"), T.JA_BOUNDARY_RE.source);
  assert.deepEqual(tuple("DJ_STEMS"), [...T.DJ_STEMS]);
  assert.deepEqual(tuple("JA_BOUNDARY_STEMS"), [...T.JA_BOUNDARY_STEMS]);
  const consonants = py.match(/^CONSONANTS = set\("([^"]*)"\)/m);
  assert.ok(consonants);
  // съгласните, след които я/ю стават една буква (ä/ü): проверяват се чрез поведението на преобразувателя
  for (const c of "абвгдежзийклмнопрстуфхцчшщъьюя") {
    const soft = T.toLatin("а" + c + "я").endsWith("ä");
    assert.equal(consonants[1].includes(c), soft, c);
  }
  // външните представки на изключенията са същите като в самите изрази
  const outer = name => { const m = py.match(new RegExp("^" + name + String.raw` = r"([^"]*)"`, "m")); assert.ok(m, name); return m[1]; };
  assert.ok(T.BOUNDARY_RE.source.startsWith("^(" + outer("OUTER_DJ")));
  assert.ok(T.JA_BOUNDARY_RE.source.startsWith("^(" + outer("OUTER_JA")));
  // сложни думи (D-062): същите съединителни гласни и същите първи съставки
  const vowels = py.match(/^COMPOUND_VOWELS = "([^"]*)"/m);
  assert.ok(vowels);
  assert.equal(vowels[1], T.COMPOUND_VOWELS);
  assert.deepEqual(tuple("COMPOUND_FIRSTS"), [...T.COMPOUND_FIRSTS]);
});

test("списъкът на латинските думи в преобразувателя отговаря на research/latin_keep.json (D-064)", () => {
  const data = JSON.parse(read("research/latin_keep.json"));
  assert.deepEqual([...T.LATIN_KEEP].sort(), [...data.words].sort(), "изпълни node gen_latin_keep.js");
  assert.ok(data.words.length > 100);
  // че никоя дума от списъка не е българска словоформа, се проверява от теста върху всички словоформи на речника
});

test("примерният текст съдържа всичките 30 букви и е същият в мострената страница", () => {
  const { SAMPLE } = require("../src/sample-text.js");
  const latin = T.toLatin(SAMPLE).toLowerCase();
  const missing = T.ALPHABET.map(l => l.toLowerCase()).filter(l => !latin.includes(l));
  assert.deepEqual(missing, []);
  assert.ok(read("specimen.html").includes(SAMPLE), "примерният текст в specimen.html се различава от src/sample-text.js");
});
