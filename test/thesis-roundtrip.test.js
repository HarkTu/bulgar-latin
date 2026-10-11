const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { toLatin, toCyrillic } = require("../src/translit");

const THESIS_SOURCE = path.join(__dirname, "..", "gen_thesis.js");
const source = fs.readFileSync(THESIS_SOURCE, "utf8").normalize("NFC");
const words = [...new Set(source.match(/\p{Script=Cyrillic}+/gu) || [])].sort();

// Bunlar Bulgar Latin alfabesinin parçası değildir. Tezde tarihî alfabe
// örnekleri veya diğer Kiril dillerinden alıntılar olarak geçer ve dönüştürücü
// tarafından bilinçli biçimde aynen korunur. Açıkta kalan ь de Rusça örneklerde
// ve ь harfinin kendisinin tartışıldığı metadilsel kullanımlarda görülür.
const ALLOWED_PASSTHROUGH = new Set([
  "ь", "Ѣ", "ѣ", "Ѫ", "ґ", "є", "џ", "љ", "њ",
  // Rusça kaynak künyesi (Кошкарева 2018) ve 1918 Rus reformunda kaldırılan harfler (§1): Bulgarcada yok, ⟦⟧ içinde aynen korunur.
  "ы", "ѳ", "і",
]);

const BULGARIAN_CYRILLIC = new Set(
  "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЬЮЯЍ" +
  "абвгдежзийклмнопрстуфхцчшщъьюяѝ",
);

// Tek Latin harf, tek başına tamamı büyük iki Kiril harfin ikinci harfindeki
// büyük/küçük bilgisini taşıyamaz: ДЖ -> Ď -> Дж, ЬО -> Ö -> Ьо.
const KNOWN_CASE_LOSS = new Set(["ДЖ", "ЬО"]);

// D-042: щ = št. Ters yonde št daima щ'dir; tezde ornek olarak gecen yabanci adlardaki ve yalin
// "шт" dizisindeki ш+т bilinen sinirlamadir (Кшиштоф -> Kšištof -> Кшищоф).
const KNOWN_ST_LOSS = new Set(["Кшиштоф", "Махараштра", "ШТ", "шт"]);

// D-049: я/ю iki ses konumunda ja/ju yazilir; ters yonde ja/ju daima я/ю'dur. Tezde ornek olarak gecen
// yabanci adlardaki ve yalin "йа"/"йу" dizilerindeki й+а, й+у bilinen sinirlamadir (Кайафа -> Kajafa -> Каяфа).
const KNOWN_JA_LOSS = new Set(["Кайафа", "Скайуокър", "йа", "йу", "хвърлейа"]);   // хвърлейа: kaynak sözlüğün hatalı biçimi (§12)

test("tez kaynağındaki Kiril harf envanteri açıklanmıştır", () => {
  const inventory = new Set((source.match(/\p{Script=Cyrillic}/gu) || []));
  const unexpected = [...inventory]
    .filter(ch => !BULGARIAN_CYRILLIC.has(ch) && !ALLOWED_PASSTHROUGH.has(ch))
    .sort();

  assert.deepEqual(unexpected, [], `izin listesinde olmayan Kiril harfleri: ${unexpected.join(" ")}`);
});

test("tez kaynağındaki bütün Kiril sözcükler gidiş-dönüşte korunur", () => {
  assert.ok(words.length > 1000, `beklenenden az Kiril sözcük bulundu: ${words.length}`);

  const failures = [];
  for (const word of words) {
    if (KNOWN_CASE_LOSS.has(word) || KNOWN_ST_LOSS.has(word) || KNOWN_JA_LOSS.has(word)) continue;
    const latin = toLatin(word);
    const actual = toCyrillic(latin);
    if (actual !== word) failures.push({ word, latin, actual });
  }

  assert.deepEqual(failures, [],
    failures.map(({ word, latin, actual }) =>
      `${word} -> ${latin} -> ${actual} (beklenen: ${word})`,
    ).join("\n"));
});

test("bilinen iki harfli buyuk kasa siniri acikca kayitlidir", () => {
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

test("tez kaynakli Latin bicimler gidis-donuste korunur", () => {
  const failures = [];
  for (const word of words) {
    if (word === "ШТ") continue; // ŠT -> Щ -> Št: yalin iki harfli buyuk bicim, ДЖ ile ayni kasa siniri
    const latin = toLatin(word);
    const actual = toLatin(toCyrillic(latin));
    if (actual !== latin) failures.push({ word, latin, actual });
  }

  assert.deepEqual(failures, [],
    failures.map(({ word, latin, actual }) =>
      `${word} -> ${latin} -> ${actual} (beklenen: ${latin})`,
    ).join("\n"));
});
