/*
 * Bulgar Latin alfabesi: Kiril <-> Latin donusturucu (iki yonlu, biyektif).
 * Node (require) ve tarayici (window.BulgarLatin) icin UMD.
 *
 * Kurallar:
 *  - Bir Kiril harf -> bir Latin harf; "дж" (/d͡ʒ/) -> ď, "ьо" -> ö.
 *  - Onek siniri: над-/под-/пред- + ж (ör. надживея) iki ayri ses /d/+/ʒ/
 *    oldugundan d+ž yazilir, ď yazilmaz. Ters yonde "dž" daima д+ж olur.
 *  - Latin "Ş" Turk harfidir (U+015E/U+015F). Romen "Ș" (U+0218/U+0219)
 *    girdide esdeger kabul edilir, ciktida daima U+015E/U+015F uretilir.
 *  - Bilinen kasa siniri: tek basina tamami buyuk iki harfli "ДЖ" ve "ЬО",
 *    tek Latin harfte ikinci harfin buyukluk bilgisini tasiyamaz (Ď -> Дж, Ö -> Ьо).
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
    "ш": "š", "щ": "ş", "ъ": "y", "ю": "ü", "я": "ä", "ѝ": "ì",
  };
  const LAT2CYR = {};
  for (const [c, l] of Object.entries(CYR2LAT)) LAT2CYR[l] = c;
  LAT2CYR["ď"] = "дж";
  LAT2CYR["ö"] = "ьо";
  LAT2CYR["ș"] = "щ"; // Romen virgullu varyant -> ayni harf

  // over-prefix + над/под/пред + ж  => sinir
  const BOUNDARY_RE = /^((?:не|пре|по|за|из|раз|без|въз)*(?:над|под|пред))(ж)/i;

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
      if (al === "ь") { warn && warn(`açıkta kalan ь: "${w}"`); out += a; continue; }
      const m = CYR2LAT[al];
      out += m ? applyCase(a, m) : a;
    }
    return out;
  }

  // Bicimce sinir kuralina uyup gercekte /d͡ʒ/ iceren kokler (kucuk harf onekleri).
  // Ör. "наджиг..." gibi sozcukler bulundukca buraya eklenir.
  const DJ_STEMS = [];

  function toLatin(text, opts = {}) {
    const warn = opts.warn;
    const stems = DJ_STEMS.concat(opts.djStems || []);
    return text.normalize("NFC").replace(/\p{L}+/gu, w => {
      const lw = w.toLowerCase();
      const m = stems.some(st => lw.startsWith(st)) ? null : w.match(BOUNDARY_RE);
      if (m) {
        const cut = m[1].length; // д'den sonra kes
        return wordToLatin(w.slice(0, cut), warn) + wordToLatin(w.slice(cut), warn);
      }
      return wordToLatin(w, warn);
    });
  }

  function toCyrillic(text) {
    const s = text.normalize("NFC");
    let out = "";
    for (let i = 0; i < s.length; i++) {
      const ch = s[i], low = ch.toLowerCase();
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

  const ALPHABET = "A B V G D Ď E Ž Z I J K L M N O P R S T U F H C Č Š Ş Y Ö Ü Ä".split(" ");
  return { toLatin, toCyrillic, ALPHABET, BOUNDARY_RE, DJ_STEMS };
});
