const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { toLatin, toCyrillic } = require("../src/translit");

const THESIS_SOURCE = path.join(__dirname, "..", "gen_thesis.js");
const source = (fs.readFileSync(THESIS_SOURCE, "utf8") + "\n" + fs.readFileSync(path.join(__dirname, "..", "src", "sample-text.js"), "utf8")).normalize("NFC");
const words = [...new Set(source.match(/\p{Script=Cyrillic}+/gu) || [])].sort();

// Тези букви не са част от азбуката Bulgar Latin. В разработката се срещат като примери
// от исторически азбуки или като цитати от други езици с кирилица и преобразувателят
// съзнателно ги запазва непроменени. ь извън съчетанието ьо се среща и в руските примери,
// и в метаезикови употреби, където се обсъжда самата буква ь.
const ALLOWED_PASSTHROUGH = new Set([
  "ь", "Ѣ", "ѣ", "Ѫ", "ґ", "є", "џ", "љ", "њ",
  // Библиографско описание на руски източник (Кошкарева 2018) и букви, премахнати с руската реформа от 1918 г. (§1): няма ги в българския, в ⟦⟧ се запазват непроменени.
  "ы", "ѳ", "і",
  // Руски, украински и беларуски правописни правила и цитати в раздели 7 и 12 (T-055): Маслов 1956, Лопатин 2006, Український правопис 2019 (Я, Ю, Є; об’єм).
  "Э", "э", "Є", "ї", "ў",
]);

const BULGARIAN_CYRILLIC = new Set(
  "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЬЮЯЍ" +
  "абвгдежзийклмнопрстуфхцчшщъьюяѝ",
);

// Една латинска буква не може да пренесе регистъра на втората буква от самостоятелни,
// изцяло главни две кирилски букви: ДЖ -> Ď -> Дж, ЬО -> Ö -> Ьо.
const KNOWN_CASE_LOSS = new Set(["ДЖ", "ЬО"]);

// D-042: щ = št. В обратната посока št винаги е щ; ш+т в чужди имена, дадени като примери в разработката, и в самостоятелната
// последователност "шт" е известно ограничение (Кшиштоф -> Kšištof -> Кшищоф).
const KNOWN_ST_LOSS = new Set(["Кшиштоф", "Махараштра", "ШТ", "шт", "наште", "вашта"]);   // наште, вашта: разговорни кратки форми (§8)

// D-049: я/ю в позиция на два звука се пишат ja/ju; в обратната посока ja/ju винаги са я/ю. й+а, й+у в чужди имена, дадени като примери
// в разработката, и в самостоятелните последователности "йа"/"йу" са известно ограничение (Кайафа -> Kajafa -> Каяфа).
const KNOWN_JA_LOSS = new Set(["Кайафа", "Скайуокър", "тройунция", "йа", "йу", "хвърлейа"]);   // хвърлейа: грешна форма от изходния речник (§12)

// Фонетични записи в раздели 7 и 12 (T-055), а не думи: изговорът (йабълка), (пайак) по ОПРБЕ 2012, [съйузен], [пойава] по Пашов, Пашова 2000, невъзможното *бйал, [об’йава] по Чой 2000
// и [отйа̀влен]/[одйа̀влен] по Буров 2012 (ударението разделя записа). Кирилицата ги пише с й и те нямат латинска форма в азбуката.
const PHONETIC_NOTATION = new Set(["йабълка", "йава", "йам", "йули", "кайута", "пайак", "пойава", "съйузен", "бйал", "отйа", "одйа"]);

test("инвентарът от кирилски букви в изходния файл на разработката е обяснен", () => {
  const inventory = new Set((source.match(/\p{Script=Cyrillic}/gu) || []));
  const unexpected = [...inventory]
    .filter(ch => !BULGARIAN_CYRILLIC.has(ch) && !ALLOWED_PASSTHROUGH.has(ch))
    .sort();

  assert.deepEqual(unexpected, [], `кирилски букви извън списъка на позволените: ${unexpected.join(" ")}`);
});

test("всички кирилски думи в изходния файл на разработката се запазват при двупосочно преобразуване", () => {
  assert.ok(words.length > 1000, `намерени са по-малко кирилски думи от очакваното: ${words.length}`);

  const failures = [];
  for (const word of words) {
    if (KNOWN_CASE_LOSS.has(word) || KNOWN_ST_LOSS.has(word) || KNOWN_JA_LOSS.has(word) || PHONETIC_NOTATION.has(word)) continue;
    const latin = toLatin(word);
    const actual = toCyrillic(latin);
    if (actual !== word) failures.push({ word, latin, actual });
  }

  assert.deepEqual(failures, [],
    failures.map(({ word, latin, actual }) =>
      `${word} -> ${latin} -> ${actual} (очаквано: ${word})`,
    ).join("\n"));
});

test("известните ограничения (регистърът на ДЖ/ЬО, шт и йа/йу в чужди имена) са изрично записани", () => {
  // всяка дума от списъците за шт и йа/йу трябва още да се среща в изходния текст; иначе списъкът е остарял
  for (const word of [...KNOWN_ST_LOSS, ...KNOWN_JA_LOSS, ...PHONETIC_NOTATION]) assert.ok(words.includes(word), `${word} вече не се среща в разработката`);
  for (const word of KNOWN_CASE_LOSS) {
    assert.notEqual(toCyrillic(toLatin(word)), word, word);
  }
  for (const word of KNOWN_ST_LOSS) {
    assert.notEqual(toCyrillic(toLatin(word)), word, word);
  }
  for (const word of KNOWN_JA_LOSS) {
    assert.notEqual(toCyrillic(toLatin(word)), word, word);
  }
});

test("латинските форми от изходния файл на разработката се запазват при двупосочно преобразуване", () => {
  const failures = [];
  for (const word of words) {
    if (word === "ШТ") continue; // ŠT -> Щ -> Št: самостоятелна двубуквена главна форма, същото ограничение за регистъра като при ДЖ
    if (PHONETIC_NOTATION.has(word)) continue;
    const latin = toLatin(word);
    const actual = toLatin(toCyrillic(latin));
    if (actual !== latin) failures.push({ word, latin, actual });
  }

  assert.deepEqual(failures, [],
    failures.map(({ word, latin, actual }) =>
      `${word} -> ${latin} -> ${actual} (очаквано: ${latin})`,
    ).join("\n"));
});

// Текстът между ⟦ и ⟧ остава на кирилица в латинската версия. Вложена или незатворена скоба би оставила знак ⟦ или ⟧
// в документа (генераторът също спира при такъв случай). Редовете с регулярни изрази в кода на генератора се пропускат.
test("скобите ⟦⟧ в изходния файл на разработката са затворени и не са вложени", () => {
  const lines = fs.readFileSync(THESIS_SOURCE, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    if (/\[\^⟧\]|\[⟦⟧\]|"⟦"/.test(line)) return;
    let depth = 0;
    for (const ch of line) {
      if (ch === "⟦") { depth++; assert.equal(depth, 1, `ред ${i + 1}: вложена скоба ⟦`); }
      else if (ch === "⟧") { depth--; assert.equal(depth, 0, `ред ${i + 1}: затваряща скоба без отваряща`); }
    }
    assert.equal(depth, 0, `ред ${i + 1}: незатворена скоба ⟦`);
  });
});
