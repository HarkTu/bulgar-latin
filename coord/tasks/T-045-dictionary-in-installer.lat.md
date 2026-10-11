---
id: T-045
title: Instalacionen paket 0.3: dobaven e pravopisnijat rečnik
status: done
owner: claude
suggested: claude
files: [keyboard/installer/BulgarLatin.iss, keyboard/installer/dictionary-README.txt, release/*, README.md, keyboard/README.md]
created: 2026-10-11
updated: 2026-10-11
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-045-dictionary-in-installer.md; не редактирай на ръка: npm run build:lat -->

## Cel

Iskane na potrebitelä (2026-10-11, dumi (prevod ot turski): „dobavi rečnika v instalacionnija paket za windows“).

## Napraveno

- `BulgarLatin.iss` 0.3: `bg_Latn.dic`/`.aff` → `{commonappdata}\BulgarLatin\hunspell\bg-Latn.dic`/`.aff`, do täh `COPYING` (GPL v2) i `README.txt` (izhoden fajl: `keyboard/installer/dictionary-README.txt`; stypki za brauzyrite na osnovata na Firefox i za Notepad++).
- Proektno rešenie (Claude): instalatoryt samo kopira fajlove i ne promenä nastrojkite na nikoja programa. Obosnovka: instalatoryt raboti s administratorski prava; zapisvaneto na nastrojki v profilite na brauzyrite može da zasegne profila na drug potrebitel i trudno se otmenä.
- Versija 0.3 (nov komponent). `release/BulgarLatin-Setup-0.3.exe` (4 053 120 bajta). Na tazi mašina e instaliran tiho vyrhu 0.2: exit 0; fajlovete na rečnika sa syštite kato v hranilišteto; zapisyt na programata e 0.3; zapisyt na klaviaturata v registyra e na mästo.
- `release/BulgarLatin-Setup-0.2.exe` ne e iztrit (näma odobrenie za iztrivane); v README e otbeläzan kato „star“. Iztrit na 2026-10-11 s odobrenieto na potrebitelä (T-048).
