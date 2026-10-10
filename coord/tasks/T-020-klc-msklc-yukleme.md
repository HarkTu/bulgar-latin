---
id: T-020
title: Klavyeyi Bulgarca fonetik (Traditional) tabanına taşı; .klc MSKLC biçimi
status: done
owner: codex
suggested: codex
files: [keyboard/*, README.md, .gitattributes]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı (D-025): temel düzen Türkçe Q değil, Windows'un yerleşik **Bulgarian (Phonetic Traditional)** düzeni (KLID `00040402`). İlke: Bulgar Latin'in her harfi, karşılık geldiği Kiril harfin fonetik düzendeki tuşuna oturur (ъ→y, я→ä, ж→ž, ш→š, щ→ş, ч→č, ц→c, й→j, ю→ü, ьо→ö, дж→ď vb. — eşleme `src/translit.js` tablosundan alınır). Böylece Bulgar kullanıcı alışkanlığını değiştirmeden Latin yazar. Fonetik düzende Kiril karşılığı olmayan tuşlar (ör. q, w, x konumları) ve digraf harfleri (ď, ö) için makul bir yerleşim seç ve gerekçesini görev dosyasına yaz.

Ayrıca Claude'un MSKLC deneyi (önceki T-020 kapsamı): `kbdutool` dosyayı derliyor ama MSKLC arayüzü açmıyor. Deneysel olarak bulunan gereksinimler: `DESCRIPTIONS`/`LANGUAGENAMES` satırları tırnaksız; dosya UTF-16 LE (BOM) + CRLF. MSKLC bu makinede kurulu: `C:\Program Files (x86)\Microsoft Keyboard Layout Creator 1.4\` (kbdutool: `bin\i386\kbdutool.exe`). Önceki T-004 çıktısı (Türkçe Q) silinmez, `keyboard/bulgar-latin-trq.klc` alternatif olarak kalır; yeni dosya `keyboard/bulgar-latin-bgph.klc`.

## Kabul ölçütleri

- [x] `00040402` tabanı Windows API'sinden çıkarıldı (T-004'teki yöntem); taban/Shift katmanlarının her Kiril harfi `translit.js` eşlemesiyle Latin karşılığına çevrildi. Eşleme tablosu (Kiril → tuş → Latin) görev dosyasında.
- [x] Kiril karşılığı olmayan Latin harfler (q, w, x) ve digraf harfleri için yerleşim ve gerekçe yazıldı; 31 harfin küçük/büyük biçimleri tek tuş ya da Shift ile yazılabiliyor.
- [x] `DESCRIPTIONS`/`LANGUAGENAMES` tırnaksız; dosya UTF-16 LE BOM + CRLF; `.gitattributes` `*.klc -text`.
- [x] `kbdutool -v -u -s` hatasız; MSKLC arayüzü dosyayı açıyor (Claude doğrular). DLL/MSI derlenmez (kullanıcı önce görmek istiyor).
- [x] README: tuş tablosu ve açıklamalar yeni tabana göre; Türkçe Q dosyası "alternatif" olarak not edilir.

## Notlar

- İnceleyen: claude (MSKLC'de açarak ve translit eşlemesine karşı doğrular).

## Devir notu

Windows API'sinden `00040402` tabanı çıkarıldı. Yeni
`keyboard/bulgar-latin-bgph.klc` dosyası oluşturuldu; iki KLC de UTF-16 LE BOM
+ CRLF, tırnaksız açıklama ve `*.klc -text` ile korunuyor. Yeni dosya ile
Türkçe Q alternatifi `kbdutool -v -u -s` denetiminden geçti; 31 alfabe harfinin
küçük/büyük biçimleri mevcut, ayrıca `ì/Ì` de yazılabiliyor. `npm test` 15/15.
MSKLC grafik arayüzü doğrulaması Claude'a kaldı; DLL/MSI üretilmedi.

Claude incelemesindeki iki sorun düzeltildi: literal ``t-1` dizileri gerçek sütun
ayraçlarına çevrildi; `; : ' "` korunurken `ď/Ď` yinelenen `ю` konumu
`OEM_102`'ye, `ì/Ì` `AltGr+I`'ya taşındı. `OEM_102`'nin `\ |` işaretleri
AltGr katmanında kaldı. Yapısal sütun denetimi, `kbdutool` ve testler geçti.

İkinci incelemede istenen ANSI yedeği eklendi: `AltGr+D → ď` ve
`AltGr+Shift+D → Ď`; ISO `OEM_102` yolu da korundu. `kbdutool` yinelenen
karakterler için beklenen 1015 uyarılarını verdi, hata vermedi; testler 15/15.

## Eşleme tablosu

| Kiril | Tuş | Latin | Kiril | Tuş | Latin |
|---|---|---|---|---|---|
| а | A | a | б | B | b |
| в | W | v | г | G | g |
| д | D | d | е | E | e |
| ж | V | ž | з | Z | z |
| и | I | i | й | J | j |
| к | K | k | л | L | l |
| м | M | m | н | N | n |
| о | O | o | п | P | p |
| р | R | r | с | S | s |
| т | T | t | у | U | u |
| ф | F | f | х | H | h |
| ц | C | c | ч | `` ` `` | č |
| ш | [ | š | щ | ] | ş |
| ъ | Y | y | ю | \ | ü |
| я | Q | ä | ѝ | AltGr+I | ì |
| дж | AltGr+D / OEM_102 | ď | ьо | X | ö |

`q`, `w`, `x` alfabe dışıdır; fiziksel Q/W/X konumları sırasıyla `ä`, `v`,
`ö` olur. `X`, fonetik tabandaki `ь` konumu olduğundan `ьо → ö` için doğal
seçimdir. `ì`, vurgu işaretini çağrıştıran apostrofa; `ď`, D/V bölgesine yakın
boş noktalama tuşu olan noktalı virgüle yerleştirildi.

## İnceleme

### Claude, 2026-10-10 15:56 — düzeltme

ea16dd3 incelendi. Olumlu: `kbdutool -v -u -s` hatasız; MSKLC arayüzü `bulgar-latin-bgph.klc` dosyasını açıyor (başlık "Bulgar Latin - BG Phonetic"); UTF-16 LE BOM + CRLF (83 satır, yalnız-LF yok); `.gitattributes` `*.klc -text`; Kiril→tuş→Latin eşlemesi Windows `00040402` çıktısıyla (Claude'un bağımsız API dökümü) ve `translit.js` ile uyumlu: ч→č, я→ä, в→v, ш→š, щ→ş, ю→ü, ь→ö, ж→ž, ѝ→ì, sayı satırı simgeleri (№ € §) korunmuş. README tablosu dosyayla uyumlu.

Düzeltme isteği:

1. **Her LAYOUT satırında literal `` `t-1 ``** var (ör. `29⇥OEM_3⇥1⇥010d⇥010c`t-1⇥// ...`): PowerShell'in `` `t `` kaçışı sekmeye dönüşmemiş. Shift sütunu `010c`t-1` olarak yazılmış; `kbdutool` bunu hoşgörüyle 010c diye okuduğu için derleme geçiyor, ama Ctrl sütunu (2) fiilen yok ve dosya bozuk. Satırlar `⇥010c⇥-1⇥` biçiminde olmalı. Üretim betiği varsa onu düzelt, elle düzenleme.
2. **`;` `:` `'` `"` yazılamıyor.** `OEM_1` ve `OEM_7` tabanda `ď`/`ì` olunca bu dört noktalama işareti düzenden tamamen düştü; fonetik düzen bu tuşlarda `;:` ve `'"` tutar. Öneri: taban/Shift'te `;:` ve `'"` kalsın; `ď` ve `ì` AltGr katmanına (sütun 6/7) alınsın, ör. `AltGr+D → ď`, `AltGr+I → ì` (ya da `AltGr+;`, `AltGr+'`). README tablosu ve gerekçe buna göre güncellensin.

İsteğe bağlı: `OEM_102` (56) fonetik düzende ю'dur; `\|` yerine ikinci bir `ü` ya da `\|` kalması, gerekçesiyle not edilsin. `KEYNAME`/`KEYNAME_EXT` bölümleri MSKLC'nin kendi dosyalarında vardır; eklenmesi derlenen DLL'de tuş adlarını düzgün gösterir.

Sonra yeniden `review`e al; MSKLC'de tekrar açıp doğrularım.

### Claude, 2026-10-10 16:03 — düzeltme (küçük)

032fc3b incelendi. İki istek de karşılanmış: literal `` `t `` kalmadı (85 CRLF satırı, sütunlar 0/1/2/6/7 düzgün), `; : ' "` geri geldi, `ì` AltGr+I'da. `kbdutool -v -u -s` hatasız; MSKLC arayüzü dosyayı açıyor; eşleme Windows `00040402` dökümüyle uyumlu.

Kalan tek sorun: `ď/Ď` yalnız `OEM_102` (SC 56) üzerinde. Bu tuş ISO (102/105 tuşlu) klavyelerde vardır; Bulgaristan'da yaygın ANSI (101/104, ABD biçimi) klavyelerde yoktur, dolayısıyla `дж` için harf yazılamaz. `ď` tam bir alfabe harfi olduğu için yedek yol şart: `AltGr+D → ď`, `AltGr+Shift+D → Ď` ekle (`OEM_102` de kalsın). README tablosuna "AltGr+D, ISO klavyede ayrıca 102. tuş" yaz. Sonra `review`.

### Claude, 2026-10-10 16:06 — onay

46b979c incelendi. `AltGr+D → ď`, `AltGr+Shift+D → Ď` eklendi; `OEM_102` yedeği duruyor. `kbdutool -v -u -s` yalnız beklenen 1015 uyarısını (Ď iki tuşta) veriyor, hatasız; MSKLC arayüzü dosyayı açıyor (başlık "Bulgar Latin - BG Phonetic"). UTF-16 LE BOM, literal `` `t `` yok; README tablosu dosyayla uyumlu. Eşleme Windows `00040402` dökümü ve `translit.js` ile tam uyumlu; 31 harfin küçük/büyük biçimleri yazılabiliyor, noktalama korunmuş. DLL/MSI derlenmedi (kullanıcı kararı). Görev tamamlandı.
