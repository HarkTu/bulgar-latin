/*
 * Азбука Bulgar Latin: преобразувател кирилица <-> латиница (двупосочен; обратим за кирилските думи
 * на съвременен български текст с ограниченията, описани по-долу).
 * UMD за Node (require) и за браузър (window.BulgarLatin).
 *
 * Правила:
 *  - Една кирилска буква -> една латинска буква; "дж" (/d͡ʒ/) -> ď, "ьо" -> ö; щ, я, ю могат да са две букви
 *    (št; ja, ju според позицията).
 *  - Сложни думи (D-062): втората съставка се смята за начало на дума, когато първата завършва на -о/-е
 *    (или е полу-, гала-) и остатъкът сам попада под правилото за граница: самоизява -> samoizjava.
 *  - Граница между представка и корен: над-/под-/пред- + корен на ж- от списъка (жив-, жън-, жанр-; D-057),
 *    напр. надживея, поджанр, са два отделни звука /d/+/ʒ/ и се пише d+ž, а не ď. Всяко друго дж е /d͡ʒ/ -> ď
 *    (Наджиб -> Naďib, наджасквам -> naďaskvam). В обратната посока "dž" винаги е д+ж.
 *  - "щ" = /ʃt/ е две фонеми и се пише "št" (D-042, по румънския модел "șt"); в обратната посока
 *    "št" е щ, освен изключенията в ST_STEMS (пустош-та, хаштаг). шт в чужди имена (Кшиштоф)
 *    е известно ограничение. Старите ş / ș се приемат на входа като щ, но не се извеждат.
 *  - "я" и "ю" се пишат според позицията (D-049; съответствие за а и у на кирилското разграничение ьо/йо):
 *    след съгласна стават една буква, ä / ü, която бележи гласната и мекостта на съгласната
 *    пред нея (няма -> näma); в началото на думата, след гласна,
 *    след й и след ь са два звука и стават ja / ju (ябълка -> jabylka, София -> Sofija).
 *    В обратната посока "ja" -> я, "ju" -> ю; ä / ü се приемат като я / ю във всяка позиция.
 *    В речника няма последователности йа и йу; й+а в чужди имена (Кайафа) е известно ограничение,
 *    може да се запази с opts.jaStems.
 *  - Граница между представка и корен (D-050): я / ю в началото на корен след представка (об-ява,
 *    из-ясня, раз-юздан) се пишат ja / ju (objava) – правописна уговорка, обвързана с морфемната
 *    граница, не твърдение за изговора. Правилото се опира на списък от представки и корени
 *    (JA_BOUNDARY_RE); думи като "надявам", "изразява", "надясно" (на + дясно) не са граница.
 *    Корените в JA_BOUNDARY_STEMS отменят правилото за граница (предял, заразял -> predäl, zarazäl),
 *    също и след външна представка (напредял); opts.djStems прави същото за правилото при дж.
 *  - Знаци за ударение (U+0300, U+0301 и др.) остават върху гласната си: "ма́йка" -> "májka" -> "ма́йка",
 *    "лю́бя" -> "lǘbä" -> "лю́бя". Правилата гледат само буквите, знаците не ги променят (обя́ва -> objáva).
 *    Изходът и в двете посоки е нормализиран до NFC; при връщане предварително съставените латински букви
 *    извън азбуката (á, é, ǘ …) се разлагат, за да се възстанови кирилската буква със знака. Ударено е
 *    с гравис в NFC е отделната кирилска буква ѐ (U+0450) и става è.
 *  - Небългарски кирилски букви (ы, э, ё, і, ї, є, ђ, љ, њ, џ …) и латински букви извън азбуката
 *    (q, w, x …) минават непроменени, без предупреждение; изходът тогава е със смесена писменост.
 *  - Латиница в кирилския вход (римски цифри, мерни единици, съкращения, адреси) минава непроменена към
 *    латиницата. При връщане (D-064) по подразбиране остава на латиница само дума, която никоя кирилска
 *    дума не може да даде: с буква q, w или x и римско число с X. Всичко друго се чете като български
 *    текст (IT -> ИТ, km -> км, II -> ИИ): известно ограничение; така нито една кирилска дума не се губи.
 *    Пълно връщане: toLatin(текст, { markLatin: true }) огражда вмъкнатата латиница с ⟦ ⟧, а toCyrillic
 *    пази ограденото и маха маркерите.
 *    Разширен режим по избор: toCyrillic(текст, { keepLatin: "extended" }) пази и римските II, III, IV, VII,
 *    VIII и думите от списъка LATIN_KEEP (чести латински думи от извадката, чийто кирилски прочит не се
 *    среща в нея и в речника). Това е евристика: кирилска дума със същия латински вид (ИВ -> IV, Целсиус ->
 *    Celsius) тогава остава на латиница. opts.keepLatin: false изключва и сигурните правила; opts.latinWords
 *    добавя думи.
 *  - Известно ограничение за регистъра: самостоятелните изцяло главни двубуквени "ДЖ" и "ЬО"
 *    не могат да пренесат в една латинска буква регистъра на втората буква (Ď -> Дж, Ö -> Ьо).
 *    По същия начин самостоятелните "JA" / "JU" при връщане стават "Ja" / "Ju". Същото важи за
 *    смесен регистър вътре в думата (ГЬОл) и за двубуквена единица до цифра или дефис (ДЖ1).
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.BulgarLatin = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const CYR2LAT = {
    "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "е": "e", "ж": "ž", "з": "z",
    "и": "i", "й": "j", "к": "k", "л": "l", "м": "m", "н": "n", "о": "o", "п": "p",
    "р": "r", "с": "s", "т": "t", "у": "u", "ф": "f", "х": "h", "ц": "c", "ч": "č",
    "ш": "š", "щ": "št", "ъ": "y", "ю": "ü", "я": "ä", "ѝ": "ì",
  };
  const LAT2CYR = {};
  for (const [c, l] of Object.entries(CYR2LAT)) if (l.length === 1) LAT2CYR[l] = c;
  LAT2CYR["ď"] = "дж";
  LAT2CYR["ö"] = "ьо";
  // Стари форми (преди D-042): ş / ș все още се приемат на входа като щ, но не се извеждат.
  LAT2CYR["ş"] = "щ";
  LAT2CYR["ș"] = "щ";

  // В обратната посока "št" по подразбиране е щ (в речника няма последователност шт). Истинско ш+т: съществително
  // от женски род на ш + определителен член -та (пустош-та) и заемките хаштаг / хештаг (D-061). Списъкът покрива
  // известните думи; шт в чужди имена (Кшиштоф), в нови заемки и в разговорни форми (наште) е известно ограничение.
  const ST_STEMS = ["pustoš", "haštag", "heštag"];

  // Кирилски съгласни, след които я / ю стават една буква (ä / ü: гласна + мекост). й и ь не са тук:
  // след тях я / ю са два звука (майя -> majja).
  const CONSONANTS = new Set("бвгджзклмнпрстфхцчшщ");
  // Корени с истинско й+а / й+у (латиница, малки букви). В българския речник няма такива; за чужди
  // имена се подават с opts.jaStems.
  const JA_STEMS = [];

  // външна представка + над/под/пред + корен, започващ с ж => граница (D-057). Коренът трябва да е от списъка:
  // жив- (надживея, надживописвам), жън- (наджъна), жанр- (поджанр). Всяко друго дж след на-/по-/пре- е /d͡ʒ/:
  // имена (Наджиб, Поджо, Наджаков) и глаголи с на-/по-/пре- + дж- (наджасквам, наджапам, преджобвам).
  // Същият израз е повторен в research/letter_freq.py; тест сравнява двата.
  const BOUNDARY_RE = /^((?:не|пре|по|за|из|раз|без|въз)*(?:над|под|пред))(ж)(?=ив|ън|анр)/i;

  // представка + корен, започващ с я/ю => граница: я/ю е първата буква на корена (ja/ju). Списъкът се
  // проверява спрямо съвпаденията в речника (test/dictionary-roundtrip.test.js). Пред ясн- стоят само об-, из- и раз-:
  // надясно е на + дясно. След из- стои и юд- (изюден от юдя). Сред външните представки е и след- (следобяд = след + обяд).
  // Същият израз е повторен в research/letter_freq.py; тест сравнява двата.
  const JA_BOUNDARY_RE = /^((?:не|пре|по|за|до|на|при|про|след)*(?:(?:об|из|пред|от)(?=яв)|(?:об|из|раз)(?=ясн)|(?:об|из|раз|под|над|пред|от|без)(?=яд|яж|ям$|ял(?:а|и|о|ата|ия|ият|ите|ото)?$)|(?:об|из|раз|под)(?=язд|яжд)|(?:об|раз|из)(?=юзд)|из(?=ящ|юд)|пред(?=яст)|раз(?=яр)|об(?=ят)))([яю])/i;

  const isUpper = ch => !!ch && ch !== ch.toLowerCase() && ch === ch.toUpperCase();
  const isLower = ch => !!ch && ch !== ch.toUpperCase() && ch === ch.toLowerCase();
  const applyCase = (src, out) => (isUpper(src) ? out.charAt(0).toUpperCase() + out.slice(1) : out);

  // Пренася регистъра на двубуквена кирилска единица върху една латинска буква.
  const caseOf2 = (a, out) => (isUpper(a) ? out.toUpperCase() : out);

  // Думата се разделя на букви и знаците (ударения), които ги следват. Правилата гледат само буквите,
  // а знаците се връщат след буквата, към която принадлежат.
  const MARK_RE = /\p{M}/u;
  function splitMarks(w) {
    const letters = [], marks = [];
    for (const ch of w) {
      if (letters.length && MARK_RE.test(ch)) marks[marks.length - 1] += ch;
      else { letters.push(ch); marks.push(""); }
    }
    return { letters, marks };
  }

  // Преобразува буквите L[from..to) (със знаците M); съседите извън този отрязък не се гледат,
  // затова представката и коренът на граница се подават поотделно.
  function lettersToLatin(L, M, from, to, word, warn) {
    let out = "";
    for (let i = from; i < to; i++) {
      const a = L[i], b = i + 1 < to ? L[i + 1] : undefined, prev = i > from ? L[i - 1] : undefined;
      const al = a.toLowerCase(), bl = b && b.toLowerCase();
      if (al === "д" && bl === "ж") { out += caseOf2(a, "ď") + M[i] + M[i + 1]; i++; continue; }
      if (al === "ь" && bl === "о") { out += caseOf2(a, "ö") + M[i] + M[i + 1]; i++; continue; }
      if (al === "щ") {
        // Щ -> "ŠT" в контекст изцяло с главни букви (ЩЪРКЕЛ), иначе "Št" (Щъркел)
        const allCaps = isUpper(a) && (isUpper(b) || (isUpper(prev) && !isLower(b)));
        out += (!isUpper(a) ? "št" : allCaps ? "ŠT" : "Št") + M[i];
        continue;
      }
      if (al === "я" || al === "ю") {
        const soft = !!prev && CONSONANTS.has(prev.toLowerCase());
        if (soft) { out += applyCase(a, al === "я" ? "ä" : "ü") + M[i]; continue; }
        // два звука: j + a / j + u. Я -> "JA" в контекст изцяло с главни букви (СОФИЯ), иначе "Ja" (Ябълка)
        const v = al === "я" ? "a" : "u";
        const allCaps = isUpper(a) && (isUpper(b) || (isUpper(prev) && !isLower(b)));
        out += (!isUpper(a) ? "j" + v : allCaps ? "J" + v.toUpperCase() : "J" + v) + M[i];
        continue;
      }
      if (al === "ь") { warn && warn(`ь извън съчетанието ьо: "${word}"`); out += a + M[i]; continue; }
      const m = CYR2LAT[al];
      out += (m ? applyCase(a, m) : a) + M[i];
    }
    return out;
  }

  // Корени, които отговарят на правилото за граница при дж, но всъщност съдържат /d͡ʒ/ (с представката, малки букви).
  // След D-057 правилото е списък от корени и в речника няма такива думи; списъкът остава за opts.djStems.
  const DJ_STEMS = [];
  // Корени, които по форма отговарят на правилото за граница при я/ю, но всъщност не са граница (кирилица, малки букви).
  // Причастия на -ял от глаголи, които не са представка + ям: предял (преда), заразял (заразя), поразял (поразя).
  // надял не е тук: то е омограф – причастие и на над + ям (надяждам), и на остарялото надея се. Двете четения не се
  // различават без контекст; пише се по книжовния глагол надям – с граница, nadjal (D-058). Същата форма надяла
  // (и подяла) е и 3 л. ед. ч. на надялам (подялам), които не са граница: формата се пише по глагола с ям.
  const JA_BOUNDARY_STEMS = ["предял", "заразял", "поразял"];

  // Корен изключение важи и когато пред него стоят външните представки, които приема самото правило
  // (напредял; при дж – корените, подадени с opts.djStems).
  const OUTER_DJ = "(?:не|пре|по|за|из|раз|без|въз)*", OUTER_JA = "(?:не|пре|по|за|до|на|при|про|след)*";
  const escapeRe = str => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const stemRe = (outer, stems) => (stems.length ? new RegExp("^" + outer + "(?:" + stems.map(escapeRe).join("|") + ")") : null);

  // Сложни думи (D-062): втората съставка се смята за начало на дума. Шевът се разпознава формално: първата
  // съставка е поне три букви и завършва на съединителна гласна -о/-е (само-, ново-, воле-, видео-) или е една от
  // изброените (полу-, гала-), а остатъкът сам попада под едно от двете правила за граница: самоизява = само +
  // из + ява -> samoizjava. Същото е повторено в research/letter_freq.py; тест сравнява двете.
  const COMPOUND_VOWELS = "ое", COMPOUND_FIRSTS = ["полу", "гала"];
  const isCompoundFirst = first => COMPOUND_VOWELS.includes(first[first.length - 1]) || COMPOUND_FIRSTS.includes(first);

  const lowerAll = arr => arr.map(s => String(s).toLowerCase());

  // Латински вмъквания в кирилски текст (D-064). Сигурно латинска е само дума, която никоя кирилска дума не може да
  // даде: с буква q, w или x (азбуката ги няма) и римско число с X. Това важи по подразбиране. Разширеният режим
  // (keepLatin: "extended") добавя евристика: римските II, III, IV, VII, VIII и списъка LATIN_KEEP от
  // research/latin_keep.json; при него кирилска дума със същия латински вид остава на латиница.
  const ROMAN_RE = /^M{0,3}(?:CM|CD|D?C{0,3})(?:XC|XL|L?X{0,3})(?:IX|IV|V?I{0,3})$/;
  const ROMAN_SAFE = ["II", "III", "IV", "VII", "VIII"];
  // <latin-keep: поражда се от gen_latin_keep.js, не се редактира на ръка>
  const LATIN_KEEP = new Set("about academy access act action actualno advanced airbus airlines alive all alliance alpha alphabet america american angels animal apple around ascii association atlantic attack avn baby back ballet basic battle bay beam beautiful beauty before believe bell bellingcat benz better beyond billboard binance biontech bitcoin black blackstone block blood bloomberg blue blues body boeing book books boom boot bosch boston boy boys british brother brothers bsd bulgaria bull burning business caf california call cambridge camp canada canal candy capital cartoon casa cash casino cat cbs cd celsius center century ch challenge championship chanel change channel charles chart chase chess chevron chicago child children china choice chris cinema circle cisv citigroup city classic cloud club cm cnbc coca code cole college com come comedy comes comics common company computer conference control cool core corp corporation country court cov covid cr credit cross css cube cup daily dance dancing day days dead death deep defense design deutsche deutschland devil dictionary die digital direct dirty discovery disney dj double dragon dragons dream dreams dungeons dynamics earth ec eclipse economics economist edition editor electric electronics empire energy engine england english eniac enterprise entertainment esg espn eth ethereum eur euractiv euro eurofighter europa europe european eventim ever evil eye eyes face facebook factcheck factor factory fair falcon family fantasy fda ferrari finance financial fire first fitch five flash fleet fly food forbes force forever fortran foundation four free freedom fuelo full fund future gallery game games gemcorp generation gesellschaft ghz girl girls golden good google grace great greatest green groovy groupe guardian guide guitar hall hand happy have hbo hdmi health heart heaven hell hello henry here high hills history hms home hope horizon house html http https hyundai hz ibm icgb iec igb impact independent industries innovation institute intelligence international ios ipad iphone ipv irc iron isbn italia itf itunes jack james japan javascript javelin jazz jean joe john joint jones joseph journal joy jp jpmorgan jr js junior just justice jysk kbc kelly khz kill kiss kitchen lady last lcd league life light lights linkedin little live llc lng love ltd lufthansa lz machine magazine magic mail main mall management manager maria mastercard mcdonald mckinsey metacritic mhz michael microsoft mind mirage miss mode money moody mother motion movie msdn museum music mvc national nature nbc nct nft ngc night nissan noble north norton nothing nukem number nvidia object ocean office oil oneplus online oracle orange orchestra other our out page paradise paramount party pascal pay paypal pc pci pda peace people perfect perl peugeot pfizer ph philips php picture pictures pierre place play player playstation please plus police policing politico porsche prince private prize processing productions project proof public publishing pure purple racing rain ratings ray rca record records renault republic research reuters revolut revolution rfc rich richard right rights rise road rock rolling rolls romantic room roses rover royal royce ruby russia ryanair sachs sars say scala schneider school science sciences search sears second secret security seedblink series server service services sh she shell siemens single sky smith society sony sound source south space special spider spotify stanley starbucks state states station stay stone story street study style suisse summer summit sunday survivor suse svg system systems tbi team technologies technology teen telegraph th that theatre they things third this thomas three tiger time times today together tokyo tonight touch tour toyota trade training true trust truth ttf type typhoon uefi unicredit unilever united university url usb usd utc utf vc venture ventures vhs virgin vision visual vivacom vogue voice volume ya yahoo yc year years york you young your youtube zapernik zeitung zone zoom".split(" "));
  // </latin-keep>
  const isLatinOnly = bare => /^[A-Za-z]+$/.test(bare);
  const surelyLatin = bare => isLatinOnly(bare) && (/[qwx]/i.test(bare) || (ROMAN_RE.test(bare) && bare.includes("X")));
  const likelyLatin = bare => isLatinOnly(bare) && (ROMAN_SAFE.includes(bare) || LATIN_KEEP.has(bare.toLowerCase()));
  const MARK_OPEN = "\u27E6", MARK_CLOSE = "\u27E7";   // ⟦ ⟧
  const MARKED_RE = /\u27E6([^\u27E6\u27E7]*)\u27E7/g;

  // Дума = букви със знаците за ударение между тях (знаците не прекъсват думата).
  const WORD_RE = /[\p{L}][\p{L}\p{M}]*/gu;

  function toLatin(text, opts) {
    opts = opts || {};
    const warn = typeof opts.warn === "function" ? opts.warn : null;
    const djRe = stemRe(OUTER_DJ, DJ_STEMS.concat(lowerAll(opts.djStems || [])));
    const jaRe = stemRe(OUTER_JA, JA_BOUNDARY_STEMS.concat(lowerAll(opts.jaBoundaryStems || [])));
    // ѐ / Ѐ (U+0450, U+0400) са е + знак за ударение: разлагат се, за да се преобразува буквата е
    let src = String(text).normalize("NFC");
    // Маркировка (D-064): всяка поредица от латински букви във входа се огражда с ⟦ ⟧, освен когато е цяла дума,
    // която е сигурно латинска. Така се пазят и латински букви вътре в кирилска дума, а връщането е пълно.
    if (opts.markLatin) {
      const input = src;
      src = input.replace(/\p{Script=Latin}[\p{Script=Latin}\p{M}]*/gu, (run, at) => {
        const before = at ? input[at - 1] : "", after = input[at + run.length] || "";
        const whole = !/[\p{L}\p{M}]/u.test(before) && !/\p{L}/u.test(after);
        return whole && surelyLatin(run) ? run : MARK_OPEN + run + MARK_CLOSE;
      });
    }
    return src.replace(/[\u0400\u0450]/g, ch => ch.normalize("NFD")).replace(WORD_RE, w => {
      const { letters, marks } = splitMarks(w);
      const bare = letters.join(""), lw = bare.toLowerCase();
      // и двете правила за граница зависят от представката в началото на думата; съвпада най-много едно
      const boundary = from => {
        const b = bare.slice(from), l = lw.slice(from);
        let m = djRe && djRe.test(l) ? null : b.match(BOUNDARY_RE);
        if (!m && !(jaRe && jaRe.test(l))) m = b.match(JA_BOUNDARY_RE);
        return m ? from + m[1].length : 0;
      };
      let cut = boundary(0); // разрез след представката
      // втора съставка на сложна дума (D-062): търси се най-левият шев, след който правилото се задейства
      for (let i = 3; !cut && i <= lw.length - 3; i++) if (isCompoundFirst(lw.slice(0, i))) cut = boundary(i);
      return (cut ? lettersToLatin(letters, marks, 0, cut, w, warn) : "") + lettersToLatin(letters, marks, cut, letters.length, w, warn);
    }).normalize("NFC");
  }

  // Предварително съставена латинска буква извън азбуката (á, ó …) се разлага на буква + знак, за да се
  // възстанови кирилската буква със знака за ударение. Буква от азбуката със знак (ǘ = ü + U+0301) остава цяла.
  const decomposeForeign = ch => {
    if (LAT2CYR[ch.toLowerCase()]) return ch;
    const d = [...ch.normalize("NFD")];
    if (d.length > 2) {
      const head = (d[0] + d[1]).normalize("NFC");
      if (LAT2CYR[head.toLowerCase()]) return head + d.slice(2).join("");
    }
    return d.join("");
  };

  function toCyrillic(text, opts) {
    opts = opts || {};
    const stems = ST_STEMS.concat(lowerAll(opts.stStems || []));
    const jaStems = JA_STEMS.concat(lowerAll(opts.jaStems || []));
    const keepLatin = opts.keepLatin !== false, extended = opts.keepLatin === "extended";
    const latinWords = lowerAll(opts.latinWords || []);
    const staysLatin = bare => (keepLatin && surelyLatin(bare)) || (extended && likelyLatin(bare)) ||
      (latinWords.length > 0 && isLatinOnly(bare) && latinWords.includes(bare.toLowerCase()));
    const convert = part => part.replace(/[\u00C0-\u024F\u1E00-\u1EFF]/g, decomposeForeign).replace(WORD_RE, w => {
      const { letters, marks } = splitMarks(w);
      const bare = letters.join(""), lw = bare.toLowerCase();
      if (!marks.some(Boolean) && staysLatin(bare)) return w;   // D-064
      return lettersToCyrillic(letters, marks, stems.some(st => lw.startsWith(st)), jaStems.some(st => lw.startsWith(st)));
    });
    // оградените с ⟦ ⟧ части са латиница от кирилския оригинал: пазят се, маркерите се махат
    const src = String(text).normalize("NFC");
    let out = "", last = 0;
    for (const m of src.matchAll(MARKED_RE)) {
      out += convert(src.slice(last, m.index)) + m[1];
      last = m.index + m[0].length;
    }
    return (out + convert(src.slice(last))).normalize("NFC");
  }

  function lettersToCyrillic(L, M, keepSt, keepJa) {
    let out = "";
    for (let i = 0; i < L.length; i++) {
      const ch = L[i], low = ch.toLowerCase(), next = L[i + 1], prev = L[i - 1];
      // "št" -> щ (регистър: при Š става Щ), в корените изключения остава ш+т
      if (low === "š" && next && next.toLowerCase() === "t" && !keepSt) {
        out += (isUpper(ch) ? "Щ" : "щ") + M[i] + M[i + 1]; i++; continue;
      }
      // "ja" -> я, "ju" -> ю (регистър: при J става Я / Ю), в корените изключения остава й+а / й+у
      if (low === "j" && next && !keepJa) {
        const nl = next.toLowerCase();
        if (nl === "a" || nl === "u") {
          const cy = nl === "a" ? "я" : "ю";
          out += (isUpper(ch) ? cy.toUpperCase() : cy) + M[i] + M[i + 1]; i++; continue;
        }
      }
      const cyr = LAT2CYR[low];
      if (!cyr) { out += ch + M[i]; continue; }
      if (!isUpper(ch)) { out += cyr + M[i]; continue; }
      if (cyr.length === 1) { out += cyr.toUpperCase() + M[i]; continue; }
      // Ď / Ö: ако съседните букви са главни, всичко е с главни (ДЖОБ), иначе само първата (Джоб)
      const allCaps = isUpper(next) || (isUpper(prev) && !isLower(next));
      out += (allCaps ? cyr.toUpperCase() : cyr[0].toUpperCase() + cyr.slice(1)) + M[i];
    }
    return out;
  }

  const ALPHABET = Object.freeze("A B V G D Ď E Ž Z I J K L M N O P R S T U F H C Č Š Y Ö Ü Ä".split(" "));
  for (const a of [DJ_STEMS, ST_STEMS, JA_STEMS, JA_BOUNDARY_STEMS]) Object.freeze(a);
  return { toLatin, toCyrillic, ALPHABET, BOUNDARY_RE, JA_BOUNDARY_RE, DJ_STEMS, ST_STEMS, JA_STEMS, JA_BOUNDARY_STEMS,
    LATIN_KEEP, ROMAN_SAFE: Object.freeze(ROMAN_SAFE.slice()), COMPOUND_VOWELS, COMPOUND_FIRSTS: Object.freeze(COMPOUND_FIRSTS.slice()) };
});
