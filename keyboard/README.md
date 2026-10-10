# Bulgar Latin klavye düzenleri: bütün platformlar

Tek kaynak: `gen_layouts.py` (Windows `.klc` dışındaki her şeyi üretir). Yerleşim kararları: D-025
(Bulgarca fonetik taban), D-027 (bütün harfler doğrudan tuşta), D-028 (Android: Gboard Bulgarca fonetik
sırası, `ď` 3. sıranın 9. tuşu, `ì` yalnız `i` uzun basma), D-031 (simgeler AltGr), D-042 ve D-043 (щ ayrı harf değil, `št` iki tuşla yazılır; alfabe 30 harf), D-046 (ü, š ile bitişik), D-047 ve D-048 (sık işaretler tek tuş ya da Shift ile; parantezler sol üstte).

| Platform | Dosya | Durum |
|---|---|---|
| Windows | `bulgar-latin-bgph.klc`, `dist/` (MSKLC paketi), `../release/BulgarLatin-Setup-0.2.exe` | derlendi, kuruldu, doğrulandı |
| Linux (X11/Wayland, XKB) | `linux/xkb/bglatin` | üretildi; bir Linux makinede denenmedi |
| macOS | `macos/Bulgar Latin - BG Phonetic.keylayout` | üretildi; bir Mac'te denenmedi |
| Android: HeliBoard | `android/heliboard/bulgar-latin-bgph.txt` | biçim upstream belgeyle doğrulandı; cihazda denenmedi |
| Android: FUTO Keyboard | `android/futo/bulgar-latin-bgph.yaml` | biçim LayoutSpec.md ile doğrulandı; cihazda denenmedi |
| Android: FlorisBoard | `android/florisboard/bulgar-latin-bgph.flex` | yapı yerleşik uzantı klasörüyle aynı; `popup` alanı ve içe aktarma cihazda denenmedi |
| Android: AnySoftKeyboard | `android/anysoftkeyboard/bulgar_latin_bgph.xml` | düzen XML'i hazır; dil paketi APK'sı derlenmedi (aşağıya bakın) |
| Android: Gboard, SwiftKey, Typewise | — | **mümkün değil:** bu uygulamalar kullanıcı tanımlı düzen dosyası kabul etmiyor |
| iOS / iPadOS | — | **mümkün değil:** sistem özel düzen almıyor; yalnız App Store'dan tam klavye uygulaması yoluyla olur |

Dokunmatik dizilim (Android, üç sıra; щ tuşu yoktur, `št` iki tuşla yazılır):

```
ä v e r t y u i o p č
a s d f g h j k l š
z ö c ž b n m ü ď
```

Fiziksel klavye (Windows, Linux, macOS): Bulgarian Phonetic Traditional tabanı; `q`→ä, `w`→v, `x`→ö, `v`→ž, `[`→š, `]`→ü, `;`→ď, `'`→č. Sık kullanılan işaretler tek tuş ya da Shift ile yazılır (D-048): `,` `.` yerinde, `;` `:` Shift ile aynı tuşlarda, `?` Shift+`/`; `'` `"` harflerin hemen sağındaki tuşta (ABD tipi klavyede `\` tuşu, Avrupa tipinde `č`'nin yanı). `<` `>` Avrupa tipi klavyede Z'nin solundaki ek tuşta doğrudan, her klavyede ayrıca AltGr+`,` ve AltGr+`.` ile; ek tuşun AltGr'si ters eğik çizgi ve dikey çizgi. Parantezler 1'in solundaki tuşta: `[`, Shift `]`, AltGr `{`, AltGr+Shift `}`. Ters kesme ve `~` kesme tuşunun AltGr'sinde; `#` `^` `&` AltGr+3/6/7; ters eğik çizgi AltGr+`-`, dikey çizgi AltGr+`=`; Bulgar tırnakları `„` `“` AltGr+Shift+`,` ve `.`, kısa tire `–` AltGr+Shift+`-`; `ì` AltGr+i. macOS'ta AltGr yerine Option. `щ` ayrı harf değildir, `št` iki tuşla yazılır.

Düzen değişince `python -I research/kbd_compare.py` çalıştırılır: betik düzeni Windows "Bulgarian (Phonetic Traditional)" dökümüyle karşılaştırır ve tezin §14 bölümünün okuduğu `research/kbd_compare.json` dosyasını yeniler; ardından `npm run build:docs`.

## Linux (XKB)

1. `linux/xkb/bglatin` dosyasını `/usr/share/X11/xkb/symbols/bglatin` olarak kopyalayın (root).
2. Hemen denemek için: `setxkbmap bglatin` (X11). Kalıcı ve Wayland/GNOME için
   `/usr/share/X11/xkb/rules/evdev.xml` içindeki `<layoutList>` altına ekleyin:
   ```xml
   <layout><configItem><name>bglatin</name><shortDescription>bg</shortDescription>
   <description>Bulgarian (Bulgar Latin, phonetic)</description>
   <languageList><iso639Id>bul</iso639Id></languageList></configItem></layout>
   ```
   Sonra Ayarlar → Klavye → Giriş kaynakları'ndan "Bulgarian (Bulgar Latin, phonetic)" ekleyin.
3. AltGr sağ Alt'tır (`level3(ralt_switch)`). Sistem güncellemesi `evdev.xml`'i geri alabilir;
   `/etc/xkb` ya da `~/.config/xkb` (libxkbcommon 1.0+) altına koymak daha kalıcıdır.

## macOS

1. `macos/Bulgar Latin - BG Phonetic.keylayout` dosyasını `~/Library/Keyboard Layouts/` (yalnız
   kullanıcı) ya da `/Library/Keyboard Layouts/` (tüm kullanıcılar) altına kopyalayın.
2. Oturumu kapatıp açın.
3. Sistem Ayarları → Klavye → Giriş Kaynakları → `+` → listede "Diğer" altında
   "Bulgar Latin - BG Phonetic".
4. Dosya Ukelele biçimidir; Ukelele ile açılıp düzenlenebilir. Option tuşu Windows'taki AltGr'ın
   karşılığıdır. ISO (Avrupa) Mac klavyelerinde Z'nin solundaki tuş `< >` verir.

## Android: HeliBoard

Bkz. ana README "Android (HeliBoard)" bölümü: dosyayı telefona kopyala, Ayarlar → Diller ve
düzenler → dil → Düzen `+` → özel düzen ekle.

## Android: FUTO Keyboard

FUTO özel düzeni dosyadan içe aktarmaz; metin uygulama içi editöre yapıştırılır:

1. FUTO Keyboard → Help & Feedback → sürüm koduna 8 kez dokunun (Developer Settings açılır).
2. Developer Settings → Custom layouts → Create new layout.
3. `android/futo/bulgar-latin-bgph.yaml` içeriğini yapıştırın, alttaki önizlemede deneyin, Save.
4. Bir metin alanında boşluk tuşuna uzun basıp dil listesinden "Bulgar Latin" seçin.

Kaynak: docs.keyboard.futo.tech/settings/customlayouts ve futo-keyboard-layouts/LayoutSpec.md
(erişim 2026-10-10).

## Android: FlorisBoard

`android/florisboard/bulgar-latin-bgph.flex`, FlorisBoard uzantı paketidir (zip: `extension.json`
+ `layouts/characters/bulgar_latin_bgph.json`; yapı FlorisBoard'un yerleşik
`org.florisboard.layouts` uzantısıyla aynıdır). Kurulum: dosyayı telefona kopyalayın; FlorisBoard
Ayarlar → Uzantılar (Extensions) → içe aktar; sonra Ayarlar → Diller ve düzenler → alt tür ekle →
dil Bulgarca, karakter düzeni "Bulgar Latin (BG Phonetic)". `i` tuşundaki `ì` uzun basması
`popup` alanıyla tanımlıdır; FlorisBoard sürümüne göre desteklenmeyebilir, bu durumda yalnız o
özellik düşer. Açık kaynak JSON ayrıca `android/florisboard/` altında düz hâliyle durur.

## Android: AnySoftKeyboard

AnySoftKeyboard özel düzeni yalnız ayrı bir "dil paketi" uygulaması (APK) olarak alır. Düzen dosyası
hazır: `android/anysoftkeyboard/bulgar_latin_bgph.xml`. APK için AnySoftKeyboard deposundaki
`addons/languages/` şablonu kopyalanır (`english` → `bulgarlatin`), `*_keyboards.xml` içinde yeni
bir GUID ile bu düzen tanımlanır, `./gradlew :languages:bulgarlatin:apk:assembleDebug` ile derlenir
(JDK 17 ve Android SDK gerekir; bu makinede JDK yok, bu yüzden derlenmedi). Kaynak:
github.com/AnySoftKeyboard/LanguagePack README (erişim 2026-10-10).

## Neden Gboard, SwiftKey, Typewise ve iOS yok

Gboard ve SwiftKey yalnız hazır dil düzenleri sunar, kullanıcı tanımlı tuş düzeni dosyası almaz;
Typewise sabit altıgen düzen kullanır. iOS ve iPadOS sistem klavyesine düzen eklemeye izin vermez;
tek yol App Store'da yayımlanan tam bir klavye uzantısı geliştirmektir. Bu nedenle bu platformlar
için paket üretilemez; Android'de bu uygulamaları kullananlar için önerilen yol açık kaynaklı
HeliBoard, FUTO ya da FlorisBoard'a geçmektir.
