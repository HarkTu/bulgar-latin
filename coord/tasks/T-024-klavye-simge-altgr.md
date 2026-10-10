---
id: T-024
title: Windows klavye: yazılamayan simgeler için AltGr katmanı
status: in-progress
owner: codex
suggested: codex
files: [keyboard/bulgar-latin-bgph.klc, README.md]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-031. `bulgar-latin-bgph.klc` içinde şu simgeler hiçbir katmanda yok: `[ ] { } # ^ &`; `\ |` yalnız ISO `OEM_102` tuşunda (ANSI klavyede yazılamaz). Bulgarca fonetik düzende de eksik olan bu simgeler Latin düzende dil değiştirmeden yazılabilmeli. Harfler doğrudan tuşta kalır (D-027); AltGr yalnız simgeler içindir (Türkçe Q'daki AltGr+7 = `{` örneğindeki gibi).

## Kabul ölçütleri

- [ ] AltGr eklemeleri (sütun 6/7): `1a OEM_4` (š) → `005b` / `007b`; `1b OEM_6` (ş) → `005d` / `007d`; `04 3` → `0023` / -1; `07 6` → `005e` / -1; `08 7` → `0026` / -1; `0c OEM_MINUS` → `005c` / -1; `0d OEM_PLUS` → `007c` / -1. Mevcut AltGr girdileri (`` ` ~ `` OEM_3'te, `< >` virgül/noktada, `ì` I'da) korunur.
- [ ] Hiçbir taban/Shift girdisi değişmedi; betik denetimi: 31 harf doğrudan, AltGr'de harf yok (ì hariç), rakam sırasında harf yok.
- [ ] Betik denetimi: ABD QWERTY'nin 32 ASCII noktalama/simge karakterinin (`!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~`) tamamı bir katmanda yazılabiliyor; eksik liste boş.
- [ ] `kbdutool -v -u -s` hatasız; MSKLC arayüzü dosyayı açıyor (Claude doğrular). DLL/MSI derlenmez.
- [ ] README tuş tablosuna "Simgeler (AltGr)" satırı eklendi; PowerShell kaçış artığı (`` `t ``, `` `r`n ``) olmadığı denetlendi.

## Notlar

- İnceleyen: claude (betik + MSKLC).
