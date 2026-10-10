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

Fontları yeniden üretmek için Python ve `fonttools` ile `pillow` gerekir:

```bash
npm run build:fonts
```

Numune sayfası göreli yollarla font yüklediği için bir yerel sunucu üzerinden açılmalıdır:

```bash
python -m http.server 8765
```

Ardından tarayıcıda `http://localhost:8765/specimen.html` adresini açın.

## Yapay zekâ ajanlarıyla çalışma

Bu depoda Claude Code ve Codex birlikte çalışır. Ortak kurallar `AGENTS.md` dosyasında. Görevler, kararlar ve devir notları `coord/` klasöründe. Kurulum ve kullanım rehberi `coord/KURULUM.md` dosyasında.

## Tez üzerinde çalışırken

Tez belgeleri `gen_thesis.js` içindeki Bulgarca kaynak metinden üretilir. Word üzerinde yapılan düzenlemeler bir sonraki üretimde kaybolur, bu yüzden kalıcı değişiklikler betiğe işlenmelidir. Kaynakta `⟦...⟧` arasındaki metin Latin sürümde de Kiril kalır. Bu işaret harf ve kelime örnekleri için kullanılır.

## Lisans

Kod (dönüştürücü, betikler, numune sayfası) MIT lisansıyla dağıtılır; metin `LICENSE` dosyasındadır. Tez metni (`gen_thesis.js` içindeki Bulgarca içerik ve `docs/` altındaki belgeler) Creative Commons Attribution 4.0 (CC BY 4.0) lisansındadır. Fontlar DejaVu fontlarından türetilmiştir ve Bitstream Vera / DejaVu lisansına tabidir; metin `fonts/LICENSE-DejaVu.txt` dosyasındadır. Bu lisans, değiştirilmiş fontların "Bitstream" ya da "Vera" içermeyen bir adla dağıtılmasını şart koşar. Aile adının "Bulgar Latin" olması bu yüzdendir.
