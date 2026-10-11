const test = require("node:test");
const assert = require("node:assert/strict");
const { toLatin, toCyrillic } = require("../src/translit");

const PAIRS = [
  ["джудже", "ďuďe"], ["Джоб", "Ďob"], ["ДЖОБ", "ĎOB"], ["джезве", "ďezve"],
  ["мениджър", "meniďyr"], ["джамия", "ďamija"],
  // onek siniri: d + ž, ď degil
  ["надживея", "nadživeja"], ["подживявам", "podživävam"],
  ["Надживях", "Nadživäh"], ["пренадживея", "prenadživeja"],
  // ьо / йо ayrimi
  ["актьор", "aktör"], ["синьо", "sinö"], ["Кольо", "Kolö"], ["АКТЬОР", "AKTÖR"],
  ["Йордан", "Jordan"], ["майор", "major"],
  ["щастлива", "štastliva"], ["Щъркел", "Štyrkel"], ["ЩАСТИЕ", "ŠTASTIE"], ["пустошта", "pustošta"],
  ["България", "Bylgarija"], ["ѝ", "ì"],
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
  assert.equal(toLatin("непренадживея"), "neprenadživeja");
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
  const text = "Ďuďe ďobove nadživeja, aktörite pödat? Štastie, Juli, JABYLKA, ĎOB, ŠTYRKEL, pustošta, näma.";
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

test("я ve ю konuma gore: unsuzden sonra ä/ü, aksi halde ja/ju (D-049)", () => {
  const pairs = [
    ["ябълка", "jabylka"], ["Ябълка", "Jabylka"], ["ЯБЪЛКА", "JABYLKA"],
    ["моя", "moja"], ["София", "Sofija"], ["СОФИЯ", "SOFIJA"], ["която", "kojato"],
    ["няма", "näma"], ["бял", "bäl"], ["тя", "tä"], ["ТЯ", "TÄ"], ["щях", "štäh"],
    ["юли", "juli"], ["Юлия", "Julija"], ["съюз", "syjuz"], ["СЪЮЗ", "SYJUZ"],
    ["бюджет", "büďet"], ["включително", "vklüčitelno"], ["дюля", "dülä"],
    ["я", "ja"], ["Я", "Ja"],
  ];
  for (const [c, l] of pairs) {
    assert.equal(toLatin(c), l, c);
    assert.equal(toCyrillic(l), c, l);
  }
});

test("ja/ju: eski yazim, sinirlamalar ve istisna kokleri (D-049)", () => {
  // eski (D-049 oncesi) yazim girdide kabul edilir, cikti yeni kurala gore normallesir
  assert.equal(toCyrillic("äbylka Sofiä üli"), "ябълка София юли");
  assert.equal(toLatin(toCyrillic("äbylka Sofiä üli")), "jabylka Sofija juli");
  // й + я ve ь + я
  assert.equal(toLatin("майя"), "majja");
  assert.equal(toCyrillic("majja"), "майя");
  // bilinen sinirlama: yabanci adlardaki й+а, й+у
  assert.equal(toLatin("Кайафа"), "Kajafa");
  assert.equal(toCyrillic("Kajafa"), "Каяфа");
  assert.equal(toCyrillic("Kajafa", { jaStems: ["kajafa"] }), "Кайафа");
  // tek basina tamami buyuk: JA -> Я -> Ja
  assert.equal(toCyrillic("JA"), "Я");
  assert.equal(toLatin("Я"), "Ja");
});

test("on ek sinirinda я/ю iki sestir: ja/ju yazilir (D-050)", () => {
  const pairs = [
    ["обява", "objava"], ["Обява", "Objava"], ["ОБЯВА", "OBJAVA"], ["обясни", "objasni"],
    ["изявление", "izjavlenie"], ["разяснение", "razjasnenie"], ["надясно", "nadjasno"],
    ["обяд", "objad"], ["изям", "izjam"], ["безядрен", "bezjadren"], ["разюздан", "razjuzdan"],
    ["необясним", "neobjasnim"], ["доизясня", "doizjasnä"], ["предястие", "predjastie"],
    ["разярен", "razjaren"], ["необятен", "neobjaten"], ["изящен", "izjašten"],
  ];
  for (const [c, l] of pairs) {
    assert.equal(toLatin(c), l, c);
    assert.equal(toCyrillic(l), c, l);
  }
  // sinir degil: kok я ile bitiyor ya da on ek gorunumlu baslangic kokun parcasi
  const same = [["надявам", "nadävam"], ["изразява", "izrazäva"], ["заразявам", "zarazävam"],
    ["надялам", "nadälam"], ["подялба", "podälba"], ["вяра", "vära"], ["сянка", "sänka"]];
  for (const [c, l] of same) {
    assert.equal(toLatin(c), l, c);
    assert.equal(toCyrillic(l), c, l);
  }
  // istisna kokleri: kural bicimce uysa da ä yazilsin
  assert.equal(toLatin("обява", { jaBoundaryStems: ["обяв"] }), "obäva");
});
