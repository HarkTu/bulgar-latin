# Bulgar Latin sözcük listesi

Üretilmiş dosyalardır; elle düzenlenmez. Kaynak: `data/bg_BG/bg_BG.dic` (bkz. `data/bg_BG/SOURCE.md`).
Üretim: `npm run build:wordlist` (`gen_wordlist.js`), dönüştürücü `src/translit.js`.

| Dosya | İçerik |
|---|---|
| `bg_Latn.tsv` | Latin biçim, sekme, Kiril biçim; kaynak sırasıyla, 78 238 satır |
| `bg_Latn.txt` | yalnız Latin biçimler, satır başına bir sözcük |

Betik her sözcük için gidiş-dönüşü ve iki Kiril sözcüğün aynı Latin biçime düşmediğini denetler;
biri bozulursa dosya üretilmez.

**Bu bir yazım denetimi sözlüğü değildir.** Yalnız sözlük birimleri çevrilmiştir; Hunspell ek
bayrakları ve çekim kuralları (`.aff`) aktarılmamıştır.

Lisans: kaynak sözlükle aynı, GNU GPL v2 (`COPYING`). Dönüştürücü kuralı değişirse liste yeniden
üretilip kaynakla birlikte commit edilir.
