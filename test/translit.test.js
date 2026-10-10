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
  ["щастлива", "şastliva"], ["България", "Bylgariä"], ["ѝ", "ì"],
  ["Жълтата дюля беше щастлива, че пухът, който цъфна, замръзна като гьон.",
   "Žyltata dülä beše şastliva, če puhyt, kojto cyfna, zamryzna kato gön."],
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
  const text = "Ďuďe ďobove nadživeä, aktörite pödat? Şastie, Üli, ÄBYLKA, ĎOB.";
  assert.equal(toLatin(toCyrillic(text)), text);
});

test("Romen ș girdisi Turk ş ile esdeger", () => {
  assert.equal(toCyrillic("șastie Șo"), "щастие Що");
  assert.equal(toLatin(toCyrillic("ș")), "ş");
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
