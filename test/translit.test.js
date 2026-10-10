const test = require("node:test");
const assert = require("node:assert/strict");
const { toLatin, toCyrillic } = require("../src/translit");

const PAIRS = [
  ["джудже", "ďuďe"], ["Джоб", "Ďob"], ["ДЖОБ", "ĎOB"], ["джезве", "ďezve"],
  ["мениджър", "meniďyr"], ["джамия", "ďamiä"],
  // onek siniri: d + ž, ď degil
  ["надживея", "nadživeä"], ["подживявам", "podživävam"],
  ["Надживях", "Nadživäh"], ["пренадживея", "prenadživeä"],
  // ьо / йо ayrimi
  ["актьор", "aktör"], ["синьо", "sinö"], ["Кольо", "Kolö"], ["АКТЬОР", "AKTÖR"],
  ["Йордан", "Jordan"], ["майор", "major"],
  ["щастлива", "štastliva"], ["Щъркел", "Štyrkel"], ["ЩАСТИЕ", "ŠTASTIE"], ["пустошта", "pustošta"],
  ["България", "Bylgariä"], ["ѝ", "ì"],
  ["Жълтата дюля беше щастлива, че пухът, който цъфна, замръзна като гьон.",
   "Žyltata dülä beše štastliva, če puhyt, kojto cyfna, zamryzna kato gön."],
];

test("Kiril -> Latin", () => {
  for (const [c, l] of PAIRS) assert.equal(toLatin(c), l, c);
});

test("sinir kurali istisna kokleriyle asilir", () => {
  // varsayimsal "пре"+"джоб": kural d+ž verir, istisna ď'ye cevirir
  assert.equal(toLatin("преджобен"), "predžoben");
  assert.equal(toLatin("преджобен", { djStems: ["преджоб"] }), "preďoben");
});

test("sinir kurali birden cok dis on eki kabul eder", () => {
  assert.equal(toLatin("непренадживея"), "neprenadživeä");
  assert.equal(toLatin("безпреподживявам"), "bezprepodživävam");
});

test("yalin buyuk iki harfli birimlerde ikinci Kiril harfinin kasasi korunamaz", () => {
  assert.equal(toLatin("ДЖ ЬО"), "Ď Ö");
  assert.equal(toCyrillic("Ď Ö"), "Дж Ьо");
});

test("Latin -> Kiril", () => {
  for (const [c, l] of PAIRS) assert.equal(toCyrillic(l), c, l);
});

test("Kiril -> Latin -> Kiril gidis-donus", () => {
  const text = "Горда Стара планина, до ней Дунава синей. Джинът и чинът; " +
    "НАДЖИВЕЯ, ДЖУДЖЕ, Асансьор, гьол, ЬОЛ? Щъркел, Юлия, Ябълка, ѝ.";
  assert.equal(toCyrillic(toLatin(text)), text);
});

test("Latin -> Kiril -> Latin gidis-donus", () => {
  const text = "Ďuďe ďobove nadživeä, aktörite pödat? Štastie, Üli, ÄBYLKA, ĎOB, ŠTYRKEL, pustošta.";
  assert.equal(toLatin(toCyrillic(text)), text);
});

test("eski ş ve Romen ș girdisi щ olarak kabul edilir, cikti št", () => {
  assert.equal(toCyrillic("șastie Șo şo"), "щастие Що що");
  assert.equal(toLatin(toCyrillic("ș")), "št");
});

test("щ = št: ters yon ve istisnalar (D-042)", () => {
  assert.equal(toCyrillic("štastie Štyrkel ŠTASTIE"), "щастие Щъркел ЩАСТИЕ");
  // ш ile biten disil ad + -та: ST_STEMS istisnasi
  assert.equal(toCyrillic("pustošta"), "пустошта");
  assert.equal(toCyrillic(toLatin("пустошта")), "пустошта");
  // bilinen sinirlama: yabanci adlardaki шт dizisi
  assert.equal(toLatin("Кшиштоф"), "Kšištof");
  assert.equal(toCyrillic("Kšištof"), "Кшищоф");
  // opts.stStems ile genisletilebilir
  assert.equal(toCyrillic("Kšištof", { stStems: ["kšišt"] }), "Кшиштоф");
});

test("ayrik (decomposed) girdi NFC'ye normalize edilir", () => {
  assert.equal(toCyrillic("d\u030Cuďe"), "джудже");
});

test("acikta kalan ь uyarilir ve korunur", () => {
  const w = [];
  assert.equal(toLatin("ь", { warn: m => w.push(m) }), "ь");
  assert.equal(w.length, 1);
});

test("Latin disi harfler ve isaretler degismez", () => {
  assert.equal(toLatin("ISO 9, 2009 г.!"), "ISO 9, 2009 g.!");
});
