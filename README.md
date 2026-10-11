# Bulgar Latin

Bulgarca için 30 harfli, tek fonem için digraf kullanmayan ve kirilceye geri çevrilebilir bir Latin alfabesi önerisi. Geri çevrilebilirlik, NFC'ye normalleştirilmiş çağdaş Bulgarca metin için geçerlidir. Tek sınırlama iki harfli birimlerdir: `дж` ve `ьо` tek Latin harfe (`ď`, `ö`) indiği için ikinci Kiril harfin bağımsız kasa bilgisi korunmaz; olağan metinde (tamamı küçük, baş harfi büyük ya da tamamı büyük sözcükler) bu yalnız yalın `ДЖ`/`ЬО` biçimlerinde görülür (bkz. [Bilinen sınırlama](#bilinen-sınırlama)). Hunspell `bg_BG` sözlüğünün 78 238 sözcüğü üç kasada testle doğrulanır (`test/dictionary-roundtrip.test.js`). Proje üç parçadan oluşur: iki yönlü dönüştürücü, `ď` harfini ulusal glifle çizen bir font ailesi ve alfabenin bilimsel gerekçesini anlatan tez.

```
A B V G D Ď E Ž Z I J K L M N O P R S T U F H C Č Š Y Ö Ü Ä
```

## Alfabenin özü

- **30 harf, iki işaret.** Hašek ve umlaut dışında diakritik yok; `щ` iki harfle (`št`) yazılır.
- **Hašek ailesi:** `č š ž ď`. Hašek, harfi art-diş eti karşılığına çevirir. `ď` = `дж` /d͡ʒ/, `č` ile sessiz-sesli ayna çifti kurar.
- **Umlaut ailesi:** `ä ö ü`. İki nokta yalnız önceki ünsüzün yumuşaklığını gösterir: `няма` → `näma`, `дюля` → `dülä`, `синьо` → `sinö`.
- **`я` ve `ю` konuma göre yazılır (D-049).** Ünsüzden sonra tek ünlüdür: `ä`, `ü`. Sözcük başında ve ünlüden sonra iki sestir: `ja`, `ju` (`ябълка` → `jabylka`, `София` → `Sofija`, `юли` → `juli`). Kiril'in `ьо`/`йо` ayrımının `а` ve `у` için karşılığıdır. Ters yönde `ja` → `я`, `ju` → `ю`; sözlükte `йа` ve `йу` dizisi yoktur. Yabancı adlardaki `йа`/`йу` (`Кайафа`) bilinen sınırlamadır. Eski yazım (`äbylka`) girdide kabul edilir. Ön ekten sonra kök başında gelen `я`/`ю` da iki sestir ve `ja`/`ju` yazılır (D-050): `обява` → `objava`, `изясня` → `izjasnä`; `надявам` → `nadävam` ise sınır değildir. Kural bir ön ek ve kök listesine dayanır, sözlükteki eşleşmeleri testle sabitlenmiştir.
- **`щ` = `št`.** `щ` ayrı bir fonem değil, `ш`+`т` dizisidir; Romen `șt` modeliyle iki harf yazılır ve alfabeye harf eklemez (30 harf). Ters yönde `št` daima `щ`; tek Bulgarca istisna `ш` ile biten dişil ad + `-та` (`пустошта`). Yabancı adlardaki `шт` (`Кшиштоф`) bilinen sınırlamadır. Eski `ş`/`ș` girdide `щ` olarak kabul edilir.
- **`y` = `ъ` /ɤ/.** Temel Latin harfi, Leh ve Belarus Latin normlarına dayanır.
- **Ön ek sınırı:** `над-/под-/пред-` + `ж` iki ayrı sestir, `d+ž` yazılır. Örnek: `надживея` → `nadživeja`, ama `джудже` → `ďuďe`.

## Klasörler

| Yol | İçerik |
|---|---|
| `src/translit.js` | İki yönlü dönüştürücü. Node ve tarayıcıda çalışır. |
| `src/cli.js` | Komut satırı aracı |
| `test/` | Gidiş-dönüş testleri |
| `gen_thesis.js` | Tezi Kiril ve Latin olarak `docs/` klasörüne üretir |
| `build_fonts.py` | DejaVu kaynaklarından 12 stilli font ailesini `fonts/` klasörüne üretir |
| `render_compare.py` | Tüm stilleri `compare.png` görselinde karşılaştırır |
| `specimen.html` | Font numunesi, canlı dönüştürücü, harf tablosu ve yazım kılavuzu |
| `keyboard/` | Klavye düzenleri: Windows (`.klc`, MSKLC paketi), Linux (XKB), macOS (`.keylayout`), Android (HeliBoard, FUTO, FlorisBoard, AnySoftKeyboard); üretici `gen_layouts.py`; platform rehberi `keyboard/README.md` |
| `docs/` | Üretilmiş tez belgeleri |
| `release/` | Tek kurulum dosyası: fontlar + Windows klavyesi (`BulgarLatin-Setup-0.3.exe`, Inno Setup; kaynak `keyboard/installer/`) |
| `data/bg_BG/` | Hunspell `bg_BG` sözlüğü (GPL v2); gidiş-dönüş testi ve korpus sayımları için |
| `data/bg_Latn/` | Aynı sözlüğün Bulgar Latin yazımı (GPL v2): sözcük listesi (78 238 sözcük; `npm run build:wordlist`) ve Hunspell yazım denetimi sözlüğü `hunspell/bg_Latn.dic` + `.aff` (867 136 çekimli biçim; `npm run build:spell`). Bkz. `data/bg_Latn/SOURCE.md` |
| `research/` | Karar destek betikleri, raporlar ve görsel kanıtlar |

## Kullanım

Bağımlılıkları kurmak için:

```bash
npm install
```

Testleri çalıştırmak için:

```bash
npm test
```

Metin dönüştürmek için. Varsayılan yön Kiril'den Latin'e, `--cyr` ters yöndür:

```bash
node src/cli.js "Джуджето надживя джоба си."
```

```bash
echo "Ďuďeto nadživä ďoba si." | node src/cli.js --cyr
```

### Bilinen sınırlama

`дж` ve `ьо` iki Kiril harfinden tek Latin harfe (`ď`, `ö`) indiği için
ikinci Kiril harfinin bağımsız kasa bilgisi taşınamaz. Ters yönde ikinci harfin
kasası komşulardan türetilir: tamamı büyük bağlamda büyük (`ДЖОБ` → `ĎOB` →
`ДЖОБ`), aksi hâlde küçük (`Джоб` → `Ďob` → `Джоб`). Bu kural olağan metinde
yalnız tek başına yazılan `ДЖ` ve `ЬО` biçimlerinde bozulur: `ДЖ` → `Ď` → `Дж`,
`ЬО` → `Ö` → `Ьо`. Karışık kasa da korunmaz: `дЖ` → `ď` →
`дж`, `ьО` → `ö` → `ьо`, `аДЖа` → `aĎa` → `аДжа`. Sözlük testi (78 238 sözcük,
üç kasa) bu sınırın olağan metinde ortaya çıkmadığını gösterir.

Çağdaş Bulgarca alfabesi dışındaki Kiril harfler (`ы`, `э`, `ѣ`, `ѫ`, `ґ`, `є`
vb.) dönüştürülmez, olduğu gibi geçer; `ьо` dışındaki `ь` de korunur ve
dönüştürücü uyarı verir. Geri çevrilebilirlik iddiası bu yüzden NFC'ye
normalleştirilmiş çağdaş Bulgarca metinle sınırlıdır.

Tezi yeniden üretmek için:

```bash
npm run build:docs
```

Fontları yeniden üretmek için Python ve `requirements.txt` içindeki paketler
(`fonttools`, `pillow`, `brotli`) gerekir:

```bash
pip install -r requirements.txt
```

Komut 12 TTF'nin yanında web için 12 WOFF2 dosyası da üretir:

```bash
npm run build:fonts
```

Numune sayfası göreli yollarla font yüklediği için bir yerel sunucu üzerinden açılmalıdır:

```bash
python -m http.server 8765
```

Ardından tarayıcıda `http://localhost:8765/specimen.html` adresini açın.

## Tek kurulum dosyası (Windows)

`release/BulgarLatin-Setup-0.3.exe` yazım denetimi sözlüğünü de `C:\ProgramData\BulgarLatin\hunspell\` altına kopyalar (ayar değiştirmez; kullanım için oradaki `OKU.txt`). Ayrıca 12 fontu sistem geneli kurar ve ardından klavye düzeninin
MSI'sini sessizce yükler; Programlar ve Özellikler'de tek girdi olur. Kaynak betik
`keyboard/installer/BulgarLatin.iss`, Inno Setup 6 ile derlenir. Paket imzasızdır (SmartScreen
uyarısı çıkabilir); özet `release/SHA256SUMS.txt`. Kurulumdan sonra oturumu kapatıp açın.

## Windows klavye düzeni

Ana düzen `keyboard/bulgar-latin-bgph.klc`, Windows **Bulgarian (Phonetic
Traditional)** yerleşimini izler: her Bulgar Latin harfi, karşılık geldiği
Kiril harfin alışılmış fiziksel tuşundadır. Örneğin `Q` konumu `я → ä`, `Y`
konumu `ъ → y`, `V` konumu `ж → ž` ve `[` konumu `ш → š` üretir.

| Özel harf | Tuş | Gerekçe |
|---|---|---|
| `ä`, `v`, `ž`, `ö` | `Q`, `W`, `V`, `X` | Sırasıyla fonetik `я`, `в`, `ж`, `ь` |
| `š`, `ü` | `[`, `]` | Fonetik `ш` yerinde; `ю` bir tuş sola alındı, böylece `p š ü` bitişik (D-046) |
| `št` | `[` sonra `T` | `щ` alfabede ayrı harf değildir; iki tuşla yazılır (D-042, D-043) |
| `ď` | `;` | `дж`; D tuşuna yakın doğrudan konum |
| `č` | `'` | Fonetik `ч` için doğrudan konum |
| `ì` | `AltGr+I` | Alfabe dışı `ѝ`; `и/ѝ` aynı tuş ailesinde |
| Noktalı virgül, iki nokta, soru işareti | Shift+`,`, Shift+`.`, Shift+`/` | `;` `:` `?`; virgül, nokta ve `/` kendi tuşlarında |
| Kesme ve tırnak | harflerin hemen sağındaki tuş (ABD tipinde `\`, Avrupa tipinde `č`'nin yanı) | `'`, Shift ile `"`; AltGr ile ters kesme ve `~` (D-048) |
| Parantezler | 1'in solundaki tuş | `[`, Shift ile `]`, AltGr ile `{`, AltGr+Shift ile `}` (D-047, D-048) |
| Küçüktür, büyüktür | Avrupa tipinde Z'nin solundaki tuş; her klavyede AltGr+`,` ve AltGr+`.` | `<` `>`; ek tuşun AltGr'si ters eğik çizgi ve dikey çizgi (D-048) |
| Simgeler (AltGr) | `AltGr+3/6/7`, `AltGr+-/=` | `# ^ &`, ters eğik çizgi ve dikey çizgi |
| Bulgar tırnakları ve tire | `AltGr+Shift+,` `AltGr+Shift+.` `AltGr+Shift+-` | `„` `“` `–` (D-047) |
Alfabede bulunmayan `q`, `w` ve `x` üretilmez; bu fiziksel konumlar sırasıyla
`ä`, `v` ve `ö` için kullanılır.

Derlemek ve kurmak için:

1. Microsoft Keyboard Layout Creator 1.4'ü kurun.
2. **File → Load Source File** ile `keyboard/bulgar-latin-bgph.klc` dosyasını açın.
3. **Project → Validate Layout** ile düzeni doğrulayın.
4. **Project → Build DLL and Setup Package** ile kurulum paketini üretin.
5. Üretilen klasörde işletim sisteminize uygun `setup.exe` ya da `.msi`
   paketini çalıştırın; ardından Windows dil/klavye ayarlarından
   **Bulgar Latin - BG Phonetic** düzenini seçin.

Derlenmiş kurulum paketi `keyboard/dist/bulgar-latin-bgph/` altındadır
(`setup.exe`, `BLBGPH_amd64.msi`, `BLBGPH_i386.msi`, `SHA256SUMS.txt`; MSKLC 1.4 ile
2026-10-10'da üretildi). Yukarıdaki adımlar paketi yeniden üretmek isteyenler içindir.

`.klc` kaynakları MSKLC grafik arayüzüyle uyum için UTF-16 LE BOM ve CRLF
biçimindedir. Git bu dosyaları metin dönüşümü uygulamadan saklar.

## Android (HeliBoard)

`keyboard/android/heliboard/bulgar-latin-bgph.txt`, HeliBoard için üç satırlı
Bulgar Latin ana düzenidir. Android düzeni Gboard Bulgarca fonetik alışkanlığını
izler; bu yüzden `š`, `ü` ve `č` gibi bazı harflerin yeri Windows
düzeninden bilinçli olarak farklıdır. `ì`, `i` tuşuna uzun basılarak seçilir;
rakam sırası dosyaya gömülü değildir ve HeliBoard ayarından açılır.

Kurmak için (HeliBoard 4.1 kararlı sürümünün güncel düzen biçimiyle doğrulandı):

1. `bulgar-latin-bgph.txt` dosyasını telefona kopyalayın.
2. HeliBoard'da **Ayarlar → Diller ve düzenler** bölümüne gidin; sistem dillerini
   kullanma seçeneği açıksa kapatın.
3. Kullanacağınız dile dokunun, **Düzen** yanındaki `+` düğmesini seçin ve
   **Özel düzen ekle / dosyadan yükle** yoluyla dosyayı içe aktarın.
4. **Bulgar Latin BG Phonetic** adını verip düzeni seçin. İsterseniz rakam
   sırasını HeliBoard tercihlerinden ayrıca etkinleştirin.

Dosya HeliBoard'un basit metin biçimini kullanır: her satır bir tuş, boş satır
bir sonraki klavye satırıdır. Shift büyük biçimleri otomatik üretir; `i ì`
satırındaki ikinci değer uzun basma seçeneğidir. Android emülatörü veya fiziksel
HeliBoard kurulumu bu depoda bulunmadığından cihaz üzerinde görsel doğrulama
yapılmamıştır.

## Destek matrisi

| Bileşen | Durum | Doğrulama |
|---|---|---|
| Dönüştürücü | Node 18+ (yerleşik test koşucusu), tarayıcı (UMD), CLI | 31 test; 78 238 sözcük üç kasada gidiş-dönüş |
| Fontlar | 12 stil, TTF ve WOFF2; DOCX'e gömülü alt küme | ad ve glif denetimi, `compare.png`, numune sayfası |
| Windows klavyesi | `.klc` kaynağı, MSKLC paketi (`keyboard/dist/`) ve tek kurulum dosyası (`release/`) | MSKLC 1.4 ile derlendi; geliştirici makinesinde kuruldu ve doğrulandı (2026-10-10) |
| Android klavyesi | HeliBoard, FUTO, FlorisBoard (.flex), AnySoftKeyboard (düzen XML; APK derlenmedi) | biçimler upstream belgelerle doğrulandı; cihazda denenmedi. Gboard, SwiftKey, Typewise özel düzen almaz |
| Linux klavyesi | XKB symbols (`keyboard/linux/xkb/bglatin`) | üretildi; bir Linux makinede denenmedi |
| macOS klavyesi | `.keylayout` (Ukelele biçimi) | üretildi; bir Mac'te denenmedi |
| iOS klavyesi | yok | sistem özel düzen almıyor; yalnız App Store klavye uygulamasıyla mümkün |
| Yazım denetimi sözlüğü, sıralama (collation), hece bölme | yok | — |

## Yapay zekâ ajanlarıyla çalışma

Bu depoda Claude Code ve Codex birlikte çalışır. Ortak kurallar `AGENTS.md` dosyasında. Görevler, kararlar ve devir notları `coord/` klasöründe. Kurulum ve kullanım rehberi `coord/KURULUM.md` dosyasında.

## Tez üzerinde çalışırken

Tez belgeleri `gen_thesis.js` içindeki Bulgarca kaynak metinden üretilir. Word üzerinde yapılan düzenlemeler bir sonraki üretimde kaybolur, bu yüzden kalıcı değişiklikler betiğe işlenmelidir. Kaynakta `⟦...⟧` arasındaki metin Latin sürümde de Kiril kalır. Bu işaret harf ve kelime örnekleri için kullanılır.

## Lisans

Kod (dönüştürücü, betikler, numune sayfası) MIT lisansıyla dağıtılır; metin `LICENSE` dosyasındadır. Tez metni (`gen_thesis.js` içindeki Bulgarca içerik ve `docs/` altındaki belgeler) Creative Commons Attribution 4.0 (CC BY 4.0) lisansındadır. Fontlar DejaVu fontlarından türetilmiştir ve Bitstream Vera / DejaVu lisansına tabidir; metin `fonts/LICENSE-DejaVu.txt` dosyasındadır. Bu lisans, değiştirilmiş fontların "Bitstream" ya da "Vera" içermeyen bir adla dağıtılmasını şart koşar. Aile adının "Bulgar Latin" olması bu yüzdendir.
