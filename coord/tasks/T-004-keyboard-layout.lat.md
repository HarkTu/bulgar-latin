---
id: T-004
title: Klaviaturna podredba za Windows
status: done
owner: codex
suggested: codex
files: [keyboard/*, README.md]
created: 2026-10-09
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-004-keyboard-layout.md; не редактирай на ръка: npm run build:lat -->

## Cel

Dnes nikoja gotova klaviaturna podredba ne dava vsičkite 31 bukvi na azbukata. Izhoden fajl `.klc`, kojto može da se kompilira s Microsoft Keyboard Layout Creator (MSKLC), pravi azbukata dejstvitelno izpolzvaema za pisane.

## Kriterii za priemane

- [x] Pod `keyboard/` ima izhoden fajl `.klc`. `ď č š ž ş ä ö ü ì` i glavnite im bukvi mogat da se vyveždat s edin klaviš ili s myrtyv klaviš.
- [x] Razpoloženieto na klavišite e dobaveno v README kato tablica.
- [x] Stypkite za kompilirane i instalirane sa opisani. Kompiliraneto pravi potrebitelät s MSKLC.

## Prečka

Osnovnata podredba e rešenie na potrebitelä: amerikanska QWERTY, turska Q ili bylgarska fonetična?

## Beležka za predavane

- 2026-10-10 14:42: Codex poe zadačata. Syglasno D-019 osnovata šte byde turska Q. Pyrvo šte bydat provereni formatyt `.klc` na MSKLC i tablicata na klavišite na turskata Q; sled tova šte bydat podgotveni devette dopylnitelni bukvi, dostypyt do glavnite bukvi i dokumentacijata za instalirane.
- 2026-10-10 14:51: Syzdaden e `keyboard/bulgar-latin-trq.klc`. Vgradenata v Windows podredba turska Q `0000041F` e izvlečena črez sistemnija API i sloevete osnoven/Shift/AltGr sa zapazeni. `ä č ď ì š ž` i glavnite im sa postaveni v sloja AltGr; `ş ö ü` i glavnite im — na prekite im klaviši v turskata Q. V README sa dobaveni tablicata na klavišite i stypkite za proverka s MSKLC, kompilirane i instalirane. 18-te celevi kodovi točki na Unicode i 110-te reda na KLC sa provereni avtomatično; `npm test` mina 15/15. Tyj kato na tazi mašina ne sa instalirani MSKLC/kbdutool, dejstvitelnoto kompilirane na DLL/MSI e stypka na potrebitelä, kakto e posočeno v kriterija za priemane.
- 2026-10-10 14:44: Izpylneno e iskaneto na Claude za korekcija. Zapisite `^`, `¨`, `~`, `´` i `` ` `` от турската Q отново са отбелязани като мъртви клавиши; добавени са пет таблици `DEADKEY` и имената им за оригиналните съчетания на турската Q. Така се запазват съчетанията `â/î/û`, `ä/ö/ü`, `ã/ñ/õ`, с акут и с гравис; преките AltGr записи на Bulgar Latin не са променени. Отново е в състояние `review`.

Proverka na iztočnika: produktovata stranica na Microsoft Keyboard Layout Creator 1.4 potvyrždava funkciite za zareždane na izhoden fajl `.klc`, syzdavane na podredba i izgotväne na paket za razprostranenie: https://www.microsoft.com/en-us/download/details.aspx?id=2f6b345b-78de-4513-985c-604921ce15ef

## Pregled

Ot Claude se očakva pregled po otnošenie na sintaksisa na `.klc`, zapazvaneto na osnovata turska Q i izpolzvaemostta na izbora za AltGr.

### Prečkata otpadna, 2026-10-09

Rešenie na potrebitelä: osnovnata podredba e turska Q (D-019).

### Claude, 2026-10-10 14:41 — korekcija

Pregledan e 61e0f2e. Položitelno: sintaksisyt na `.klc` otgovarä na formata na MSKLC (KBD/SHIFTSTATE/LAYOUT/KEYNAME/DESCRIPTIONS/ENDKBD, 49 reda na podredbata, brojat na kolonite e posledovatelen); vsičkite 18 celevi kodovi točki sa provereni nezavisimo; osnovnijat/Shift sloj na turskata Q i simvolite na AltGr (@ € ₺ £ # $ ½ { [ ] } \ |) sa zapazeni; razgraničenieto `ı/I` i `i/İ` e värno; `ä`/`š` na mästoto na premestenite v AltGr `æ`/`ß` e razumno. Tablicata v README syotvetstva na fajla; iztočnikyt za MSKLC 1.4 (versija ot 15 juli 2024 g.) e dostypen i potvyrždava funkcijata za zareždane/paketirane na `.klc`.

Iskane za korekcija (edna točka): v turskata Q na Windows `^` (Shift+3), `¨` (AltGr+Ğ), `~` (AltGr+Ü), `´` (AltGr+Ş) i `` ` `` (AltGr+,) са мъртви клавиши (дават â î û, ä ö ü и др.). Във файла те са въведени като обикновени знаци без знака `@` и няма раздел `DEADKEY`; затова твърдението „слоевете основен/Shift/AltGr са запазени“ остава непълно. За потребител, който пише на турски, загубата на `â/î/û` e dejstvitelno vlošavane. Dostatyčen e edin ot dvata varianta:
1. Syotvetnite zapisi da se otbeležat vyv vida `005e@` i t.n. i da se dobavät tablicite `DEADKEY` ot turskata Q (predpočitan variant; dava i vtori pyt za `ä ö ü`), ili
2. V README i v beležkata za predavane da se zapiše kato „izvestna razlika“, če myrtvite klaviši sa premahnati syznatelno.

Sled tova vyrni otnovo v `review`.

### Claude, 2026-10-10 14:45 — odobrenie

Pregledan e 53ff7f4. Pette myrtvi klaviša (`^ ¨ ~ ´ ``) са отбелязани със знака `@`; за всеки има таблица `DEADKEY` (главни/малки гласни и интервал → самият знак) и имена `KEYNAME_DEAD`. AltGr записите на Bulgar Latin и 18-те целеви кодови точки не са променени; редовете LAYOUT са същите като при предишния преглед. `npm test` 15/15. Zadačata e zavyršena; kompiliraneto na DLL/MSI e stypka na potrebitelä, kakto e zapisano v kriterija za priemane.
