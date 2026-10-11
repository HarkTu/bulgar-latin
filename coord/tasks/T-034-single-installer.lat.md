---
id: T-034
title: Edinen instalacionen fajl: šriftove + klaviatura za Windows (Inno Setup), release/ 0.1
status: done
owner: claude
suggested: claude
files: [keyboard/installer/BulgarLatin.iss, release/*, README.md]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-034-single-installer.md; не редактирай на ръка: npm run build:lat -->

## Cel

Iskanija na potrebitelä (2026-10-10): dumi (prevod ot turski): „edin-edinstven instalacionen fajl, kojto sydyrža i šriftovete“, dumi (prevod ot turski): „složi rezultata v papkata release“, dumi (prevod ot turski): „versija 0.1“. Inno Setup 6.7.3 e instaliran s winget (s proverka na SHA-256); potrebitelät odobri iztegläneto.

## Kriterii za priemane

- [x] `keyboard/installer/BulgarLatin.iss`: 12 TTF v `{autofonts}` (FontInstall, uninsneveruninstall), paketyt na MSKLC s podpapkite si v `{app}\keyboard`; [Run] msiexec amd64/i386 (spored arhitekturata), [UninstallRun] msiexec /x ProductCode; ezikovi fajlove TR/BG/EN i v zaklüčitelnoto syobštenie „izlezte ot sesijata i vlezte otnovo“.
- [x] `release/BulgarLatin-Setup-0.1.exe` (3 786 417 bajta), `release/SHA256SUMS.txt`, `release/README.md`.
- [x] Proverka ot kraj do kraj: instalirane s /VERYSILENT, exit 0; v spisyka s programi „Bulgar Latin (šriftove i klaviatura) 0.1“ i zapisyt za MSI; 12 TTF v C:\Windows\Fonts; zapis na klaviaturata v registyra a0000402.
- [x] README: tablica na papkite, razdel „Edinen instalacionen fajl“, matrica na poddryžkata.

## Beležki

- Nepodpisan; predupreždenieto na SmartScreen e dokumentirano. Codex e otteglen ot proekta (D-039), pregled näma.
