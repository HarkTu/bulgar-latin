# Bulgar Latin

Bulgarca için 31 harfli, digrafsız ve kirilceye tam geri çevrilebilir bir Latin alfabesi önerisi. Proje üç parçadan oluşur: iki yönlü dönüştürücü, `ď` harfini ulusal glifle çizen bir font ailesi ve alfabenin bilimsel gerekçesini anlatan tez.

```
A B V G D Ď E Ž Z I J K L M N O P R S T U F H C Č Š Ş Y Ö Ü Ä
```

## Alfabenin özü

- **Hašek ailesi:** `č š ž ď`. Hašek, harfi art-diş eti karşılığına çevirir. `ď` = `дж` /d͡ʒ/, `č` ile sessiz-sesli ayna çifti kurar.
- **Umlaut ailesi:** `ä ö ü`. İki nokta yumuşaklığı ya da y-kaymasını gösterir. `ä` = `я`, `ü` = `ю`, `ö` = `ьо`.
- **`ş` = `щ` /ʃt/.** Norm Türk harfidir (U+015F). Romen `ș` (U+0219) girdide kabul edilir ve `ş`'ye çevrilir.
- **`y` = `ъ` /ɤ/.** Temel Latin harfi, Leh ve Belarus Latin normlarına dayanır.
- **Ön ek sınırı:** `над-/под-/пред-` + `ж` iki ayrı sestir, `d+ž` yazılır. Örnek: `надживея` → `nadživeä`, ama `джудже` → `ďuďe`.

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
| `keyboard/` | MSKLC ile derlenebilen Windows Türkçe Q klavye düzeni |
| `docs/` | Üretilmiş tez belgeleri |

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

`дж` ve `ьо` iki Kiril harfinden tek Latin harfe (`ď`, `ö`) indiği için, tek
başına tamamı büyük yazılan `ДЖ` ve `ЬО` biçimlerinde ikinci Kiril harfinin
büyük olduğu bilgisi korunamaz: `ДЖ` → `Ď` → `Дж`, `ЬО` → `Ö` → `Ьо`.
Sözcük içindeki tamamı büyük biçimler komşu harflerden anlaşılır; örneğin
`ДЖОБ` → `ĎOB` → `ДЖОБ` korunur.

Tezi yeniden üretmek için:

```bash
npm run build:docs
```

Fontları yeniden üretmek için Python ve `fonttools`, `pillow`, `brotli`
paketleri gerekir. Komut 12 TTF'nin yanında web için 12 WOFF2 dosyası da üretir:

```bash
npm run build:fonts
```

Numune sayfası göreli yollarla font yüklediği için bir yerel sunucu üzerinden açılmalıdır:

```bash
python -m http.server 8765
```

Ardından tarayıcıda `http://localhost:8765/specimen.html` adresini açın.

## Windows klavye düzeni

`keyboard/bulgar-latin-trq.klc`, Windows'un Türkçe Q düzenini korur ve Bulgar
Latin alfabesinin ek harflerini `AltGr` katmanına yerleştirir. Türkçe Q'da
zaten doğrudan bulunan `ş`, `ö` ve `ü` harfleri kendi tuşlarındadır.

| Tuş | Küçük harf | Büyük harf |
|---|---|---|
| `AltGr+A` | `ä` | `AltGr+Shift+A` → `Ä` |
| `AltGr+C` | `č` | `AltGr+Shift+C` → `Č` |
| `AltGr+D` | `ď` | `AltGr+Shift+D` → `Ď` |
| `AltGr+I` (noktalı `i` tuşu) | `ì` | `AltGr+Shift+I` → `Ì` |
| `AltGr+S` | `š` | `AltGr+Shift+S` → `Š` |
| `AltGr+Z` | `ž` | `AltGr+Shift+Z` → `Ž` |
| Türkçe Q `Ş`, `Ö`, `Ü` tuşları | `ş`, `ö`, `ü` | `Ş`, `Ö`, `Ü` |

Derlemek ve kurmak için:

1. Microsoft Keyboard Layout Creator 1.4'ü kurun.
2. **File → Load Source File** ile `keyboard/bulgar-latin-trq.klc` dosyasını açın.
3. **Project → Validate Layout** ile düzeni doğrulayın.
4. **Project → Build DLL and Setup Package** ile kurulum paketini üretin.
5. Üretilen klasörde işletim sisteminize uygun `setup.exe` ya da `.msi`
   paketini çalıştırın; ardından Windows dil/klavye ayarlarından
   **Bulgar Latin - Türkçe Q** düzenini seçin.

Bu depoda yalnız kaynak `.klc` tutulur; derlenmiş Windows DLL/MSI dosyaları
kullanıcının kendi MSKLC kurulumunda üretilir.

## Yapay zekâ ajanlarıyla çalışma

Bu depoda Claude Code ve Codex birlikte çalışır. Ortak kurallar `AGENTS.md` dosyasında. Görevler, kararlar ve devir notları `coord/` klasöründe. Kurulum ve kullanım rehberi `coord/KURULUM.md` dosyasında.

## Tez üzerinde çalışırken

Tez belgeleri `gen_thesis.js` içindeki Bulgarca kaynak metinden üretilir. Word üzerinde yapılan düzenlemeler bir sonraki üretimde kaybolur, bu yüzden kalıcı değişiklikler betiğe işlenmelidir. Kaynakta `⟦...⟧` arasındaki metin Latin sürümde de Kiril kalır. Bu işaret harf ve kelime örnekleri için kullanılır.

## Lisans

Kod (dönüştürücü, betikler, numune sayfası) MIT lisansıyla dağıtılır; metin `LICENSE` dosyasındadır. Tez metni (`gen_thesis.js` içindeki Bulgarca içerik ve `docs/` altındaki belgeler) Creative Commons Attribution 4.0 (CC BY 4.0) lisansındadır. Fontlar DejaVu fontlarından türetilmiştir ve Bitstream Vera / DejaVu lisansına tabidir; metin `fonts/LICENSE-DejaVu.txt` dosyasındadır. Bu lisans, değiştirilmiş fontların "Bitstream" ya da "Vera" içermeyen bir adla dağıtılmasını şart koşar. Aile adının "Bulgar Latin" olması bu yüzdendir.
