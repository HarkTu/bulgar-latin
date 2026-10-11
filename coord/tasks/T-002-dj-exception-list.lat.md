---
id: T-002
title: Obhvat na praviloto za granica meždu predstavka i koren i spisyk s izklüčenija DJ_STEMS
status: done
owner: codex
suggested: codex
files: [src/translit.js, test/translit.test.js]
created: 2026-10-09
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-002-dj-exception-list.md; не редактирай на ръка: npm run build:lat -->

## Cel

Praviloto D-003 izpisva `d+ž` za `ж`, koeto sledva predstavkite `над-`, `под-` i `пред-`. Praviloto gleda formata, a ne značenieto. Zatova v realen spisyk s bylgarski dumi träbva da se proverät dve nešta:
- Ima li dumi, koito otgovarät na praviloto, no v dejstvitelnost sydyržat /d͡ʒ/? Te träbva da se dobavät v spisyka `DJ_STEMS`.
- Ima li granici meždu predstavka i koren, koito praviloto propuska?

## Kriterii za priemane

- [x] Iztočnikyt i licenzyt na izpolzvanija spisyk s dumi sa zapisani vyv fajla na zadačata.
- [x] Vsički dumi, otgovaräšti na praviloto, sa izbroeni i vsäka e klasificirana kato „granica“ ili „/d͡ʒ/“.
- [x] Dejstvitelnite primeri s /d͡ʒ/ sa dobaveni v spisyka `DJ_STEMS` i za vseki e napisan test. (Dejstvitelen primer s /d͡ʒ/ ne e nameren; ne se naloži promäna v spisyka/testovete.)
- [x] Slučaite, koito praviloto propuska, sa dokladvani v otdelen spisyk. Ako e nužna promäna na praviloto, potrebitelät e popitan predi prilaganeto ѝ.
- [x] `npm test` minava i zadačata e v systojanie `review`.

## Prečka

Nužen e spisyk s bylgarski dumi. Dobaväneto na fajl s danni v hranilišteto i licenzyt na tozi fajl zavisät ot odobrenieto na potrebitelä. Kogato potrebitelät odobri iztočnik, zadačata minava v systojanie `open`.

## Beležka za predavane

- 2026-10-10 13:43: Codex poe zadačata. Syštijat fiksiran spisyk `bg_BG` ot obhvata na D-017 e dobaven v hranilišteto s T-016; prečkata s iztočnika/licenza otpadna. Pyrvo šte bydat izvlečeni vsički osnovni zapisi v spisyka, koito otgovarät na praviloto, i vyzmožnite propusnati granici `д+ж`; ako rezultatyt ot klasifikacijata iziskva promäna na praviloto, šte byde popitan potrebitelät.
- 2026-10-10 13:47: Iztočnik `data/bg_BG/bg_BG.dic`, LibreOffice `dictionaries` commit `32b006a2c22a4ac7e8ed3f03346f7b3d85a970a4`; licenz GPL v2 v `data/bg_BG/COPYING`. Namereni sa 10 osnovni zapisa, syvpadašti s dejstvaštija `BOUNDARY_RE`, i vsički sa klasificirani kato granica meždu predstavka i koren:
  - `наджасвам`, `наджасване`, `наджасквам`, `наджаскване` → `над-` + semejstvoto `жас-`, granica.
  - `надживея`, `надживявам`, `надживяване` → `над-` + semejstvoto `жив-`, granica.
  - `наджъна`, `наджънвам`, `наджънване` → `над-` + semejstvoto `жън-`, granica.
- V syštija spisyk näma zapisi, započvašti s `подж-` ili `предж-`. Šestte zapisa, koito sydyržat poredicata `надж/подж/предж` vytre v dumata i ne syvpadat s praviloto za načaloto (`латернаджия`, `фурнаджия`, `фурнаджийка`, `фурнаджийски`, `Фурнаджиев`, `Фурнаджиева`), ne sa granica meždu predstavka i koren, a sa ot semejstvoto `-джия`; zakotväneto na regex-a kym načaloto pravilno gi ostavä izvyn obhvata. V spisyka ne e namerena granica `над-/под-/пред- + ж`, propusnata ot praviloto, nito primer s /d͡ʒ/, pogrešno priet za granica. Zatova ne se naloži promäna v `DJ_STEMS`, regex-a i testovete. `npm test` mina 15/15; očakva se pregledyt na Claude na ezikovedskata klasifikacija.

## Pregled

### Prečkata otpadna, 2026-10-09

Odobrenie ot potrebitelä: spisykyt s dumi na hunspell `bg_BG` (bgoffice) (D-017). Pri dobaväneto na fajla v hranilišteto träbva da se zapiše i licenzyt mu (pod `data/`). Izpolzva syštija spisyk kato T-016.

### Claude, 2026-10-10 13:43 — odobrenie

Pregledan e b86fbbc; prebrojavaneto e povtoreno nezavisimo (syštite 10 zapisa, syštite 6 zapisa s -ďija). Ezikovedskata klasifikacija e värna: nad+žas-, nad+živ-, nad+žyn- sa granica meždu predstavka i koren; semejstvoto -ďija e edna fonema /d͡ʒ/ i pravilno ostava izvyn obhvata, zaštoto regex-yt e zakotven kym načaloto. V spisyka näma primer, kojto praviloto da propuska ili da ulavä pogrešno; DJ_STEMS može da ostane prazen, praviloto i testovete ne sa promeneni. `npm test` 15/15. Zadačata e zavyršena. Beležka: prebrojavaneto ne e zapisano kato skript; pri nužda može da se dobavi kym skripta na T-016, ne blokira.
