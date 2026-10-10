---
id: T-034
title: Tek kurulum dosyası: fontlar + Windows klavyesi (Inno Setup), release/ 0.1
status: done
owner: claude
suggested: claude
files: [keyboard/installer/BulgarLatin.iss, release/*, README.md]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı istekleri (2026-10-10): "fontları da içinde barındıran tek bir kurulum dosyası", "çıktıyı release klasörüne koy", "versiyon 0.1". Inno Setup 6.7.3 winget ile (SHA-256 doğrulamalı) kuruldu; kullanıcı indirmeyi onayladı.

## Kabul ölçütleri

- [x] `keyboard/installer/BulgarLatin.iss`: 12 TTF `{autofonts}` altına (FontInstall, uninsneveruninstall), MSKLC paketi alt klasörleriyle `{app}\keyboard` altına; [Run] msiexec amd64/i386 (mimariye göre), [UninstallRun] msiexec /x ProductCode; TR/BG/EN dil dosyaları ve bitiş mesajında "oturumu kapatıp açın".
- [x] `release/BulgarLatin-Setup-0.1.exe` (3 786 417 bayt), `release/SHA256SUMS.txt`, `release/README.md`.
- [x] Uçtan uca sınama: /VERYSILENT kurulum exit 0; Programlar listesinde "Bulgar Latin (fontlar ve klavye) 0.1" ve MSI girdisi; C:\Windows\Fonts içinde 12 TTF; klavye kaydı a0000402.
- [x] README: klasör tablosu, "Tek kurulum dosyası" bölümü, destek matrisi.

## Notlar

- İmzasız; SmartScreen uyarısı belgelendi. Codex emekli (D-039), inceleme yok.
