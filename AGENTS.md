# Bulgar Latin: ajan talimatları

Bu dosya bu depoda çalışan her yapay zekâ ajanı içindir: Codex, Claude Code ve diğerleri. Claude Code bu dosyayı `CLAUDE.md` üzerinden içe aktarır.

## Her oturumun başında

1. `coord/PROTOCOL.md` dosyasını oku ve uygula.
2. `coord/DECISIONS.md` dosyasındaki kararlar kesindir. Bir kararı değiştirmek için kullanıcıya sor.
3. `coord/BOARD.md` dosyasına ve `coord/JOURNAL.md` dosyasının son girdilerine bak.

## Proje

Bulgarca için 30 harfli, tek fonem için digraf kullanmayan ve kirilceye geri çevrilebilir bir Latin alfabesi önerisi; `щ` ayrı harf değildir, `št` yazılır (D-042). Geri çevrilebilirlik NFC'ye normalleştirilmiş çağdaş Bulgarca metin için geçerlidir; iki harfli `дж`/`ьо` birimlerinde ikinci harfin bağımsız kasa bilgisi korunmaz (olağan metinde yalnız yalın `ДЖ`/`ЬО` etkilenir).

| Yol | İçerik |
|---|---|
| `src/translit.js` | İki yönlü dönüştürücü. UMD biçiminde, Node ve tarayıcıda çalışır. |
| `src/cli.js` | Komut satırı aracı |
| `test/` | Node yerleşik test koşucusuyla testler |
| `gen_thesis.js` | Bulgarca tezi Kiril ve Latin olarak `docs/` altına üretir |
| `build_fonts.py` | DejaVu kaynaklarından 12 stilli "Bulgar Latin" ailesini `fonts/` altına üretir |
| `render_compare.py` | Stilleri `compare.png` görselinde karşılaştırır |
| `specimen.html` | Numune sayfası ve canlı dönüştürücü |
| `research/` | Karar destek görselleri ve notları |
| `coord/` | Ajanlar arası koordinasyon |

## Komutlar

- Test: `npm test`
- Tezi üret: `npm run build:docs`
- Fontları üret: `npm run build:fonts` (Python, `fonttools`, `pillow` gerekir)
- Numune sayfası: `python -m http.server 8765`, ardından `http://localhost:8765/specimen.html`

## Değişmez kurallar

- Kullanıcıyla Türkçe konuş ve Türkçe karakterleri doğru yaz.
- `docs/*.docx`, `fonts/*.ttf` ve `compare.png` üretilmiş dosyalardır. Elle düzenleme. Kaynağı değiştir, yeniden üret ve kaynakla birlikte commit et.
- Tez metni `gen_thesis.js` içinde Bulgarcadır. `⟦...⟧` arasındaki metin Latin sürümde de Kiril kalır. `{{N}}` gibi yer tutucular üretim anında hesaplanır, onların yerine elle sayı yazma.
- Kullanıcı `docs/` içine elle düzenlenmiş bir docx bırakırsa dosyayı silme. Farkları paragraf düzeyinde çıkar, `gen_thesis.js` dosyasına işle ve neyi değiştirdiğini kullanıcıya bildir.
- Teze giren her yeni olgusal iddiayı bir kaynakla doğrula: tarih, künye, etimoloji, ses değeri. Doğrulayamadığını açıkça yaz. Kaynak uydurma.
- Dönüştürücü kuralını değiştireceksen önce testi yaz ya da güncelle. `npm test` geçmeden commit etme.
- Türetilmiş fontların adları "Bitstream" ya da "Vera" içeremez. Bu, DejaVu lisansının şartıdır ve `build_fonts.py` bunu denetler.
- Commit ederken yalnızca kendi dosyalarını açık yolla ekle: `git add <yol>`. `git add -A`, `git add .` ve `git commit -a` kullanma, çünkü diğer ajanın yarım işi de commit'e girebilir.
- Commit mesajı biçimi: `[codex] T-003: kısa açıklama` ya da `[claude] T-001: kısa açıklama`.
- Kullanıcı onayı olmadan şunları yapma: bağımlılık eklemek, dosya silmek, `coord/DECISIONS.md` içindeki bir kararı değiştirmek, git geçmişini yeniden yazmak, uzak depoya push etmek, dal değiştirmek.
