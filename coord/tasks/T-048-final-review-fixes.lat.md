---
id: T-048
title: Popravki sled okončatelnija pregled na proekta
status: done
owner: claude
suggested: потребител
files: [src/translit.js, src/cli.js, src/sample-text.js, gen_spell.js, gen_thesis.js, gen_latn_docs.js, research/*.py, test/*.test.js, data/bg_Latn/hunspell/*, coord/*, README.md, AGENTS.md, keyboard/installer/*, release/*]
created: 2026-10-11
updated: 2026-10-11
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-048-final-review-fixes.md; не редактирай на ръка: npm run build:lat -->

## Cel

Potrebitelät poiska pregled na okončatelnoto systojanie na proekta ot vsički strani i sled doklada naredi popravkite (dumi (prevod ot turski): „popravi vsičko, premahni adresa v GitHub, iztrij fajlovete“). Pregledyt obhvana teksta na razrabotkata, koda, dokumentite i kačestvoto na prevoda. Konstataciite se popravät na partii, vsäka s otdelen commit.

## Kriterii za priemane

- [x] Partija 1: preobrazuvatel, rečnik, testove, komanden red
- [x] Partija 2: tekst i generator na razrabotkata; statističeskite skriptove
- [x] Partija 3: generator na kopijata na latinica
- [x] Partija 4: zapisi i dokumenti; adresyt v GitHub e premahnat
- [x] Partija 5: iztrivane na odobrenite fajlove
- [x] Partija 6: vsičko e porodeno otnovo; instalacionen paket 0.3.1
- [x] `npm test` minava sled vsäka partija

## Napraveno

### Partija 1: preobrazuvatel, rečnik, testove

- `src/translit.js`: udarenijata se zapazvat (izhodyt e v NFC; pri obratnoto preobrazuvane čuždite bukvi s diakritika se razlagat); dumite na granicata se sravnävat s malki bukvi; `наджасвам` i `наджасквам` sa v `DJ_STEMS`, zaštoto Rečnikyt na bylgarskija ezik (BAN) opisva „naďaskvam“ kato „ďaskam mnogo … naďasvam“ (ibl.bas.bg/rbe/lang/bg/наджасквам/, pregledan na 11.10.2026); praviloto za `изял` obhvašta cälata paradigma; `toLatin(123)` i `opts = null` ne hvyrlät greška; iznesenite spisyci sa zamrazeni.
- `src/sample-text.js`: primernijat tekst e v edin fajl, izpolzvan ot razrabotkata i ot testovete.
- `src/cli.js`: `--help`, nepoznatite opcii izlizat s kod 2, zaštita sreštu EPIPE.
- `gen_spell.js`: zaglavnijat red na pravilata se razpoznava po broja na poletata; brojat na sblysycite se zapisva v `stats.json`.
- Testove: 38 (udarenija, parametri, `наджасвам`, paradigmata na `изял`, komanden red); proverkata na rečnika fiksira izklüčenijata na granicata.
- Rečnikyt e poroden otnovo: 103 874 reda, 6 636 pravila.

### Partija 2: tekst i generator na razrabotkata, statističeskite skriptove

- Tekst. Turcija v jerarhijata na iztočnicite: razdel 7 veče izvežda ⟦ä, ö, ü⟧ ot gagauzkata latinica (prioritet 2) s tatarskata kato paralel (prioritet 4) i kazva, če turskata azbuka ne može da e obrazec, zaštoto näma ä; premahnato e „ot prioritet 3“ (P2 ne e promenän). Pylnoto pravilo za я/ю (sled syglasna ä, ü; v načaloto na dumata, sled glasna, sled й i na granica meždu predstavka i koren ja, ju) e v rezümeto, v P1, v tablicata na razdel 4, v razdel 7 i v zaklüčenieto; „četiri sistemni rešenija“. „Rečnikova edinica“ vmesto „duma“ pri шт/йа/йу. Čestotata na ъ e dadena s čisla (1,61 % sreštu 0,57 % za й; narastvaneto na dela pri ă/ŭ/ı e izčisleno: 43 %). щ e „edinstvenata bukva, kojato vyv vsäka pozicija beleži syčetanie ot dve syglasni fonemi“. Ruskoto ь e opisano točno (mekost v kraja na dumata i pred syglasna; razdelitelno /j/ pred glasna). Premahnati sa dovodyt s „maďar“ i dvojkata göl/göl. ç ima po-široka šriftova poddryžka ot č (419 sreštu 254) i tova e kazano; razlikata š/č e objasnena s kodovata tablica Windows-1252 (Unicode Consortium 1998). „Dva bukveni diakritični znaka“; ì v razdel 13; izklüčenijata naďasvam/naďaskvam sa posočeni s iztočnik (Rečnik na bylgarskija ezik 2026b). Redakcionni popravki: Rill 1866, ednakvi zaglavija na tablicite, „Syrbohyrvatskata“, „orientiranata kym anglijskija/frenskija pravopis“, 06.07.1930, po-malko „edinstven“, ugovorkata za džem, predstavkite pred predstavkata pri я/ю, „po vyzmožnost“ v pravilo (2) za klaviaturata, datite 10.10 → 11.10. Literatura: Wikipedia (ru), edinna forma „(pregledan na …)“, DOI na Šimáčková et al. 2012, Unicode Consortium 1998.
- Generator (`gen_thesis.js`). Vsički čisla ot rečnika (ь: 333/270/63/0,43 %; тс 629; дж 581) i ot šriftovata izvadka sa zamestiteli, izčisleni pri generiraneto, s proverki: шт, йа i йу lipsvat v rečnika; ь stoi samo pred o; primerite Kšištof, Maharaštra, Kajafa, Skajuokyr sa v izvadkata; ç > č. Zamestitelite se popylvat i v tablicite; nepoznat, neizpolzvan ili nečislov zamestitel spira generiraneto. Vložena ili nezatvorena skoba ⟦⟧ spira generiraneto (i ima test). Proverka na podpisa na PNG. Slivaneto na zapisite za šriftovete se proveräva. docx se vyzproizvežda bajt po bajt: fiksirana data v core.xml i v zip zapisite; klüčovete na vgradenite šriftove se izveždat ot sydyržanieto im (razmaskirane, SHA-256, povtorno maskirane).
- Skriptove. `research/letter_freq.py` izbrojava dumite s шт, йа i йу s originalnija registyr (`bigram_words`) i začita DJ_STEMS; `research/font_coverage_dj.py` broi i ç i zapisva `font_coverage_dj.json`; `research/kbd_compare.py` zapisva datata; `keyboard/gen_layouts.py` piše `.flex` s fiksirana data na zapisite.

### Partija 3: generatoryt na kopijata na latinica (`gen_latn_docs.js`)

- Mestoimenijata ja i ì se preobrazuvat (ja, ì). Kato bukvi se pazät samo v kontekst na bukva: do `/`, `→`, `=`, skobi i kavički; sled predlog (za я, ot я); v spisyk s ednoznačna bukva (я i ю; я, ю); neposredstveno sled „bukva/bukvi/znak/syčetanie/poredica“; pred „sled syglasna/glasna“, „v načaloto“, „se piše/čete“; v kysa kletka na tablica. Redica ot pone četiri edinični bukvi (klaviaturna podredba) ostava izcälo.
- Kodovite fragmenti se razpoznavat po praviloto na CommonMark (niz ot n obratni kavički se zatvarä ot niz ot točno n), taka če `` ` `` veče ne poglyšta teksta sled sebe si; popraven e i edin nepravilno zapisan fragment v T-004.
- Primeryt pred strelka ostava na kirilica samo kogato latinskata strana (s ili bez kodovi kavički, do tri dumi) e točno negovoto preobrazuvane; „potrebitelät → T-012“ veče se preobrazuva.
- Kotvite `](#…)` se preobrazuvat kato zaglavijata; proverka: 0 myrtvi kotvi v kopijata. Ogradite na blokovete s kod se sledät po dylžina; HTML komentarite se pazät; `title:` minava prez syštata zaštita kato redovete; `lang='bg'` i praznite elementi v HTML sa dopylneni; beležkata v `specimen.lat.html` sledva kraja na reda na iztočnika.
- Bez kopija ostavat `keyboard/dist/` (sydyržanieto na instalacionnija paket) i `coord/tasks/_TEMPLATE.md`; kopie bez izhoden fajl se iztriva avtomatično (iztriti: `keyboard/dist/bulgar-latin-bgph/README.lat.md`, `coord/tasks/_TEMPLATE.lat.md`).

### Partii 4 i 5: zapisi, dokumenti, iztrivanija

- README: izvestnite ograničenija sa dve (registyryt na дж/ьо; čuždite imena s шт/йа/йу); tablicata na papkite vklüčva generatorite, `coord/`, `dejavu-fonts-ttf-2.37/`, zavisimostite i licenza; opisanieto na `test/`; obosnovkata na klaviša za `č` (D-026, D-048); prazen red sled tablicata na klavišite; datite na paketa (2026-10-11, sled D-048) i na instaliraneto; „otteglen ot proekta“ vmesto „pensioniran“; rykovodstvoto za instalirane soči `release/README.md`.
- `AGENTS.md`, `CLAUDE.md`: pylna tablica na fajlovete; komandite `build:lat`, `build:spell`, `build:wordlist`; `brotli` pri šriftovete; pylen spisyk na generiranite fajlove; beležka za režima s edin agent.
- `coord/DECISIONS.md`: 18 otmeneni ili utočneni rešenija nosät udebelena beležka s nomera na po-novoto rešenie (D-001, D-003, D-004, D-007, D-013, D-026, D-027, D-028, D-030, D-031, D-032, D-036, D-041, D-042, D-043, D-045, D-046, D-047); kolonata „Mästo v razrabotkata“ e popylnena za D-042–D-050; D-048 veče ne soči snimka, kojato ne e v hranilišteto. Tekstyt na rešenijata ne e promenän.
- Arhivni beležki v `coord/SETUP.md`, `coord/INBOX.md` i `coord/status.py`; terminologija: „heš“, „commit“, „startirane“ vmesto „sybuždane“, „izpylnenie“ vmesto „hod“; procentite i čislata nad hiläda sa v bylgarskija vid (0,43 %, 78 238) v 15 reda ot zapisite; popraveni fakti: „devette rešenija“ (D-013..D-021), kavičkite v KLC (bez kavički), T-001 (časyt), T-010 (zaglavie na kryga), T-020 (rešeno v T-039), T-028 (pregledyt e otbeläzan), T-045 (iztrivaneto na 0.2), T-047 (izvynreden pregled).
- Instalacionen fajl 0.3.1 (`keyboard/installer/BulgarLatin.iss`): bez `AppPublisherURL`; syobštenijata na instalatora sa na bylgarski i anglijski (`[CustomMessages]`); `README.lat.md` se izklüčva ot paketa; `dictionary-README.txt` bez adres v GitHub. `data/bg_BG/SOURCE.md`: koj čete rečnika; `research/corpus-candidates.md`: korpusyt stoi izvyn hranilišteto; `.gitignore` bez ostarelija red.
- Iztriti s odobrenieto na potrebitelä: `research/shta-adaylari.png`, `research/t007-word-glagolitic-name.png`, `research/t007-word-table-header.png`, `release/BulgarLatin-Setup-0.2.exe`; premahnati sa praznite papki `research/t007-lo-cyr`, `research/t007-lo-lat`.

### Partija 6: porodeno otnovo, instalacionen fajl 0.3.1

- Porodeni otnovo (partii 2 i 3): otčetite i JSON fajlovete v `research/`, dvata docx fajla, `.flex`, kopijata na latinica. Šriftovete i rečnikyt ne sa promenäni sled partija 1.
- `BulgarLatin-Setup-0.3.1.exe` e kompiliran (ISCC, bez greški) i instaliran tiho na mašinata na razrabotčika: `DisplayVersion` 0.3.1, podredbata `a0000402` „Bulgar Latin - BG Phonetic“ i rečnikyt v `C:\ProgramData\BulgarLatin\hunspell` sa na mästo. `release/SHA256SUMS.txt` e obnoven.

## Proverka

- `npm test`: 38 ot 38 sled partija 1; 39 ot 39 sled partii 2–6.
- `git diff --check` e čist; skaniraneto za turski ezik v hranilišteto (izvyn kopijata na latinica) ne namira ništo.
- Partija 3: kopijata sa porodeni otnovo (62 dokumenta i mostrenata stranica); proverka za samostojatelni я/ѝ v kopijata (ostavat samo bukvi) i za myrtvi kotvi (0).
- Partija 2: dve poredni generiranija na dvata docx fajla i na `.flex` davat ednakvi SHA-256.

## Ostava otvoreno

- `release/BulgarLatin-Setup-0.3.exe` beše zamenen ot 0.3.1 i e iztrit na 2026-10-11 po rešenie na potrebitelä (D-053); v `release/` ostava samo 0.3.1.
- Proba s klavišite na instaliranata podredba sled D-048 ne e pravena (samo zapisite v registyra i fajlovete sa provereni).

## Beležki

Dva doklada na Codex za `наджасвам` (dumata e dejstvitelna i e v Rečnika na bylgarskija ezik na BAN; `дж` v neja e edin zvuk, kakto v `джудже`) potvyrždavat popravkata. Dokladite bäha na turski; tuk e zapisano samo sydyržanieto im, na bylgarski.
