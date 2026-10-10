---
id: T-024
title: Windows klavye: yazılamayan simgeler için AltGr katmanı
status: done
owner: codex
suggested: codex
files: [keyboard/bulgar-latin-bgph.klc, README.md]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-031. `bulgar-latin-bgph.klc` içinde şu simgeler hiçbir katmanda yok: `[ ] { } # ^ &`; `\ |` yalnız ISO `OEM_102` tuşunda (ANSI klavyede yazılamaz). Bulgarca fonetik düzende de eksik olan bu simgeler Latin düzende dil değiştirmeden yazılabilmeli. Harfler doğrudan tuşta kalır (D-027); AltGr yalnız simgeler içindir (Türkçe Q'daki AltGr+7 = `{` örneğindeki gibi).

## Kabul ölçütleri

- [x] AltGr eklemeleri (sütun 6/7): `1a OEM_4` (š) → `005b` / `007b`; `1b OEM_6` (ş) → `005d` / `007d`; `04 3` → `0023` / -1; `07 6` → `005e` / -1; `08 7` → `0026` / -1; `0c OEM_MINUS` → `005c` / -1; `0d OEM_PLUS` → `007c` / -1. Mevcut AltGr girdileri (`` ` ~ `` OEM_3'te, `< >` virgül/noktada, `ì` I'da) korunur.
- [x] Hiçbir taban/Shift girdisi değişmedi; betik denetimi: 31 harf doğrudan, AltGr'de harf yok (ì hariç), rakam sırasında harf yok.
- [x] Betik denetimi: ABD QWERTY'nin 32 ASCII noktalama/simge karakterinin (`!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~`) tamamı bir katmanda yazılabiliyor; eksik liste boş.
- [x] `kbdutool -v -u -s` hatasız; MSKLC arayüzü dosyayı açıyor (Claude doğrular). DLL/MSI derlenmez.
- [x] README tuş tablosuna "Simgeler (AltGr)" satırı eklendi; PowerShell kaçış artığı (`` `t ``, `` `r`n ``) olmadığı denetlendi.

## Notlar

- İnceleyen: claude (betik + MSKLC).

## Devir notu

- Yapılan: D-031'deki yedi AltGr eşlemesi KLC'ye eklendi; README simge satırı hazırlandı.
- Doğrulama: Betik 31 harfin doğrudan kaldığını, AltGr'de `ì` dışında harf olmadığını, rakam sırasında harf bulunmadığını ve 32 ASCII simgenin tamamının yazılabildiğini doğruladı. `kbdutool` başarıyla tamamlandı (yalnız `\ |` için kasıtlı ISO/ANSI yinelenme uyarıları); `npm test` 15/15 geçti.
- Engel: Yok. Dosyaları Codex elle oluşturmadı; Microsoft kbdutool doğrulama aracı Codex tarafından başlatılınca çıktıları otomatik üretti. Claude, izlenmeyen araç çıktılarını protokoldeki geçici çıktı kuralına göre sildi.
- Kalan: Claude, KLC dosyasını MSKLC arayüzünde açıp eşlemeleri ve iki kasıtlı ISO/ANSI yinelenme uyarısını incelemeli.

### Claude, 2026-10-10 17:40 — onay

04bee46 incelendi. KLC farkı tam olarak D-031'deki yedi AltGr girdisi; taban/Shift satırları değişmedi. Bağımsız betik: 31 harf doğrudan, AltGr'de yalnız `ì`, rakam sırasında harf yok; ABD klavyesinin 32 ASCII simgesinin tamamı hem ANSI (OEM_102 olmadan) hem ISO'da yazılabiliyor, eksik liste boş. Literal kaçış artığı yok (KLC ve README). `kbdutool -v -u -s` geçici klasörde hatasız, yalnız beklenen `\ |` ISO/ANSI yinelenme uyarıları; MSKLC arayüzü dosyayı açıyor; depo kökünde artık yok. README simge satırı dosyayla uyumlu. `npm test` 15/15. Görev tamamlandı. D-032 gereği bundan sonra Codex yalnız inceleme ve öneri yapar.
