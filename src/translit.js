/*
 * Bulgar Latin alfabesi: Kiril <-> Latin donusturucu (iki yonlu, biyektif).
 * Node (require) ve tarayici (window.BulgarLatin) icin UMD.
 *
 * Kurallar:
 *  - Bir Kiril harf -> bir Latin harf; "дж" (/d͡ʒ/) -> ď, "ьо" -> ö.
 *  - Onek siniri: над-/под-/пред- + ж (ör. надживея) iki ayri ses /d/+/ʒ/
 *    oldugundan d+ž yazilir, ď yazilmaz. Ters yonde "dž" daima д+ж olur.
 *  - "щ" = /ʃt/ iki fonemdir ve "št" yazilir (D-042, Romen "șt" modeli); ters yonde "št"
 *    daima щ'dir, ST_STEMS istisnalari (пустош-та) haric. Yabanci adlardaki шт (Кшиштоф)
 *    bilinen sinirlamadir. Eski ş / ș girdide щ olarak kabul edilir, ciktida uretilmez.
 *  - "я" ve "ю" konuma gore yazilir (D-049; Kiril ьо/йо ayriminin а ve у icin karsiligi):
 *    unsuzden sonra tek unludur ve ä / ü olur (няма -> näma); sozcuk basinda, unluden,
 *    й ve ь'den sonra iki sestir ve ja / ju olur (ябълка -> jabylka, София -> Sofija).
 *    Ters yonde "ja" -> я, "ju" -> ю; ä / ü her konumda я / ю olarak kabul edilir.
 *    Sozlukte йа ve йу dizisi yoktur; yabanci adlardaki й+а (Кайафа) bilinen sinirlamadir,
 *    opts.jaStems ile korunabilir.
 *  - On ek siniri (D-050): on ekten sonra gelen я / ю (об-ява, из-ясня, раз-юздан) kokun
 *    basindadir, yani iki sestir ve ja / ju yazilir (objava). Kural bir on ek ve kok listesine
 *    dayanir (JA_BOUNDARY_RE); "надявам", "изразява" gibi sozcukler sinir degildir.
 *  - Bilinen kasa siniri: tek basina tamami buyuk iki harfli "ДЖ" ve "ЬО",
 *    tek Latin harfte ikinci harfin buyukluk bilgisini tasiyamaz (Ď -> Дж, Ö -> Ьо).
 *    Ayni sekilde tek basina "JA" / "JU" geri donuste "Ja" / "Ju" olur.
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
  // Eski bicimler (D-042 oncesi): ş / ș girdide hala щ olarak kabul edilir, ciktida uretilmez.
  LAT2CYR["ş"] = "щ";
  LAT2CYR["ș"] = "щ";

  // "št" ters yonde varsayilan olarak щ'dir (sozlukte шт dizisi yok). Gercek ш+т: ш ile biten
  // disil ad + belirli clen -та (пустош-та). Yabanci adlardaki шт (Кшиштоф) bilinen sinirlama.
  const ST_STEMS = ["pustoš"];

  // я / ю'dan once gelince onlari tek unlu (ä / ü) yapan Kiril unsuzleri. й ve ь burada yoktur:
  // onlardan sonra я / ю iki sestir (майя -> majja).
  const CONSONANTS = new Set("бвгджзклмнпрстфхцчшщ");
  // Gercek й+а / й+у iceren kokler (Latin, kucuk harf). Bulgarca sozlukte yoktur; yabanci adlar
  // icin opts.jaStems ile verilir.
  const JA_STEMS = [];

  // over-prefix + над/под/пред + ж  => sinir
  const BOUNDARY_RE = /^((?:не|пре|по|за|из|раз|без|въз)*(?:над|под|пред))(ж)/i;

  // on ek + я/ю ile baslayan kok => sinir: я/ю kokun ilk harfidir (ja/ju). Liste sozlukteki
  // eslesmelerle sinanir (test/dictionary-roundtrip.test.js).
  const JA_BOUNDARY_RE = /^((?:не|пре|по|за|до|на|при|про)*(?:(?:об|из|пред|от)(?=яв)|(?:об|из|раз|над|пред)(?=ясн)|(?:об|из|раз|под|над|пред|от|без)(?=яд|яж|ям$|ял[аио]?$|яли$)|(?:об|из|раз|под)(?=язд|яжд)|(?:об|раз|из)(?=юзд)|из(?=ящ)|пред(?=яст)|раз(?=яр)|об(?=ят)))([яю])/i;

  const isUpper = ch => !!ch && ch !== ch.toLowerCase() && ch === ch.toUpperCase();
  const isLower = ch => !!ch && ch !== ch.toUpperCase() && ch === ch.toLowerCase();
  const applyCase = (src, out) => (isUpper(src) ? out.charAt(0).toUpperCase() + out.slice(1) : out);

  // Iki harfli Kiril birimin buyuk/kucuk durumunu tek Latin harfe tasir.
  const caseOf2 = (a, out) => (isUpper(a) ? out.toUpperCase() : out);

  function wordToLatin(w, warn) {
    let out = "";
    for (let i = 0; i < w.length; i++) {
      const a = w[i], b = w[i + 1];
      const al = a.toLowerCase(), bl = b && b.toLowerCase();
      if (al === "д" && bl === "ж") { out += caseOf2(a, "ď"); i++; continue; }
      if (al === "ь" && bl === "о") { out += caseOf2(a, "ö"); i++; continue; }
      if (al === "щ") {
        // Щ -> "ŠT" tumu buyuk baglamda (ЩЪРКЕЛ), aksi halde "Št" (Щъркел)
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
        // iki ses: j + a / j + u. Я -> "JA" tumu buyuk baglamda (СОФИЯ), aksi halde "Ja" (Ябълка)
        const v = al === "я" ? "a" : "u";
        if (!isUpper(a)) { out += "j" + v; continue; }
        const allCaps = isUpper(b) || (isUpper(prev) && !isLower(b));
        out += allCaps ? "J" + v.toUpperCase() : "J" + v;
        continue;
      }
      if (al === "ь") { warn && warn(`açıkta kalan ь: "${w}"`); out += a; continue; }
      const m = CYR2LAT[al];
      out += m ? applyCase(a, m) : a;
    }
    return out;
  }

  // Bicimce sinir kuralina uyup gercekte /d͡ʒ/ iceren kokler (kucuk harf onekleri).
  // Ör. "наджиг..." gibi sozcukler bulundukca buraya eklenir.
  const DJ_STEMS = [];
  // Bicimce я/ю on ek siniri kuralina uyup gercekte sinir olmayan kokler (Kiril, kucuk harf).
  const JA_BOUNDARY_STEMS = [];

  function toLatin(text, opts = {}) {
    const warn = opts.warn;
    const stems = DJ_STEMS.concat(opts.djStems || []);
    const jaStems = JA_BOUNDARY_STEMS.concat(opts.jaBoundaryStems || []);
    return text.normalize("NFC").replace(/\p{L}+/gu, w => {
      const lw = w.toLowerCase();
      // iki sinir kurali da sozcugun basindaki on eke baglidir; en fazla biri eslesir
      let m = stems.some(st => lw.startsWith(st)) ? null : w.match(BOUNDARY_RE);
      if (!m && !jaStems.some(st => lw.startsWith(st))) m = w.match(JA_BOUNDARY_RE);
      if (m) {
        const cut = m[1].length; // on ekten sonra kes
        return wordToLatin(w.slice(0, cut), warn) + wordToLatin(w.slice(cut), warn);
      }
      return wordToLatin(w, warn);
    });
  }

  function toCyrillic(text, opts = {}) {
    const stems = ST_STEMS.concat(opts.stStems || []);
    const jaStems = JA_STEMS.concat(opts.jaStems || []);
    return text.normalize("NFC").replace(/\p{L}+/gu, w => {
      const lw = w.toLowerCase();
      return wordToCyrillic(w, stems.some(st => lw.startsWith(st)), jaStems.some(st => lw.startsWith(st)));
    });
  }

  function wordToCyrillic(s, keepSt, keepJa) {
    let out = "";
    for (let i = 0; i < s.length; i++) {
      const ch = s[i], low = ch.toLowerCase();
      // "št" -> щ (kasa: Š ise Щ), istisna koklerde ш+т
      if (low === "š" && s[i + 1] && s[i + 1].toLowerCase() === "t" && !keepSt) {
        out += isUpper(ch) ? "Щ" : "щ"; i++; continue;
      }
      // "ja" -> я, "ju" -> ю (kasa: J ise Я / Ю), istisna koklerde й+а / й+у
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
      // Ď / Ö: komsular buyukse tumu buyuk (ДЖОБ), degilse baslik (Джоб)
      const prev = s[i - 1], next = s[i + 1];
      const allCaps = isUpper(next) || (isUpper(prev) && !isLower(next));
      out += allCaps ? cyr.toUpperCase() : cyr[0].toUpperCase() + cyr.slice(1);
    }
    return out;
  }

  const ALPHABET = "A B V G D Ď E Ž Z I J K L M N O P R S T U F H C Č Š Y Ö Ü Ä".split(" ");
  return { toLatin, toCyrillic, ALPHABET, BOUNDARY_RE, JA_BOUNDARY_RE, DJ_STEMS, ST_STEMS, JA_STEMS, JA_BOUNDARY_STEMS };
});
