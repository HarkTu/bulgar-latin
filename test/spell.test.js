// Üretilmiş Bulgar Latin yazım denetimi sözlüğünü (data/bg_Latn/hunspell) sınar.
// Buradaki denetleyici gen_spell.js'ten bağımsızdır ve Hunspell'in ek denetimini taklit eder:
// biçimin sonundan "ekle" parçası atılır, "sök" parçası geri konur, koşul köke uyuyorsa
// kök o bayrakla sözlükte aranır. Gerçek Hunspell motoruyla ayrıca denenmemiştir.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { toLatin } = require("../src/translit.js");

const DIR = path.join(__dirname, "..", "data", "bg_Latn", "hunspell");
const aff = fs.readFileSync(path.join(DIR, "bg_Latn.aff"), "utf8").split(/\r?\n/);
const dicLines = fs.readFileSync(path.join(DIR, "bg_Latn.dic"), "utf8").split(/\r?\n/);

const dic = new Map(); // sözcük -> bayraklar
for (const l of dicLines.slice(1)) {
  if (!l) continue;
  const [w, fl = ""] = l.split("/");
  dic.set(w, (dic.get(w) || "") + fl);
}
const rules = []; // {flag, strip, add, cond}
for (const l of aff) {
  const p = l.split(/\s+/);
  if (p[0] !== "SFX" || p.length < 5 || /^[YN]$/.test(p[2])) continue;
  rules.push({ flag: p[1], strip: p[2] === "0" ? "" : p[2], add: p[3] === "0" ? "" : p[3], cond: p[4] });
}
const byAdd = new Map();
for (const r of rules) {
  if (!byAdd.has(r.add)) byAdd.set(r.add, []);
  byAdd.get(r.add).push(r);
}

function checkExact(w) {
  if (dic.has(w)) return true;
  for (let n = 0; n <= Math.min(w.length, 8); n++) {
    const add = n ? w.slice(-n) : "";
    for (const r of byAdd.get(add) || []) {
      const stem = w.slice(0, w.length - n) + r.strip;
      if (stem.endsWith(r.cond) && (dic.get(stem) || "").includes(r.flag)) return true;
    }
  }
  return false;
}
// Hunspell büyük harf kuralı: küçük harfli sözlük sözcüğü Baş Harfi Büyük ve TÜMÜ BÜYÜK biçimde de kabul edilir.
function check(w) {
  if (checkExact(w)) return true;
  const lower = w.toLowerCase();
  if (w === w.toUpperCase() && w !== lower) return checkExact(lower) || checkExact(w[0] + lower.slice(1));
  if (w[0] !== w[0].toLowerCase() && w.slice(1) === lower.slice(1)) return checkExact(lower);
  return false;
}

test("sozluk dosyalari tutarli: baslik sayisi ve kural basliklari", () => {
  assert.equal(Number(dicLines[0]), dic.size);
  assert.ok(dic.size > 100000 && rules.length > 5000);
  for (const l of aff) {
    const p = l.split(/\s+/);
    if (p[0] === "SFX" && /^[YN]$/.test(p[2])) {
      assert.equal(rules.filter(r => r.flag === p[1]).length, Number(p[3]), `SFX ${p[1]} kural sayisi`);
    }
  }
});

test("ornek metnin butun sozcukleri sozlukte", () => {
  const text = "София е столицата на България. Всяка сутрин Юлия яде ябълка и пие чай, а после отива на работа с метрото. " +
    "Шофьорът на автобуса обяви, че спирката пред пощата няма да работи до юли. " +
    "Вчера на обяд тя обясни на приятелите си защо джуджето в приказката не се надява на щастие. " +
    "Нощта беше ясна, а над града светеха хиляди звезди. Моят брат каза: Щом изясня въпроса, ще ти се обадя. " +
    "Синьото море, жълтият пясък и бялата къща останаха в спомените ѝ завинаги.";
  const words = toLatin(text).match(/\p{L}+/gu);
  const unknown = [...new Set(words.filter(w => !check(w)))];
  assert.deepEqual(unknown, []);
});

test("cekimli bicimler ve buyuk harf", () => {
  for (const w of ["jabylka", "jabylkata", "jabylki", "Jabylka", "JABYLKA", "kyšta", "kyštata", "kyšti",
    "objasni", "objasnenie", "objasnenieto", "Sofija", "SOFIJA", "näma", "štastie", "štastieto", "ďuďe", "ďuďeta"]) {
    assert.ok(check(w), w);
  }
});

test("yanlis ve eski yazimlar reddedilir", () => {
  for (const w of ["Sofiä", "äbylka", "obäva", "obäsni", "şastie", "shtastie", "kashta", "jabilka", "stolitsa",
    "Bulgaria", "ďuďetoto", "xyz", "kyštta", "hvyrleja"]) {
    assert.ok(!check(w), w);
  }
});
