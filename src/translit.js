/*
 * Азбука Bulgar Latin: преобразувател кирилица <-> латиница (двупосочен, биективен).
 * UMD за Node (require) и за браузър (window.BulgarLatin).
 *
 * Правила:
 *  - Една кирилска буква -> една латинска буква; "дж" (/d͡ʒ/) -> ď, "ьо" -> ö.
 *  - Граница между представка и корен: над-/под-/пред- + ж (напр. надживея) са два отделни звука
 *    /d/+/ʒ/, затова се пише d+ž, а не ď. В обратната посока "dž" винаги е д+ж.
 *  - "щ" = /ʃt/ е две фонеми и се пише "št" (D-042, по румънския модел "șt"); в обратната посока
 *    "št" винаги е щ, освен изключенията в ST_STEMS (пустош-та). шт в чужди имена (Кшиштоф)
 *    е известно ограничение. Старите ş / ș се приемат на входа като щ, но не се извеждат.
 *  - "я" и "ю" се пишат според позицията (D-049; съответствие за а и у на кирилското разграничение ьо/йо):
 *    след съгласна са една гласна и стават ä / ü (няма -> näma); в началото на думата, след гласна,
 *    след й и след ь са два звука и стават ja / ju (ябълка -> jabylka, София -> Sofija).
 *    В обратната посока "ja" -> я, "ju" -> ю; ä / ü се приемат като я / ю във всяка позиция.
 *    В речника няма последователности йа и йу; й+а в чужди имена (Кайафа) е известно ограничение,
 *    може да се запази с opts.jaStems.
 *  - Граница между представка и корен (D-050): я / ю в началото на корен след представка (об-ява,
 *    из-ясня, раз-юздан) се пишат ja / ju (objava) – правописна уговорка, обвързана с морфемната
 *    граница, не твърдение за изговора. Правилото се опира на списък от представки и корени
 *    (JA_BOUNDARY_RE); думи като "надявам", "изразява" не са граница. Корените в DJ_STEMS и
 *    JA_BOUNDARY_STEMS отменят двете правила за граница (наджасвам = на + джасвам -> naďasvam).
 *  - Знаци за ударение (U+0300, U+0301 и др.) остават на мястото си: "ма́йка" -> "májka" -> "ма́йка".
 *    Изходът на латиница е нормализиран до NFC; при връщане предварително съставените латински
 *    букви извън азбуката (á, é …) се разлагат, за да се възстанови кирилската буква със знака.
 *  - Небългарски кирилски букви (ы, э, ё, і, ї, є, ђ, љ, њ, џ …) и латински букви извън азбуката
 *    (q, w, x …) минават непроменени, без предупреждение; изходът тогава е със смесена писменост.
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
  // от женски род на ш + определителен член -та (пустош-та). шт в чужди имена (Кшиштоф) е известно ограничение.
  const ST_STEMS = ["pustoš"];

  // Кирилски съгласни, след които я / ю стават една гласна (ä / ü). й и ь не са тук:
  // след тях я / ю са два звука (майя -> majja).
  const CONSONANTS = new Set("бвгджзклмнпрстфхцчшщ");
  // Корени с истинско й+а / й+у (латиница, малки букви). В българския речник няма такива; за чужди
  // имена се подават с opts.jaStems.
  const JA_STEMS = [];

  // over-prefix + над/под/пред + ж  => граница
  const BOUNDARY_RE = /^((?:не|пре|по|за|из|раз|без|въз)*(?:над|под|пред))(ж)/i;

  // представка + корен, започващ с я/ю => граница: я/ю е първата буква на корена (ja/ju). Списъкът се
  // проверява спрямо съвпаденията в речника (test/dictionary-roundtrip.test.js).
  const JA_BOUNDARY_RE = /^((?:не|пре|по|за|до|на|при|про)*(?:(?:об|из|пред|от)(?=яв)|(?:об|из|раз|над|пред)(?=ясн)|(?:об|из|раз|под|над|пред|от|без)(?=яд|яж|ям$|ял(?:а|и|о|ата|ия|ият|ите|ото)?$)|(?:об|из|раз|под)(?=язд|яжд)|(?:об|раз|из)(?=юзд)|из(?=ящ)|пред(?=яст)|раз(?=яр)|об(?=ят)))([яю])/i;

  const isUpper = ch => !!ch && ch !== ch.toLowerCase() && ch === ch.toUpperCase();
  const isLower = ch => !!ch && ch !== ch.toUpperCase() && ch === ch.toLowerCase();
  const applyCase = (src, out) => (isUpper(src) ? out.charAt(0).toUpperCase() + out.slice(1) : out);

  // Пренася регистъра на двубуквена кирилска единица върху една латинска буква.
  const caseOf2 = (a, out) => (isUpper(a) ? out.toUpperCase() : out);

  function wordToLatin(w, warn) {
    let out = "";
    for (let i = 0; i < w.length; i++) {
      const a = w[i], b = w[i + 1];
      const al = a.toLowerCase(), bl = b && b.toLowerCase();
      if (al === "д" && bl === "ж") { out += caseOf2(a, "ď"); i++; continue; }
      if (al === "ь" && bl === "о") { out += caseOf2(a, "ö"); i++; continue; }
      if (al === "щ") {
        // Щ -> "ŠT" в контекст изцяло с главни букви (ЩЪРКЕЛ), иначе "Št" (Щъркел)
        if (!isUpper(a)) { out += "št"; continue; }
        const prev = w[i - 1];
        const allCaps = isUpper(b) || (isUpper(prev) && !isLower(b));
        out += allCaps ? "ŠT" : "Št";
        continue;
      }
      if (al === "я" || al === "ю") {
        const prev = w[i - 1];
        const soft = !!prev && CONSONANTS.has(prev.toLowerCase());
        if (soft) { out += applyCase(a, al === "я" ? "ä" : "ü"); continue; }
        // два звука: j + a / j + u. Я -> "JA" в контекст изцяло с главни букви (СОФИЯ), иначе "Ja" (Ябълка)
        const v = al === "я" ? "a" : "u";
        if (!isUpper(a)) { out += "j" + v; continue; }
        const allCaps = isUpper(b) || (isUpper(prev) && !isLower(b));
        out += allCaps ? "J" + v.toUpperCase() : "J" + v;
        continue;
      }
      if (al === "ь") { warn && warn(`ь извън съчетанието ьо: "${w}"`); out += a; continue; }
      const m = CYR2LAT[al];
      out += m ? applyCase(a, m) : a;
    }
    return out;
  }

  // Корени, които по форма отговарят на правилото за граница, но всъщност съдържат /d͡ʒ/ (с представката, малки букви).
  // наджасвам, наджасквам = на + джасвам/джасквам: Речник на българския език (БАН) описва „наджасквам“ като „джаскам много,
  // в голяма степен или напълно, докрай; наджасвам“ (ibl.bas.bg/rbe/lang/bg/наджасквам/, прегледан на 11.10.2026); в речника bg_BG няма жасвам.
  const DJ_STEMS = ["наджас"];
  // Корени, които по форма отговарят на правилото за граница при я/ю, но всъщност не са граница (кирилица, малки букви).
  const JA_BOUNDARY_STEMS = [];

  const lowerAll = arr => arr.map(s => String(s).toLowerCase());
  // Дума = букви със знаците за ударение между тях (знаците не прекъсват думата).
  const WORD_RE = /[\p{L}][\p{L}\p{M}]*/gu;

  function toLatin(text, opts) {
    opts = opts || {};
    const warn = typeof opts.warn === "function" ? opts.warn : null;
    const stems = DJ_STEMS.concat(lowerAll(opts.djStems || []));
    const jaStems = JA_BOUNDARY_STEMS.concat(lowerAll(opts.jaBoundaryStems || []));
    return String(text).normalize("NFC").replace(WORD_RE, w => {
      const lw = w.toLowerCase();
      // и двете правила за граница зависят от представката в началото на думата; съвпада най-много едно
      let m = stems.some(st => lw.startsWith(st)) ? null : w.match(BOUNDARY_RE);
      if (!m && !jaStems.some(st => lw.startsWith(st))) m = w.match(JA_BOUNDARY_RE);
      if (m) {
        const cut = m[1].length; // разрез след представката
        return wordToLatin(w.slice(0, cut), warn) + wordToLatin(w.slice(cut), warn);
      }
      return wordToLatin(w, warn);
    }).normalize("NFC");
  }

  // Предварително съставена латинска буква извън азбуката (á, ó …) се разлага на буква + знак,
  // за да се възстанови кирилската буква със знака за ударение.
  const decomposeForeign = ch => (LAT2CYR[ch.toLowerCase()] ? ch : ch.normalize("NFD"));

  function toCyrillic(text, opts) {
    opts = opts || {};
    const stems = ST_STEMS.concat(lowerAll(opts.stStems || []));
    const jaStems = JA_STEMS.concat(lowerAll(opts.jaStems || []));
    return String(text).normalize("NFC").replace(/[\u00C0-\u024F\u1E00-\u1EFF]/g, decomposeForeign).replace(WORD_RE, w => {
      const lw = w.toLowerCase();
      return wordToCyrillic(w, stems.some(st => lw.startsWith(st)), jaStems.some(st => lw.startsWith(st)));
    });
  }

  function wordToCyrillic(s, keepSt, keepJa) {
    let out = "";
    for (let i = 0; i < s.length; i++) {
      const ch = s[i], low = ch.toLowerCase();
      // "št" -> щ (регистър: при Š става Щ), в корените изключения остава ш+т
      if (low === "š" && s[i + 1] && s[i + 1].toLowerCase() === "t" && !keepSt) {
        out += isUpper(ch) ? "Щ" : "щ"; i++; continue;
      }
      // "ja" -> я, "ju" -> ю (регистър: при J става Я / Ю), в корените изключения остава й+а / й+у
      if (low === "j" && s[i + 1] && !keepJa) {
        const nl = s[i + 1].toLowerCase();
        if (nl === "a" || nl === "u") {
          const cy = nl === "a" ? "я" : "ю";
          out += isUpper(ch) ? cy.toUpperCase() : cy; i++; continue;
        }
      }
      const cyr = LAT2CYR[low];
      if (!cyr) { out += ch; continue; }
      if (!isUpper(ch)) { out += cyr; continue; }
      if (cyr.length === 1) { out += cyr.toUpperCase(); continue; }
      // Ď / Ö: ако съседните букви са главни, всичко е с главни (ДЖОБ), иначе само първата (Джоб)
      const prev = s[i - 1], next = s[i + 1];
      const allCaps = isUpper(next) || (isUpper(prev) && !isLower(next));
      out += allCaps ? cyr.toUpperCase() : cyr[0].toUpperCase() + cyr.slice(1);
    }
    return out;
  }

  const ALPHABET = Object.freeze("A B V G D Ď E Ž Z I J K L M N O P R S T U F H C Č Š Y Ö Ü Ä".split(" "));
  for (const a of [DJ_STEMS, ST_STEMS, JA_STEMS, JA_BOUNDARY_STEMS]) Object.freeze(a);
  return { toLatin, toCyrillic, ALPHABET, BOUNDARY_RE, JA_BOUNDARY_RE, DJ_STEMS, ST_STEMS, JA_STEMS, JA_BOUNDARY_STEMS };
});
