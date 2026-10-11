---
id: T-050
title: Popravki sled vtorija cälosten pregled
status: done
owner: claude
suggested: потребител
files: [src/translit.js, src/cli.js, gen_thesis.js, gen_spell.js, gen_latn_docs.js, research/*.py, keyboard/gen_layouts.py, test/*.test.js, data/bg_Latn/*, specimen.html, README.md, coord/*]
created: 2026-10-11
updated: 2026-10-11
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-050-second-review-fixes.md; не редактирай на ръка: npm run build:lat -->

## Cel

Potrebitelät poiska vtori cälosten pregled (dumi (prevod ot turski): „napravi otnovo obstoen pregled“). Pregledyt beše napraven po dva načina: mehanični proverki (testove, povtorno generirane na vsički fajlove, kontrolni sumi, instalirano systojanie, mostrenite stranici v brauzyr) i četiri nezavisimi pregleždašti agenti (tekstyt na razrabotkata; kodyt; dokumentite i zapisite; kopijata na latinica i ezikyt). Faktičeskite i leksikalnite konstatacii bäha provereni otdelno po vynšni iztočnici. Tuk se zapisvat popravkite.

## Kriterii za priemane

- [x] Partija 1: preobrazuvatel, komanden red, pomoštni skriptove, generator na kopijata na latinica
- [x] Partija 2: dokumenti i zapisi; mostrenata stranica
- [x] Partija 3: tekstyt na razrabotkata; dopylnitelni popravki na pravilata
- [x] `npm test` minava sled vsäka partija

## Napraveno

### Partija 1: preobrazuvatel, komanden red, skriptove

- **`надясно`.** Praviloto za granica pri я/ю priemaše `над` + `ясн-` i davaše `nadjasno`, a dumata e na + däsno (koren däsn-): `вдясно`, `отдясно` i `дясно` vinagi sa bili s ä. Pred `ясн-` ostavat samo `об-`, `из-`, `раз-`; `надясно` → `nadäsno`.
- **Pričastija na -jal.** Častta ot praviloto za predstavka + jam hvaštaše i pričastija na glagoli, koito ne sa takiva: `надял` (nadeja se), `предял` (preda), `заразял` (zarazä), `поразял` (porazä) – obšto 63 slovoformi v rečnika. Korenite sa vpisani v `JA_BOUNDARY_STEMS`. `надял` e omograf (pričastie i na rädkoto nad + jam); piše se po čestata duma: `надял се` → `nadäl se`. Tova e izbor pri dvusmislie i e fiksiran v testa.
- **Izklüčenija sled vynšna predstavka.** Koren izklüčenie (`DJ_STEMS`, `JA_BOUNDARY_STEMS`) veče važi i kogato pred nego stojat vynšnite predstavki, koito priema samoto pravilo: `понаджасвам` → `ponaďasvam`, `напредял` → `napredäl`.
- **Udarenija.** Pravilata gledat samo bukvite, a znacite se vryštat sled glasnata si. Popraveni sa: ю, я, ьо s udarenie (`лю́бя` → `lǘbä` → `лю́бя`; predi se vryštaše s u); udareno e s gravis, koeto v NFC e otdelnata bukva è (U+0450) i ne se preobrazuvaše (`детѐ` → `detè`); znak za udarenie veče ne otmenä granicata (`обя́ва` → `objáva`) i ne obyrkva glavnite bukvi (`НО́Щ` → `NÓŠT`). Izhodyt na kirilica syšto e v NFC.
- **Komanden red.** Znakyt BOM v načaloto na stdin se maha (Windows PowerShell 5.1 go dobavä); `--` označava kraj na opciite; syvetyt za PowerShell v spravkata e popraven.
- **Rečnikyt.** Grešnite syvpadenija na praviloto sa razvaläli i izvedenite afiksni pravila: pri syštite 867 136 razpoznati formi fajlyt `.dic` namalä ot 103 874 na 79 482 reda, a dumite, razgyrnati bez flagove, ot 482 na 25. Pravilata v `.aff` se podreždat po kodovi edinici (ednakyv fajl na vsäka mašina); premahnata e neizpolzvana funkcija.
- **Spisykyt s dumi** (`bg_Latn.tsv`, `bg_Latn.txt`) beše ostanal ot predi T-048 (četiri reda s `nadžasvam`); generiran e otnovo.
- **`research/letter_freq.py`.** Kopieto na praviloto za granica beše izostanalo ot preobrazuvatelä; izravneno e. Skriptyt veče zapisva i dumite, pri koito praviloto se prilaga (`boundary_words`), za da mogat da se pregleždat.
- **Nov test** `test/generated.test.js`: spisykyt s dumi i osnovite v rečnika träbva da sa vyv vida, kojto dava preobrazuvatelät; kopieto na pravilata v `letter_freq.py` träbva da syvpada s `src/translit.js`. Taka ostaräl generiran fajl spira testovete.
- **Generatoryt na kopijata na latinica:** kletka na tablica s edna bukva ostava bukva (predi malkite a, b, v … se preobrazuvaha), a „Zašto ja ima“ veče ne se priema za bukva; bukva pred procent (`я 1,957 %`); syčetanija s `+` i `~` (`ш+т`, `т~щ`); bukva sled točka v sykraštenie (`мн.ч.`) se preobrazuva; adresi bez `http://` se pazät; primeri v kavički ot dvete strani na strelka; čužd tekst na kirilica se ogražda s `<span lang="ru">`. Popraveni sa i izhodnite redove s nepravilno zatvoreni kodovi fragmenti (JOURNAL, T-020, T-021, T-041).
- Drebni: ostaräl komentar i nedostižimi klonove v `keyboard/gen_layouts.py`; opisanijata v `research/font_coverage.py` (istoričeski skript) i `research/letter_freq.py`; `research/corpus_yo.py` veče ne tvyrdi „potvyrdeno“, bez da e sravnil čislata; edin red ot starija komentar v testa, ostanal ot prevoda.

### Partija 2: dokumenti, zapisi, mostrena stranica

- **Mostrenata stranica** ošte pokazvaše jerarhijata na iztočnicite, otmenena s D-054: zaglavieto na kolonata, nomerata (1), (2, 4) v redovete i beležkata pod tablicata. Privedena e v syotvetstvie s razdel 4 na razrabotkata („Iztočnik i osnovanie“); pravilata za я/ю i izklüčenieto `наджасвам` sa dopylneni. Proverena e v brauzyr v dvata si vida.
- **README:** izvestnite ograničenija sa v edin razdel (registyryt na дж/ьо; čuždite imena s шт/йа/йу; imena kato Nadžib pri praviloto za дж); praviloto za я/ю vklüčva „sled й“; opisani sa izklüčenijata (`наджасвам`, `надясно`, `надял се`); v „Programi i komponenti“ zapisite sa dva, ne edin (provereno v registyra); brojat na testovete veče ne se piše na ryka; Node 22+ (komandata za testovete izpolzva šablon, kojto po-starite versii ne razgryštat) i pole `engines` v `package.json`; častite na proekta; licenzyt na rečnika (GNU GPL v2).
- `LICENSE`: beležkata za obhvata e na bylgarski i izbrojava celija kod; dobaven e licenzyt na rečnika. Tekstyt na samija licenz MIT ne e promenän.
- `coord/DECISIONS.md`: beležki kym D-016 (nomerata na prioritetite otpadat, D-054), D-020 (D-029), D-024 (ostava edin PNG fajl), D-050 (`надясно`, pričastijata), D-051 (dvata fajla bez kopie); popylnena e kolonata „Mästo v razrabotkata“ za D-025, D-027, D-028, D-034, D-035, D-041. Tekstyt na rešenijata ne e promenän.
- Drebni: `keyboard/README.md` (fajlyt za HeliBoard e pisan na ryka), `keyboard/dist/…/README.md` (versija i data), `release/README.md` (kyde e `COPYING`), `data/bg_BG/SOURCE.md` (koj čete rečnika), `AGENTS.md` (spisykyt na generiranite fajlove), datata v T-017, brojat na kopijata v T-046 i v dnevnika (62, ne 61).

### Partija 3: tekstyt na razrabotkata i dopylnitelni popravki na pravilata

Faktičeskite konstatacii sa provereni ot nezavisim proverävašt po vynšni iztočnici predi popravkata; iztočnicite sa izbroeni po-dolu.

- **Pravila.** `изюден` (из + юд-, ot `юдя`; Rečnik na bylgarskija ezik) e dejstvitelna granica, kojato lipsvaše: veče `izjuden`. `след-` e sred vynšnite predstavki, za da se piše `следобяд` (razgovorno do knižovnoto `следобед`; 12 upotrebi v izvadkata) kakto `обяд`: `sledobjad`. Za omografa `надял` proverkata pokaza, če `надея се` e otbeläzano v Rečnika na bylgarskija ezik kato ostarälo i dialektno, a `надям` (nadjaždam) e knižovno; v Lajpcigskata izvadka formata ne se srešta nito vednyž. Dvete četenija ne se različavat bez kontekst; zapazeno e izpisvaneto bez granica, a obosnovkata „čestata duma“ e premahnata.
- **`хвърлей`.** V izhodnija rečnik dumata e s grešen flag i toj poražda četiri grešni formi (`хвърлейа`, `хвърлейи`, `хвърлейите`, `хвърлейът`). Latinskijat rečnik veče ja razgryšta kato `славей`: `hvyrlei`, `hvyrleite`, `hvyrleja`, `hvyrlejat` (predi othvyrläše pravilnoto `hvyrleja`). Razpoznatite formi stavat 867 137; statistikata za iztočnika v razrabotkata ne se promenä.
- **P1 i dz.** Principyt „bez digrafi za edinična fonema“ beše zajaven bez ugovorka, a afrikatata /d͡z/ se piše dz. Dobaven e abzac v razdel 9 s čisla ot rečnika: `дз` se srešta v 127 edinici, v 120 ot täh `д` zavyršva predstavka (nadzor, podzemen) i samo v 7 e afrikata; otdelna bukva bi iziskvala pravilo za granica s mnogokratno poveče slučai ot samata fonema. Izklüčenieto e posočeno v rezümeto, v P1 i v zaklüčenieto. Dumata „marginalno“ e zamenena s „rädko“: pyrvičnijat iztočnik (Ternes, Vladimirova-Buhtz 1990) vklüčva /d͡z/ v systava bez takava ocenka.
- **P2.** Kriteriite sa izbroeni usporedno i e kazano izrično, če pri protivorečie rešava po-gornijat: bukva ot pylen nabor može da poluči nova stojnost (ď, ä, ö, ü), ediničen znak s nova stojnost – ne. Tova objasnäva zašto dovodyt „podveždašta stojnost“ važi sreštu ⟦đ⟧ i sreštu otdelna bukva za ⟦щ⟧, no ne i sreštu ď.
- **Hačekyt.** Tvyrdenieto „edinstvenata živa latinica“ beše nevärno: č, š, ž imat i litovskijat, i latvijskijat pravopis (zaeti ot češkija). Tekstyt veče kazva, če naboryt e naj-razprostranenijat i če slavänskite latinici sa izbrani kato naj-blizki; ď e četvyrtijat člen, dobaven po syštoto pravilo.
- **Umlautyt.** Po novija P2 nemskata, estonskata i türkskite latinici sa ravnostojni po prigodnost; rešava blizostta: obrazecyt e gagauzkata latinica (balkanski türkski ezik, obštnost i v Severoiztočna Bylgarija). Tatarskata latinica ot 2013 g. e posočena kato paralel – tä e dopusnata redom s oficialnata kirilica. Premahnat e ostatykyt „ä se priema kato slovaška bukva“.
- **Novi precedenti za št:** srybskata i hyrvatskata latinica (i otpadaneto na ⟦щ⟧ ot srybskata kirilica pri Vuk Karaďič) i bylgarskata sistema, odobrena ot OON prez 1977 g. „Naj-blizkijat precedent“ za rumynskija e „blizyk precedent“.
- **Alternativa ġ.** Maltijskata bukva, kojato beleži točno /d͡ʒ/, se broeše v šriftovata izvadka, no ne beše obsydena; dobavena e s pričinite za othvyrläneto ì (treti diakritičen znak; maltijskijat nabor näma syotvetstvija za ш i ж).
- **Popraveni fakti:** Konstitucionnijat syd na RF ne otmenä tatarskija zakon, a potvyrždava federalnoto iziskvane; zakonyt e objaven za nedejstvašt ot Vyrhovnija syd na Tatarstan na 28.12.2004 g. Stranicata na BTA ne nazovava Vladimir Georgiev – tvyrdenieto „po iniciativa na“ e premahnato. Tatarskoto ç ne e /t͡ʃ/ i sravnenieto „po-široka evropejska upotreba ot č“ e premahnato. Dokumentyt L2/13-225 e na E. Müler i se kazva „Cedillas and commas below, take 2“. Češkoto ⟦věra⟧ e ostaräla forma (dnes ⟦víra⟧); primerite sa ⟦svět⟧ ~ ⟦svät⟧, ⟦tělo⟧ ~ ⟦tälo⟧. V azbukata na Ril, predadena po Duličenko, lipsvat d i h – otbeläzano e. „Bukvi kato ъ“ pri mekostta beše greška (я, ю). Dumi s йа/йу sa „predimno“ čuždi imena (v izvadkata ima i ⟦trojuncija⟧). Čisloto za /d͡ʒ/ broi edinicite, v koito preobrazuvatelät piše ď (575, ne 581). Brojat na bukvite v sobstvenija tekst veče ne vklüčva imenata na zamestitelite.
- **Latinskata versija.** Ruskite zaglavija v literaturata i klüčovete „Baškirskaja/Tatarskaja pisьmennostь“ ostavat na kirilica (predi izlizaha sys smesena pismenost: „pisьmennostь“); bylgarskite beležki („pregledan na …“) sa izvyn skobite i se preobrazuvat ednakvo; literaturata e edin azbučen spisyk po latinskoto izpisvane. Generatoryt spira, ako izvyn ⟦⟧ ostane nepreobrazuvana kirilica.
- Drebni: prepratki kym razdeli, „bukveni syčetanija“ vmesto „digrafi“ za sht, „glasna“ navsäkyde, primeryt ⟦otsystvie⟧ (rečnikova edinica), „osnovnite pravila“ i „sykrateni izrečenija“ pri primernija tekst i figurata, primeryt `наджасквам` (razgovornoto; `наджасвам` e dialektno).

Iztočnici na proverkata (pregledani na 2026-10-11): Rečnik na bylgarskija ezik (ibl.bas.bg/rbe: nadäsno, desen, nadjaždam, podjaždam, razjaždam, otjaždam, objaždam, nadeja se, preda, naďasvam, naďaskvam, ďasam, ďaskam, hvyrlej, izjuden, judä, pustoš, obed); Oficialen pravopisen rečnik (beron.mon.bg: nadäsno, sledobed, hvyrlej); Wikipedia (en): Lithuanian orthography, Latvian orthography, Serbian Cyrillic alphabet, Maltese alphabet, Tatar alphabet, Gagauz people; Wikipedia (ru): Tatarskaja pisьmennostь; Postanovlenie KS RF № 16-P (rulaws.ru); bta.bg/bg/today/4495; UNGEGN, otčet za bylgarskija (arhiiv.eki.ee/wgrs/rom1_bg.htm); registyryt na dokumentite na UTC za 2013 g. (unicode.org/L2/L2013); Internetová jazyková příručka (prirucka.ujc.cas.cz: víra, svět, tělo); CP1252.TXT (unicode.org).

## Proverka

- Testovete sa napisani predi popravkata: sedem ot täh ne minavaha sys starija preobrazuvatel. Sled popravkata `npm test`: 48 ot 48 (i sled partii 2 i 3).
- Partija 3: dvata docx fajla sa pregledani sled generiraneto – näma ostatyci ot ⟦⟧ i ot zamestiteli, näma dumi sys smesena pismenost v latinskata versija; mostrenite stranici sa provereni v brauzyr.
- Mehaničnite proverki ot pregleda: šriftovete, `compare.png`, dvata docx fajla, `.flex`, otčetite i kopijata na latinica se vyzproizveždat bajt po bajt; kontrolnite sumi syvpadat; instaliranata versija 0.3.1 e ednakva s fajlovete v hranilišteto; vgradenite v docx šriftove se razmaskirat i se četat s fontTools; dvete mostreni stranici rabotät v brauzyr (12 šrifta, preobrazuvatelät v dvete posoki, bez greški v konzolata); fizičeskata podredba v `gen_layouts.py` syvpada s `.klc` klaviš po klaviš (49 klaviša).

## Ostava otvoreno

- **Praviloto za дж na granica (D-003) se zadejstva i pri imena i pri glagoli s na-/po-/pre- + дж-.** V Lajpcigskata izvadka praviloto se prilaga 70 pyti; 17 ot täh ne sa granica: `Наджи`, `Наджиб`, `Наджаф`, `Поджо`, `наджапал` i dr. (spisykyt e v `research/letter_freq_report.txt`). Obratimostta ne se narušava, no izpisvaneto e tova, koeto azbukata pazi za /d/ + /ʒ/. Vyzmožni sa dva pytä: ošte izklüčenija v `DJ_STEMS` ili spisyk ot koreni, kakto pri я/ю (živ-, žyn-, žanr- …). Vtorijat promenä vida na praviloto ot D-003, zatova rešenieto e na potrebitelä.
- Instalacionnijat fajl 0.3.1 sydyrža rečnika otpredi tezi popravki; novijat fajl i instaliraneto čakat rešenie na potrebitelä. Pri sledvaštoto kompilirane: v syobštenieto na poslednata stranica mestoimenijata „ѝ“ i „я“ nämat jasen predhodnik (da se napiše „imeto na podredbata“); zapisyt na MSI v „Programi i komponenti“ može da se skrie s `ARPSYSTEMCOMPONENT=1`.
- Podzaglavieto na razrabotkata nazovava dve ot četirite sistemni rešenija (bukvata za /d͡ʒ/ i zamänata na ь); št i я/ю ne sa v nego. Promänata na zaglavie e rešenie na potrebitelä.
- Primernijat tekst ne sydyrža bukvata ü (ю sled syglasna); razrabotkata veče kazva „osnovnite pravila“. Dobaväneto na duma bi promenilo teksta, odobren ot potrebitelä.
- Ne sa provereni po pyrvičen iztočnik: ocenkata na /d͡z/ u Scatton 1993; nomeryt na rešenieto na Vyrhovnija syd na Tatarstan; dali devizyt na Ril e predaden točno (u Duličenko e po-kratyk ot tozi v skaniranoto kopie).
- Prieti bez promäna: `галаобяд` (я sled b vytre v složna duma) se piše `galaobäd`; predupreždenieto na latinskata mostrena stranica e otčasti na kirilica; turski imena na fajlove v stari commit syobštenija sa istoričeski (D-052 se otnasä za sydyržanieto).
