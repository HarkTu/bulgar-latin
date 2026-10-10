---
id: T-020
title: Klavyeyi Bulgarca fonetik (Traditional) tabanına taşı; .klc MSKLC biçimi
status: in-progress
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

- [ ] `00040402` tabanı Windows API'sinden çıkarıldı (T-004'teki yöntem); taban/Shift katmanlarının her Kiril harfi `translit.js` eşlemesiyle Latin karşılığına çevrildi. Eşleme tablosu (Kiril → tuş → Latin) görev dosyasında.
- [ ] Kiril karşılığı olmayan Latin harfler (q, w, x) ve digraf harfleri için yerleşim ve gerekçe yazıldı; 31 harfin küçük/büyük biçimleri tek tuş ya da Shift ile yazılabiliyor.
- [ ] `DESCRIPTIONS`/`LANGUAGENAMES` tırnaksız; dosya UTF-16 LE BOM + CRLF; `.gitattributes` `*.klc -text`.
- [ ] `kbdutool -v -u -s` hatasız; MSKLC arayüzü dosyayı açıyor (Claude doğrular). DLL/MSI derlenmez (kullanıcı önce görmek istiyor).
- [ ] README: tuş tablosu ve açıklamalar yeni tabana göre; Türkçe Q dosyası "alternatif" olarak not edilir.

## Notlar

- İnceleyen: claude (MSKLC'de açarak ve translit eşlemesine karşı doğrular).

## Devir notu

Codex görevi üstlendi; Claude'un dört varyantlı tanı deneyi uygulama için temel
alınacak. Kaynak UTF-16 LE BOM + CRLF yapılacak, tırnaklar kaldırılacak ve Git
özniteliğiyle ikili olarak korunacak.
