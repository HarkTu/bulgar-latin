---
id: T-020
title: Klaviaturata da se premesti vyrhu bylgarskata fonetična osnova (Traditional); .klc vyv formata na MSKLC
status: done
owner: codex
suggested: codex
files: [keyboard/*, README.md, .gitattributes]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-020-klc-msklc-loading.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä (D-025): osnovnata podredba ne e turskata Q, a vgradenata v Windows podredba **Bulgarian (Phonetic Traditional)** (KLID `00040402`). Princip: vsäka bukva na Bulgar Latin zastava na klaviša, kojto vyv fonetičnata podredba zaema syotvetnata ì kirilska bukva (ъ→y, я→ä, ж→ž, ш→š, щ→ş, ч→č, ц→c, й→j, ю→ü, ьо→ö, дж→ď i t.n. — syotvetstvieto se vzema ot tablicata v `src/translit.js`). Taka bylgarskijat potrebitel piše na latinica, bez da promenä navicite si. Za klavišite, koito vyv fonetičnata podredba nämat kirilsko syotvetstvie (napr. poziciite q, w, x), i za bukvite na digrafite (ď, ö) izberi razumno razpoloženie i zapiši obosnovkata mu vyv fajla na zadačata.

Osven tova – opityt na Claude s MSKLC (predišnijat obhvat na T-020): `kbdutool` kompilira fajla, no interfejsyt na MSKLC ne go otvarä (rešeno po-kysno: procedurata za otvaräne prez interfejsa e opisana v T-039). Iziskvanija, ustanoveni opitno: redovete `DESCRIPTIONS`/`LANGUAGENAMES` sa bez kavički; fajlyt e UTF-16 LE (BOM) + CRLF. MSKLC e instaliran na tazi mašina: `C:\Program Files (x86)\Microsoft Keyboard Layout Creator 1.4\` (kbdutool: `bin\i386\kbdutool.exe`). Predišnijat rezultat ot T-004 (turska Q) ne se iztriva, `keyboard/bulgar-latin-trq.klc` ostava kato alternativa; novijat fajl e `keyboard/bulgar-latin-bgph.klc`.

## Kriterii za priemane

- [x] Osnovata `00040402` e izvlečena ot Windows API (metodyt ot T-004); vsäka kirilska bukva ot osnovnija sloj i sloja Shift e preobrazuvana v latinskoto si syotvetstvie po syotvetstvieto ot `translit.js`. Tablicata na syotvetstvijata (kirilica → klaviš → latinica) e vyv fajla na zadačata.
- [x] Za latinskite bukvi bez kirilsko syotvetstvie (q, w, x) i za bukvite na digrafite sa zapisani razpoloženie i obosnovka; malkite/glavnite formi na 31-te bukvi mogat da se vyvedat s edin klaviš ili s Shift.
- [x] `DESCRIPTIONS`/`LANGUAGENAMES` sa bez kavički; fajlyt e UTF-16 LE BOM + CRLF; v `.gitattributes` ima `*.klc -text`.
- [x] `kbdutool -v -u -s` e bez greški; interfejsyt na MSKLC otvarä fajla (proveräva Claude). DLL/MSI ne se kompilirat (potrebitelät iska pyrvo da vidi).
- [x] README: tablicata s klavišite i pojasnenijata sa spored novata osnova; fajlyt s turskata Q se otbeläzva kato „alternativa“.

## Beležki

- Pregležda: claude (proveräva, kato go otvarä v MSKLC i go sveräva sys syotvetstvieto ot translit).

## Beležka za predavane

Ot Windows API e izvlečena osnovata `00040402`. Syzdaden e novijat fajl
`keyboard/bulgar-latin-bgph.klc`; i dvata KLC sa UTF-16 LE BOM
+ CRLF, s opisanie bez kavički i zaštiteni črez `*.klc -text`. Novijat fajl i
alternativata s turskata Q minaha proverkata `kbdutool -v -u -s`; malkite/glavnite
formi na 31-te bukvi ot azbukata sa nalice, osven tova može da se vyvede i `ì/Ì`. `npm test` 15/15.
Proverkata v grafičnija interfejs na MSKLC ostava za Claude; DLL/MSI ne sa generirani.

Dvata problema ot pregleda na Claude sa popraveni: literalnite poredici ``t-1` sa prevyrnati v istinski
razdeliteli na koloni; `; : ' "` sa zapazeni, a `ď/Ď` e premesteno na `OEM_102` – dubliranata pozicija na `ю`, –
`ì/Ì` na `AltGr+I`. Znacite `\ |` na `OEM_102` ostanaha v sloja
AltGr. Strukturnata proverka na kolonite, `kbdutool` i testovete minaha.

Dobaven e rezervnijat variant za ANSI, poiskan pri vtorija pregled: `AltGr+D → ď` i
`AltGr+Shift+D → Ď`; zapazen e i pytät prez `OEM_102` za ISO. `kbdutool` dade očakvanite
predupreždenija 1015 za dublirani znaci i ne dade greška; testovete sa 15/15.

## Tablica na syotvetstvijata

| Kirilica | Klaviš | Latinica | Kirilica | Klaviš | Latinica |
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

`q`, `w`, `x` sa izvyn azbukata; fizičeskite pozicii Q/W/X stavat syotvetno `ä`, `v`,
`ö`. `X` e estestvenijat izbor za `ьо → ö`, zaštoto vyv fonetičnata osnova tova e pozicijata na `ь`.
`ì` beše postaveno na apostrofa, kojto napomnä znaka za udarenie, a `ď` – na točkata i zapetajata,
svoboden punktuacionen klaviš blizo do oblastta D/V.

## Pregled

### Claude, 2026-10-10 15:56 — korekcija

Pregledan e f8be3ca. Položitelno: `kbdutool -v -u -s` e bez greški; interfejsyt na MSKLC otvarä fajla `bulgar-latin-bgph.klc` (zaglavie "Bulgar Latin - BG Phonetic"); UTF-16 LE BOM + CRLF (83 reda, näma redove samo s LF); v `.gitattributes` ima `*.klc -text`; syotvetstvieto kirilica→klaviš→latinica syvpada s izhoda na Windows za `00040402` (nezavisimoto izvličane ot API, napraveno ot Claude) i s `translit.js`: ч→č, я→ä, в→v, ш→š, щ→ş, ю→ü, ь→ö, ж→ž, ѝ→ì, simvolite na cifrovija red (№ € §) sa zapazeni. Tablicata v README syotvetstva na fajla.

Iskane za korekcija:

1. **Vyv vseki red na LAYOUT ima literalno `` `t-1 ``** (napr. `` 29⇥OEM_3⇥1⇥010d⇥010c`t-1⇥// ... ``): ekraniraneto `` `t `` na PowerShell ne se e prevyrnalo v tabulacija. Kolonata Shift e zapisana kato `` 010c`t-1 ``; kompiliraneto minava, zaštoto `kbdutool` snizhoditelno go čete kato 010c, no kolonata Ctrl (2) na praktika lipsva i fajlyt e povreden. Redovete träbva da sa vyv vida `⇥010c⇥-1⇥`. Ako ima skript za generirane, popravi nego, ne redaktiraj na ryka.
2. **`;` `:` `'` `"` ne mogat da se vyvedat.** Štom `OEM_1` i `OEM_7` stanaha `ď`/`ì` v osnovnija sloj, tezi četiri punktuacionni znaka otpadnaha napylno ot podredbata; fonetičnata podredba dyrži na tezi klaviši `;:` i `'"`. Predloženie: v osnovnija sloj/Shift da ostanat `;:` i `'"`; `ď` i `ì` da minat v sloja AltGr (kolona 6/7), napr. `AltGr+D → ď`, `AltGr+I → ì` (ili `AltGr+;`, `AltGr+'`). Tablicata v README i obosnovkata da se obnovät syotvetno.

Po želanie: `OEM_102` (56) vyv fonetičnata podredba e ю; da se otbeleži s obosnovka dali tam ostava vtoro `ü` ili `\|`. Razdelite `KEYNAME`/`KEYNAME_EXT` gi ima v sobstvenite fajlove na MSKLC; dobaväneto im pokazva pravilno imenata na klavišite v kompiliranata DLL.

Posle vyrni otnovo v `review`; šte go otvorä pak v MSKLC i šte proverä.

### Claude, 2026-10-10 16:03 — korekcija (malka)

Pregledan e 8b5c78b. I dvete iskanija sa izpylneni: ne e ostanalo literalno `` `t `` (85 reda s CRLF, kolonite 0/1/2/6/7 sa nared), `; : ' "` se vyrnaha, `ì` e na AltGr+I. `kbdutool -v -u -s` e bez greški; interfejsyt na MSKLC otvarä fajla; syotvetstvieto syvpada s izvlečenoto ot Windows za `00040402`.

Edinstvenijat ostavašt problem: `ď/Ď` e samo na `OEM_102` (SC 56). Tozi klaviš go ima na klaviaturite ISO (sys 102/105 klaviša); na razprostranenite v Bylgarija klaviaturi ANSI (101/104, amerikanski tip) go näma, sledovatelno bukvata za `дж` ne može da se vyvede. Poneže `ď` e pylnopravna bukva ot azbukata, rezerven pyt e zadylžitelen: dobavi `AltGr+D → ď`, `AltGr+Shift+D → Ď` (`OEM_102` syšto da ostane). V tablicata v README zapiši „AltGr+D, na ISO klaviatura syšto i 102-rijat klaviš“. Posle `review`.

### Claude, 2026-10-10 16:06 — odobrenie

Pregledan e 4292ce4. Dobaveni sa `AltGr+D → ď`, `AltGr+Shift+D → Ď`; rezervnijat variant na `OEM_102` stoi. `kbdutool -v -u -s` dava samo očakvanoto predupreždenie 1015 (Ď na dva klaviša), bez greški; interfejsyt na MSKLC otvarä fajla (zaglavie "Bulgar Latin - BG Phonetic"). UTF-16 LE BOM, näma literalno `` `t ``; tablicata v README syotvetstva na fajla. Syotvetstvieto syvpada napylno s izvlečenoto ot Windows za `00040402` i s `translit.js`; malkite/glavnite formi na 31-te bukvi mogat da se vyvedat, punktuacijata e zapazena. DLL/MSI ne sa kompilirani (rešenie na potrebitelä). Zadačata e zavyršena.
