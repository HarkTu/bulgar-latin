const test = require("node:test");
const assert = require("node:assert/strict");
const { toLatin, toCyrillic, ALPHABET } = require("../src/translit");

const PAIRS = [
  ["джудже", "ďuďe"], ["Джоб", "Ďob"], ["ДЖОБ", "ĎOB"], ["джезве", "ďezve"],
  ["мениджър", "meniďyr"], ["джамия", "ďamija"],
  // граница между представка и корен: d + ž, а не ď
  ["надживея", "nadživeja"], ["подживявам", "podživävam"],
  ["Надживях", "Nadživäh"], ["пренадживея", "prenadživeja"],
  // разграничение ьо / йо
  ["Йордан", "Jordan"], ["майор", "major"], ["Кольо", "Kolö"], ["синьо", "sinö"],
  ["щастлива", "štastliva"], ["Щъркел", "Štyrkel"], ["ЩАСТИЕ", "ŠTASTIE"], ["пустошта", "pustošta"],
  ["България", "Bylgarija"], ["ѝ", "ì"],
  ["Жълтата дюля беше щастлива, че пухът, който цъфна, замръзна като гьон.",
   "Žyltata dülä beše štastliva, če puhyt, kojto cyfna, zamryzna kato gön."],
];

test("кирилица -> латиница", () => {
  for (const [c, l] of PAIRS) assert.equal(toLatin(c), l, c);
});

test("правилото за граница при дж важи само за изброените корени (D-057)", () => {
  // над-/под-/пред- + жив-, жън-, жанр-: два звука, d + ž
  for (const [c, l] of [["надживея", "nadživeja"], ["подживявам", "podživävam"], ["наджъна", "nadžyna"], ["наджънвам", "nadžynvam"],
    ["поджанр", "podžanr"], ["Поджанрове", "Podžanrove"], ["надживописвам", "nadživopisvam"], ["НАДЖИВЕЯ", "NADŽIVEJA"]]) {
    assert.equal(toLatin(c), l, c);
    assert.equal(toCyrillic(l), c, l);
  }
  // всичко останало е /d͡ʒ/: имена, глаголи с на-/по-/пре- + дж-, нови думи
  for (const [c, l] of [["Наджиб", "Naďib"], ["Наджи", "Naďi"], ["Наджаф", "Naďaf"], ["Наджаков", "Naďakov"], ["Наджибула", "Naďibula"],
    ["Поджо", "Poďo"], ["наджапал", "naďapal"], ["наджасквам", "naďaskvam"], ["преджобвам", "preďobvam"], ["преджобен", "preďoben"]]) {
    assert.equal(toLatin(c), l, c);
    assert.equal(toCyrillic(l), c, l);
  }
  // корен от списъка може да се изключи с opts.djStems
  assert.equal(toLatin("надживея", { djStems: ["наджив"] }), "naďiveja");
});

test("правилото за граница приема повече от една външна представка", () => {
  assert.equal(toLatin("непренадживея"), "neprenadživeja");
  assert.equal(toLatin("безпреподживявам"), "bezprepodživävam");
});

test("при самостоятелни главни двубуквени единици регистърът на втората кирилска буква не се запазва", () => {
  assert.equal(toLatin("ДЖ ЬО"), "Ď Ö");
  assert.equal(toCyrillic("Ď Ö"), "Дж Ьо");
});

test("латиница -> кирилица", () => {
  for (const [c, l] of PAIRS) assert.equal(toCyrillic(l), c, l);
});

test("двупосочно преобразуване кирилица -> латиница -> кирилица", () => {
  const text = "Горда Стара планина, до ней Дунава синей. Джинът и чинът; " +
    "НАДЖИВЕЯ, ДЖУДЖЕ, Асансьор, гьол, ЬОЛ? Щъркел, Юлия, Ябълка, ѝ.";
  assert.equal(toCyrillic(toLatin(text)), text);
});

test("двупосочно преобразуване латиница -> кирилица -> латиница", () => {
  const text = "Ďuďe ďobove nadživeja, aktörite pödat? Štastie, Juli, JABYLKA, ĎOB, ŠTYRKEL, pustošta, näma.";
  assert.equal(toLatin(toCyrillic(text)), text);
});

test("старото ş и румънското ș се приемат на входа като щ, на изхода е št", () => {
  assert.equal(toCyrillic("șastie Șo şo"), "щастие Що що");
  assert.equal(toLatin(toCyrillic("ș")), "št");
});

test("втората съставка на сложна дума се смята за начало на дума (D-062)", () => {
  // първа съставка на -о/-е (поне три букви) или полу-/гала- + дума, която сама попада под правилото за границата
  const pairs = [
    ["самоизява", "samoizjava"], ["Самоизява", "Samoizjava"], ["САМОИЗЯВА", "SAMOIZJAVA"],
    ["самообявя", "samoobjavä"], ["самоизяждам", "samoizjaždam"], ["самоизям", "samoizjam"],
    ["волеизявление", "voleizjavlenie"], ["новообявен", "novoobjaven"], ["видеоизявление", "videoizjavlenie"],
    ["полуизям", "poluizjam"], ["галаобяд", "galaobjad"],
    // и при дж: само + над + живея
    ["самонадживяване", "samonadživävane"],
  ];
  for (const [c, l] of pairs) {
    assert.equal(toLatin(c), l, c);
    assert.equal(toCyrillic(l), c, l);
  }
  // не е сложна дума с граница: първата част не завършва на -о/-е или остатъкът не е под правилото
  const same = [["противобясна", "protivobäsna"], ["чернобял", "černobäl"], ["глобявам", "globävam"],
    ["запотявам", "zapotävam"], ["самоунизявам", "samounizävam"], ["видиотявам", "vidiotävam"],
    // корен изключение остава изключение и като втора съставка
    ["самопредял", "samopredäl"]];
  for (const [c, l] of same) {
    assert.equal(toLatin(c), l, c);
    assert.equal(toCyrillic(l), c, l);
  }
});

test("латиница в кирилски текст: сигурни правила, разширен режим и маркировка (D-064)", () => {
  const back = s => toCyrillic(toLatin(s));
  // По подразбиране остава на латиница само дума, която никоя кирилска дума не може да даде:
  // с буква извън азбуката (q, w, x) и римско число с X.
  assert.equal(back("гледа WWE и ползва Windows"), "гледа WWE и ползва Windows");
  assert.equal(toCyrillic("BMW"), "BMW");
  assert.equal(back("през XXI век, XIX и XVIII"), "през XXI век, XIX и XVIII");
  // Регресия (преглед на Codex): кирилска дума, чийто латински вид прилича на латинска дума или на римско число,
  // се връща на кирилица – отсъствието от речника и от извадката не значи, че думата е невъзможна.
  for (const w of ["Целсиус", "ИВ", "ИИ", "ВИИ", "ВИИИ", "ИИИ", "ВИ", "ИТ", "НАТО", "Гоогле", "цовид"]) {
    assert.equal(back(w), w, w);
    assert.equal(toCyrillic(toLatin(w, { markLatin: true })), w, w + " (с маркировка)");
  }
  // всичко двусмислено се чете като български текст
  assert.equal(toCyrillic("IT, TV, NATO, VI, I, V, II, IV"), "ИТ, ТВ, НАТО, ВИ, И, В, ИИ, ИВ");
  assert.equal(back("5 км"), "5 км");
  assert.equal(back("5 km"), "5 км");
  // сигурните правила се изключват с keepLatin: false
  assert.equal(toCyrillic("XXI", { keepLatin: false }), "XXИ");

  // Разширен режим (по избор, евристика): списъкът LATIN_KEEP и римските II, III, IV, VII, VIII остават на латиница.
  const ext = { keepLatin: "extended" };
  assert.equal(toCyrillic("Boris III gleda YouTube, Google i COVID", ext), "Борис III гледа YouTube, Google и COVID");
  assert.equal(toCyrillic("covid, IV, VII", ext), "covid, IV, VII");
  assert.equal(toCyrillic("IT, TV, VI, I, V", ext), "ИТ, ТВ, ВИ, И, В");
  // цената на разширения режим: кирилска дума със същия латински вид остава на латиница
  assert.equal(toCyrillic(toLatin("ИВ"), ext), "IV");
  // допълнителни думи: opts.latinWords (във всеки режим)
  assert.equal(toCyrillic("5 km", { latinWords: ["km"] }), "5 km");

  // Маркировка: с markLatin всяка латинска поредица от входа, която не е сигурна, се огражда с ⟦ ⟧.
  assert.equal(toLatin("5 km по TV в IT сектора на XXI век при Борис III", { markLatin: true }),
    "5 ⟦km⟧ po ⟦TV⟧ v ⟦IT⟧ sektora na XXI vek pri Boris ⟦III⟧");
  const mixed = "През XXI век Иван Асен II измина 5 km при –5 °C и гледа YouTube; вж. https://ibl.bas.bg и office@primer.bg, а не ИТ и ИВ.";
  assert.equal(toCyrillic(toLatin(mixed, { markLatin: true })), mixed);
  // маркираният текст се пази и без опция при връщане; маркерите се махат
  assert.equal(toCyrillic("⟦The Times⟧ pisa"), "The Times писа");
  // незатворен маркер не е маркировка
  assert.equal(toCyrillic("⟦km"), "⟦км");
  // кирилски текст без латиница не получава маркери
  assert.equal(toLatin("няма латиница", { markLatin: true }), "näma latinica");
});

test("щ = št: обратна посока и изключения (D-042)", () => {
  assert.equal(toCyrillic("štastie Štyrkel ŠTASTIE"), "щастие Щъркел ЩАСТИЕ");
  // съществително от женски род на ш + -та: изключение от ST_STEMS
  assert.equal(toCyrillic("pustošta"), "пустошта");
  assert.equal(toCyrillic(toLatin("пустошта")), "пустошта");
  // известно ограничение: последователност шт в чужди имена
  assert.equal(toLatin("Кшиштоф"), "Kšištof");
  assert.equal(toCyrillic("Kšištof"), "Кшищоф");
  // може да се разшири с opts.stStems
  assert.equal(toCyrillic("Kšištof", { stStems: ["kšišt"] }), "Кшиштоф");
  // заемки с ш + т, вписани в ST_STEMS (D-061): хаштаг, хештаг и формите им
  for (const w of ["хаштаг", "хаштагове", "хаштаговете", "Хаштаг", "ХАШТАГ", "хештаг", "хештага"]) {
    assert.equal(toCyrillic(toLatin(w)), w, w);
  }
  assert.equal(toLatin("хаштаг"), "haštag");
});

test("разложен (decomposed) вход се нормализира до NFC", () => {
  assert.equal(toCyrillic("d\u030Cuďe"), "джудже");
  // кирилски вход в NFD (й като и + U+0306, ѝ като и + U+0300): обичаен за текст от macOS
  assert.equal(toLatin("ма\u0438\u0306ка"), "majka");
  assert.equal(toLatin("\u0438\u0300"), "ì");
  assert.equal(toCyrillic(toLatin("ма\u0438\u0306ка")), "майка");
});

test("ударение с гравис върху ъ (както в речниците) се връща", () => {
  // ъ̀ е ъ + U+0300; в латиницата става y + U+0300 (ỳ, U+1EF3 в NFC)
  assert.equal(toLatin("ъ\u0300гъл"), "\u1EF3gyl");
  assert.equal(toCyrillic("\u1EF3gyl"), "ъ\u0300гъл");
  assert.equal(toCyrillic(toLatin("Ъ\u0300ГЪЛ")), "Ъ\u0300ГЪЛ");
});

test("азбуката е от 30 букви в обявения ред", () => {
  assert.deepEqual([...ALPHABET], "A B V G D Ď E Ž Z I J K L M N O P R S T U F H C Č Š Y Ö Ü Ä".split(" "));
  assert.equal(ALPHABET.length, 30);
});

test("ь извън съчетанието ьо предизвиква предупреждение и се запазва", () => {
  const w = [];
  assert.equal(toLatin("ь", { warn: m => w.push(m) }), "ь");
  assert.equal(w.length, 1);
});

test("букви извън кирилицата и знаци не се променят", () => {
  assert.equal(toLatin("ISO 9, 2009 г.!"), "ISO 9, 2009 g.!");
});

test("я и ю според позицията: след съгласна ä/ü, иначе ja/ju (D-049)", () => {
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

test("ja/ju: стар правопис, ограничения и корени изключения (D-049)", () => {
  // старият правопис (преди D-049) се приема на входа, изходът се нормализира по новото правило
  assert.equal(toCyrillic("äbylka Sofiä üli"), "ябълка София юли");
  assert.equal(toLatin(toCyrillic("äbylka Sofiä üli")), "jabylka Sofija juli");
  // й + я и ь + я
  assert.equal(toLatin("майя"), "majja");
  assert.equal(toCyrillic("majja"), "майя");
  // известно ограничение: й+а, й+у в чужди имена
  assert.equal(toLatin("Кайафа"), "Kajafa");
  assert.equal(toCyrillic("Kajafa"), "Каяфа");
  assert.equal(toCyrillic("Kajafa", { jaStems: ["kajafa"] }), "Кайафа");
  // самостоятелно, изцяло с главни букви: JA -> Я -> Ja
  assert.equal(toCyrillic("JA"), "Я");
  assert.equal(toLatin("Я"), "Ja");
});

test("на границата между представка и корен я/ю се пишат ja/ju (D-050)", () => {
  const pairs = [
    ["обява", "objava"], ["Обява", "Objava"], ["ОБЯВА", "OBJAVA"], ["обясни", "objasni"],
    ["изявление", "izjavlenie"], ["разяснение", "razjasnenie"],
    ["обяд", "objad"], ["изям", "izjam"], ["безядрен", "bezjadren"], ["разюздан", "razjuzdan"],
    ["необясним", "neobjasnim"], ["доизясня", "doizjasnä"], ["предястие", "predjastie"],
    ["разярен", "razjaren"], ["необятен", "neobjaten"], ["изящен", "izjašten"],
    // из + юд- (изюдя от юдя); след + обяд (разговорното следобяд до книжовното следобед)
    ["изюден", "izjuden"], ["изюдя", "izjudä"], ["следобяд", "sledobjad"],
  ];
  for (const [c, l] of pairs) {
    assert.equal(toLatin(c), l, c);
    assert.equal(toCyrillic(l), c, l);
  }
  // не е граница: коренът завършва на я или началото, наподобяващо представка, е част от корена
  const same = [["надявам", "nadävam"], ["изразява", "izrazäva"], ["заразявам", "zarazävam"],
    ["надялам", "nadälam"], ["подялба", "podälba"], ["вяра", "vära"], ["сянка", "sänka"],
    // на + дясно (корен дясн-), не над + ясно
    ["надясно", "nadäsno"], ["вдясно", "vdäsno"], ["отдясно", "otdäsno"], ["дясно", "däsno"]];
  for (const [c, l] of same) {
    assert.equal(toLatin(c), l, c);
    assert.equal(toCyrillic(l), c, l);
  }
  // корени изключения: дори правилото да съвпада по форма, да се пише ä
  assert.equal(toLatin("обява", { jaBoundaryStems: ["обяв"] }), "obäva");
});

test("знаците за ударение остават на мястото си и текстът се връща (D-051 преглед)", () => {
  for (const w of ["ма\u0301йка", "я\u0301бълка", "ъ\u0301гъл", "Со\u0301фия", "и\u0301мам", "на\u0300 масата"]) {
    const l = toLatin(w);
    assert.equal(toCyrillic(l), w.normalize("NFC"), `${w} -> ${l}`);
  }
  // изходът е в NFC: a + U+0301 става á (предварително съставена буква)
  assert.equal(toLatin("ма\u0301йка"), "m\u00e1jka");
  assert.equal(toCyrillic("m\u00e1jka"), "ма\u0301йка");
});

test("опциите са незадължителни и корените изключения не зависят от регистъра", () => {
  assert.equal(toLatin("джоб", null), "ďob");
  assert.equal(toCyrillic("ďob", null), "джоб");
  assert.equal(toLatin("надживея", { djStems: ["НАДЖИВ"] }), "naďiveja");
  assert.equal(toLatin(123), "123");
  assert.equal(toLatin(""), "");
});

test("на + джасвам не е граница между представка и корен: ď, не d+ž", () => {
  for (const [c, l] of [["наджасвам", "naďasvam"], ["Наджасквам", "Naďaskvam"], ["джасвам", "ďasvam"]]) {
    assert.equal(toLatin(c), l, c);
    assert.equal(toCyrillic(l), c, l);
  }
});

test("правилото за граница при я/ю обхваща и членуваните форми (D-050)", () => {
  for (const [c, l] of [["изял", "izjal"], ["изяла", "izjala"], ["изялата", "izjalata"], ["изялият", "izjalijat"], ["изялите", "izjalite"], ["изялото", "izjaloto"]]) {
    assert.equal(toLatin(c), l, c);
    assert.equal(toCyrillic(l), c, l);
  }
});

// Причастия на -ял, чиято основа не е представка + ям: преда -> предял, заразя -> заразял, поразя -> поразял.
// Корените са в JA_BOUNDARY_STEMS; изключението важи и след външна представка (напредял).
test("причастия на -ял, които не са представка + ям, се пишат с ä", () => {
  const pairs = [["предял", "predäl"], ["предялата", "predälata"],
    ["напредял", "napredäl"], ["понапредял", "ponapredäl"], ["препредял", "prepredäl"], ["заразял", "zarazäl"], ["поразялият", "porazälijat"]];
  for (const [c, l] of pairs) {
    assert.equal(toLatin(c), l, c);
    assert.equal(toCyrillic(l), c, l);
  }
  // представка + ям остава граница
  // надял е омограф (над + ям и надея се); пише се по книжовния глагол надям (D-058)
  for (const [c, l] of [["изял", "izjal"], ["доизял", "doizjal"], ["отял", "otjal"], ["разяла", "razjala"], ["подял", "podjal"], ["надям", "nadjam"],
    ["надял", "nadjal"], ["надяла", "nadjala"], ["надялото", "nadjaloto"]]) {
    assert.equal(toLatin(c), l, c);
    assert.equal(toCyrillic(l), c, l);
  }
});

test("корен изключение важи и след външна представка", () => {
  assert.equal(toLatin("понаджасвам"), "ponaďasvam");
  assert.equal(toLatin("ненаджасквам"), "nenaďaskvam");
  assert.equal(toLatin("пренадживея", { djStems: ["наджив"] }), "prenaďiveja");
});

test("ударение върху я, ю, ьо и е: знакът остава върху гласната и текстът се връща", () => {
  // ю + U+0301 се съставя в NFC до ǘ (U+01D8); при връщане буквата ü остава цяла, а знакът се отделя
  const pairs = [["лю\u0301бя", "l\u01d8bä"], ["клю\u0300ч", "kl\u01dcč"], ["ЛЮ\u0301БЯ", "L\u01d7BÄ"],
    ["бя\u0301л", "bä\u0301l"], ["синьо\u0301", "sinö\u0301"], ["я\u0301бълка", "j\u00e1bylka"],
    // е + U+0300 в NFC е отделна кирилска буква ѐ (U+0450); на латиница е è
    ["дет\u0450", "det\u00e8"], ["п\u0450я", "p\u00e8ja"], ["\u0400ТО", "\u00c8TO"]];
  for (const [c, l] of pairs) {
    assert.equal(toLatin(c), l, c);
    assert.equal(toCyrillic(l), c.normalize("NFC"), l);
  }
  assert.equal(toLatin("дете\u0300"), "det\u00e8");                    // разложен вход
  assert.equal(toCyrillic("det\u00e8"), "дет\u0450");                  // изходът на кирилица е в NFC
});

test("знакът за ударение не променя правилата за граница и за главни букви", () => {
  const pairs = [["обя\u0301ва", "obj\u00e1va"], ["изя\u0301м", "izj\u00e1m"], ["на\u0301дживея", "n\u00e1dživeja"],
    ["НО\u0301Щ", "N\u00d3ŠT"], ["СОФИ\u0301Я", "SOF\u00cdJA"], ["Я\u0301БЪЛКА", "J\u00c1BYLKA"], ["Ю\u0301ЛИ", "J\u00daLI"],
    ["ЬО\u0301Л", "Ö\u0301L"], ["ДЖО\u0301Б", "Ď\u00d3B"]];
  for (const [c, l] of pairs) {
    assert.equal(toLatin(c), l, c);
    assert.equal(toCyrillic(l), c, l);
  }
});
