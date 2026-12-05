<!-- Генерирано копие на латиница (Bulgar Latin) от README.md; не редактирай на ръка: npm run build:lat -->

# Bulgar Latin

Predloženie za latinska azbuka za bylgarskija ezik s 30 bukvi, bez digrafi za edinična fonema (s edno izklüčenie: rädkoto /d͡z/ ostava `dz`) i obratima kym kirilicata. Obratimostta važi za syvremenen bylgarski tekst, normaliziran do NFC. Izvestni ograničenija (vž. [Izvestni ograničenija](#izvestni-ograničenija)): tyj kato `дж` i `ьо` se sveždat do edna latinska bukva (`ď`, `ö`), nezavisimijat registyr na vtorata kirilska bukva ne se zapazva; v običaen tekst (dumi izcälo s malki bukvi, s glavna pyrva bukva ili izcälo s glavni) tova se projaväva samo pri samostojatelnite formi `ДЖ`/`ЬО`. 78 238-te dumi ot rečnika Hunspell `bg_BG` se proverävat s test v tri registyra (`test/dictionary-roundtrip.test.js`). Proektyt vklüčva dvuposočen preobrazuvatel, šriftovo semejstvo, koeto izčertava bukvata `ď` s nacionalen glif, razrabotka, kojato izlaga naučnata obosnovka na azbukata, klaviaturni podredbi, pravopisen rečnik i instalacionen fajl za Windows. Čuždite imena s `шт`, `йа` ili `йу` (`Кшиштоф`, `Кайафа`) se vryštat kato `щ`, `я`, `ю` (vž. razdel 12 na razrabotkata).

```
A B V G D Ď E Ž Z I J K L M N O P R S T U F H C Č Š Y Ö Ü Ä
```

## Syštnost na azbukata

- **30 bukvi, dva znaka.** Näma drugi diakritični znaci osven hačeka i umlauta; `щ` se piše s dve bukvi (`št`).
- **Semejstvo na hačeka:** `č š ž ď`. Hačekyt prevryšta bukvata v nejnoto zadvenečno syotvetstvie. `ď` = `дж` /d͡ʒ/ i obrazuva s `č` ogledalna dvojka bezzvučna–zvučna.
- **Semejstvo na umlauta:** `ä ö ü`. Dvete točki pokazvat edinstveno mekostta na predhodnata syglasna: `няма` → `näma`, `дюля` → `dülä`, `синьо` → `sinö`.
- **`я` i `ю` se pišat spored pozicijata (D-049).** Sled syglasna sa edna bukva, `ä`, `ü`, kojato beleži glasnata i mekostta na syglasnata pred neja. V načaloto na dumata, sled glasna i sled `й` sa dva zvuka: `ja`, `ju` (`ябълка` → `jabylka`, `София` → `Sofija`, `юли` → `juli`, `майя` → `majja`). Tova e syotvetstvieto za `а` i `у` na kirilskoto razgraničenie `ьо`/`йо`. V obratnata posoka `ja` → `я`, `ju` → `ю`; v rečnika näma posledovatelnosti `йа` i `йу`. `йа`/`йу` v čuždi imena (`Кайафа`) sa izvestno ograničenie. Starijat pravopis (`äbylka`) se priema na vhoda. `я`/`ю` v načaloto na korena sled predstavka po ugovorka syšto se pišat `ja`/`ju` (D-050; praviloto beleži morfemnata granica i ne e tvyrdenie za izgovora); syštoto važi za vtorata systavka na složna duma, kogato pyrvata zavyršva na `-о`/`-е` ili e `полу-`, `гала-` (`самоизява` → `samoizjava`, `волеизявление` → `voleizjavlenie`, D-062): `обява` → `objava`, `изясня` → `izjasnä`; pri `надявам` → `nadävam` i `надясно` → `nadäsno` (na + däsno) obače näma granica. Praviloto se opira na spisyk s predstavki i koreni, a syvpadenijata mu v rečnika sa fiksirani s test; pričastija kato `предял` i `заразял` (ot `преда`, `заразя`) sa izklüčenija i se pišat s `ä`.
- **`щ` = `št`.** `щ` ne e otdelna fonema, a posledovatelnostta `ш`+`т`; piše se s dve bukvi po rumynskija model `șt` i ne dobavä bukva kym azbukata (30 bukvi). V obratnata posoka `št` po podrazbirane e `щ`; izklüčenijata sa v spisyk: syštestvitelno ot ženski rod, zavyršvašto na `ш`, + `-та` (`пустошта`) i zaemkite `хаштаг`, `хештаг` (D-061). `шт` v čuždi imena (`Кшиштоф`), v zaemki izvyn spisyka i v razgovorni formi (`наште`) e izvestno ograničenie. Starite `ş`/`ș` se priemat na vhoda kato `щ`.
- **`y` = `ъ` /ɤ/.** Osnovna latinska bukva, opira se na polskata i belaruskata latinska norma.
- **Granica meždu predstavka i koren (D-057):** `над-/под-/пред-` + koren na `ж-` ot spisyka (`жив-`, `жън-`, `жанр-`) sa dva otdelni zvuka i se pišat `d+ž`: `надживея` → `nadživeja`, `поджанр` → `podžanr`. Vsäko drugo `дж` e edna fonema i se piše `ď`: `джудже` → `ďuďe`, `наджасквам` (na + ďaskam) → `naďaskvam`, `Наджиб` → `Naďib`.

## Papki

| Pyt | Sydyržanie |
|---|---|
| `src/translit.js` | Dvuposočen preobrazuvatel. Raboti v Node i v brauzyr. |
| `src/cli.js` | Instrument za komandnija red |
| `test/` | Testove: preobrazuvatel, komanden red, razrabotka (dvuposočno preobrazuvane na vsäka kirilska duma ot izhodnija ì fajl), rečnik |
| `gen_thesis.js` | Generira razrabotkata na kirilica i na latinica v papkata `docs/` |
| `gen_latin_keep.js` | Vpisva v preobrazuvatelä spisyka na latinskite dumi, koito se pazät pri vryštane (`research/latin_keep.json`) |
| `gen_spell.js`, `gen_wordlist.js` | Generirat pravopisnija rečnik (Hunspell) i spisyka s dumi v `data/bg_Latn/` |
| `gen_latn_docs.js` | Generira kopijata na latinica na dokumentite (`*.lat.md`, `specimen.lat.html`) |
| `build_fonts.py` | Generira ot izhodnite fajlove na DejaVu šriftovo semejstvo s 12 stila v papkata `fonts/` |
| `render_compare.py` | Sravnäva vsički stilove v izobraženieto `compare.png` |
| `specimen.html` | Mostra na šrifta, preobrazuvatel na živo, tablica na bukvite i pravopisno rykovodstvo |
| `keyboard/` | Klaviaturni podredbi: Windows (`.klc`, paket na MSKLC), Linux (XKB), macOS (`.keylayout`), Android (HeliBoard, FUTO, FlorisBoard, AnySoftKeyboard); generator `gen_layouts.py`; rykovodstvo po platformi `keyboard/README.md` |
| `docs/` | Generirani dokumenti na razrabotkata |
| `release/` | Instalacionnite paketi: Windows (`BulgarLatin-Setup-0.3.4.exe`, Inno Setup; izhoden fajl v `keyboard/installer/`), Linux (`bulgar-latin_0.3.4_all.deb`, `bulgar-latin-0.3.4-1.noarch.rpm`), macOS (`BulgarLatin-0.3.4.dmg`) i Android (`BulgarLatin-AnySoftKeyboard-0.3.4.apk`, ezikov paket za AnySoftKeyboard); kontrolni sumi v `SHA256SUMS.txt` |
| `packaging/` | Generatorite na paketite za Linux i macOS (`build_packages.py`) i na APK za AnySoftKeyboard (`build_apk.py`, `apk/`) i rykovodstvata, koito vlizat v täh |
| `data/bg_BG/` | Rečnik Hunspell `bg_BG` (GPL v2); za testa za dvuposočno preobrazuvane i za korpusnite prebrojavanija |
| `data/bg_Latn/` | Syštijat rečnik, izpisan na Bulgar Latin (GPL v2): spisyk s dumi (78 238 dumi; `npm run build:wordlist`) i pravopisen rečnik za Hunspell `hunspell/bg_Latn.dic` + `.aff` (867 137 slovoformi; `npm run build:spell`). Vž. `data/bg_Latn/SOURCE.md` |
| `research/` | Skriptove, dokladi i vizualni dokazatelstva v podkrepa na rešenijata |
| `coord/` | Koordinacija meždu agentite: zadači, rešenija, dnevnik, INBOX |
| `dejavu-fonts-ttf-2.37/` | Izhodnite šriftove DejaVu, ot koito se generira semejstvoto (licenz v `fonts/LICENSE-DejaVu.txt`) |
| `requirements.txt`, `package.json` | Zavisimosti za Python (`fonttools`, `pillow`, `brotli`) i za Node (`docx`, `jszip`) |
| `LICENSE` | Licenzyt MIT za koda |

## Upotreba

Za instalirane na zavisimostite:

```bash
npm install
```

Za izpylnenie na testovete:

```bash
npm test
```

Za preobrazuvane na tekst. Posokata po podrazbirane e ot kirilica kym latinica, `--cyr` e obratnata posoka:

```bash
node src/cli.js "Джуджето надживя джоба си."
```

```bash
echo "Ďuďeto nadživä ďoba si." | node src/cli.js --cyr
```

Primerite sa za bash i PowerShell 7. V Windows PowerShell 5.1 kanalyt podava teksta v drugo kodirane i izhodyt e
nečetim; predi tova zadajte `$OutputEncoding = [Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)`
(syštoto piše `node src/cli.js --help`). Vhod, kojto ne e UTF-8, e greška s kod na izhod 3.

### Versii

Izdanieto nosi edin nomer – tozi na instalacionnija fajl i na `package.json` (sega 0.3.4). Šriftovete imat
sobstven nomer v tablicata s imenata („Bulgar Latin 1.1“, sled versijata na DejaVu 2.37), a paketyt na klaviaturnata
podredba za Windows – nomera, kojto mu dava MSKLC.

### Izvestni ograničenija

Tyj kato `дж` i `ьо` se sveždat ot dve kirilski bukvi do edna latinska (`ď`, `ö`),
nezavisimijat registyr na vtorata kirilska bukva ne može da se prenese. V obratnata posoka registyryt
na vtorata bukva se izvežda ot sysedite: glavna v kontekst izcälo s glavni bukvi (`ДЖОБ` → `ĎOB` →
`ДЖОБ`), v protiven slučaj malka (`Джоб` → `Ďob` → `Джоб`). V običaen tekst tova pravilo
se narušava samo pri samostojatelno izpisanite formi `ДЖ` i `ЬО`: `ДЖ` → `Ď` → `Дж`,
`ЬО` → `Ö` → `Ьо`. Smesenijat registyr syšto ne se zapazva: `дЖ` → `ď` →
`дж`, `ьО` → `ö` → `ьо`, `аДЖа` → `aĎa` → `аДжа`. Rečnikovijat test (78 238 dumi,
tri registyra) pokazva, če tova ograničenie ne se projaväva v običaen tekst.

Čuždite imena s `шт`, `йа` ili `йу` (`Кшиштоф`, `Кайафа`), kakto i zaemki i razgovorni formi s `шт` izvyn spisyka na izklüčenijata, ne se vryštat: v obratnata posoka `št`, `ja`, `ju` vinagi davat
`щ`, `я`, `ю`. Praviloto za `дж` na granica poznava samo izbroenite koreni; duma s drug koren na `ж-` sled `над-/под-/пред-`
bi se izpisala s `ď`, dokato korenyt ne byde dobaven (obratimostta se zapazva).

Obratimostta se otnasä do kirilskite dumi. Latinica v samija kirilski tekst – rimski cifri, označenija na merni
edinici, sykraštenija, imena, adresi – minava nepromenena kym latinicata. Pri vryštane (D-064) po podrazbirane ostava na latinica
samo duma, kojato nikoja kirilska duma ne može da dade: s bukva `q`, `w` ili `x` i rimsko čislo s `X`. Vsičko drugo se
čete kato bylgarski tekst (`IT` → `ИТ`, `km` → `км`, `II` → `ИИ`), zaštoto pravopisyt dopuska i dvete pismenosti; taka nito
edna kirilska duma ne se gubi. Za pylno vryštane ima markirovka: `node src/cli.js --mark` (ili
`toLatin(текст, { markLatin: true })`) ogražda vmyknatata latinica s `⟦ ⟧`, a `--cyr` pazi ogradenoto i maha skobite.
Razširen režim po izbor: `--cyr --keep-latin` (ili `toCyrillic(текст, { keepLatin: "extended" })`) pazi i rimskite
`II`, `III`, `IV`, `VII`, `VIII` i dumite ot spisyka `LATIN_KEEP` (`research/latin_keep.py`, `node gen_latin_keep.js`).
Tova e evristika: kirilska duma sys syštija latinski vid (`ИВ`, `Целсиус`) togava ostava na latinica.
`keepLatin: false` izklüčva i sigurnite pravila, `latinWords` dobavä dumi.

Kirilskite bukvi izvyn syvremennata bylgarska azbuka (`ы`, `э`, `ѣ`, `ѫ`, `ґ`, `є`
i dr.) ne se preobrazuvat, a preminavat nepromeneni; `ь` izvyn `ьо` syšto se zapazva i
preobrazuvatelät izdava predupreždenie. Zatova tvyrdenieto za obratimost e ograničeno do
syvremenen bylgarski tekst, normaliziran do NFC.

Za povtorno generirane na razrabotkata (nužni sa i Python s `fonttools`: podmnožestvoto na šrifta se vgražda v DOCX):

```bash
npm run build:docs
```

Za povtorno generirane na šriftovete sa nužni Python i paketite ot `requirements.txt`
(`fonttools`, `pillow`, `brotli`):

```bash
pip install -r requirements.txt
```

Komandata generira osven 12-te TTF fajla i 12 WOFF2 fajla za ueb:

```bash
npm run build:fonts
```

Mostrenata stranica zarežda šriftovete s otnositelni pytišta, zatova träbva da se otvarä prez lokalen syrvyr:

```bash
python -m http.server 8765
```

Sled tova otvorete v brauzyra adresa `http://localhost:8765/specimen.html`.

## Edinen instalacionen fajl (Windows)

`release/BulgarLatin-Setup-0.3.4.exe` kopira i pravopisnija rečnik v `C:\ProgramData\BulgarLatin\hunspell\` (ne promenä nastrojki; za upotrebata vž. `README.txt` tam). Osven tova instalira 12-te šrifta za cälata sistema i sled tova tiho instalira
MSI paketa na klaviaturnata podredba; v „Programi i komponenti“ se pojavävat dva zapisa – „Bulgar Latin (šriftove, klaviatura i rečnik)“ (pri anglijski interfejs na Windows: „Bulgar Latin (fonts, keyboard and dictionary)“) i „Bulgar Latin - BG Phonetic“ (samata podredba); premahvaneto na pyrvija premahva i vtorija. Izhodnijat skript
`keyboard/installer/BulgarLatin.iss` se kompilira s Inno Setup 6. Paketyt ne e podpisan (vyzmožno e predupreždenie
ot SmartScreen); kontrolnata suma e v `release/SHA256SUMS.txt`. Sled instaliraneto izlezte ot profila si i vlezte otnovo.
Hranilišteto e publikuvano na https://github.com/HarkTu/bulgar-latin; fajlyt i kontrolnata suma sa i v izdanieto `v0.3.4` tam (https://github.com/HarkTu/bulgar-latin/releases/tag/v0.3.4).

## Paketi za Linux i macOS

`release/bulgar-latin_0.3.4_all.deb` (Debian, Ubuntu) i `release/bulgar-latin-0.3.4-1.noarch.rpm` (Fedora, openSUSE) instalirat 12-te šrifta,
podredbata XKB (`/usr/share/X11/xkb/symbols/bglatin`, opisanie za libxkbcommon v `/etc/xkb/rules/evdev.xml`) i rečnika za Hunspell
(`/usr/share/hunspell/bg_Latn.*`). Paketyt ne promenä sistemnija registyr na XKB; za da se pojavi podredbata v nastrojkite na sredata,
se puska vednyž `sudo sh /usr/share/bulgar-latin/register-xkb.sh`. Rykovodstvoto e v `/usr/share/doc/bulgar-latin/README.txt`.
`release/BulgarLatin-0.3.4.dmg` sydyrža šriftovete, fajla `.keylayout`, rečnika i skripta `install.command`, kojto gi kopira v
`~/Library` na tekuštija potrebitel; rykovodstvoto e v obraza (`README.txt`). Paketite se sglobävat s `python3 packaging/build_packages.py`
na Linux (vž. `packaging/README.md`) i ne sa izprobvani na mašina s Linux ili Mac.

## Ezikov paket za AnySoftKeyboard (Android)

`release/BulgarLatin-AnySoftKeyboard-0.3.4.apk` e priloženie bez ekran: AnySoftKeyboard go otkriva i pokazva podredbata
„Bulgar Latin – BG Phonetic“ v spisyka si. Instalirane: razrešete instaliraneto ot tozi iztočnik, otvorete fajla na telefona, posle v
AnySoftKeyboard → Languages (Ezici) → vklüčete podredbata. Paketyt e podpisan sys samopodpisan klüč (ne e v Play Store); Play Protect može
da poiska potvyrždenie. Rečnik za AnySoftKeyboard näma (rečnikyt Hunspell ne e v negovija format). Sglobäva se s
`python3 packaging/build_apk.py` na Linux/WSL bez Gradle (aapt2, javac, d8, zipalign, apksigner; vž. `packaging/README.md`) i ne e
izprobvan na ustrojstvo.

## Klaviaturna podredba za Windows

Osnovnata podredba `keyboard/bulgar-latin-bgph.klc` sledva razpoloženieto na Windows **Bulgarian (Phonetic
Traditional)**: vsäka bukva na Bulgar Latin e na običajnija fizičeski klaviš na
syotvetnata ì kirilska bukva. Naprimer pozicijata `Q` dava `я → ä`, pozicijata `Y` —
`ъ → y`, pozicijata `V` — `ж → ž`, a pozicijata `[` — `ш → š`.

| Specialna bukva | Klaviš | Obosnovka |
|---|---|---|
| `ä`, `v`, `ž`, `ö` | `Q`, `W`, `V`, `X` | Syotvetno fonetičnite `я`, `в`, `ж`, `ь` |
| `š`, `ü` | `[`, `]` | Na mästoto na fonetičnoto `ш`; `ю` e premesteno s edin klaviš nalävo, taka če `p š ü` sa sysedni (D-046) |
| `št` | `[`, posle `T` | `щ` ne e otdelna bukva v azbukata; piše se s dva klaviša (D-042, D-043) |
| `ď` | `;` | `дж`; direktna pozicija blizo do klaviša D |
| `č` | `'` | Vyv fonetičnata podredba `ч` e na klaviša `` ` ``, no po D-026 na cifrovija red näma bukvi; `'` e naj-blizkijat svoboden klaviš do bukvite (D-048) |
| `ì` | `AltGr+I` | `ѝ`, izvyn azbukata; `и/ѝ` sa v edno klavišno semejstvo |
| Točka i zapetaja, dvoetočie, vyprositelen znak | Shift+`,`, Shift+`.`, Shift+`/` | `;` `:` `?`; zapetajata, točkata i `/` sa na sobstvenite si klaviši |
| Apostrof i kavički | klavišyt neposredstveno vdäsno ot bukvite (`\` pri amerikanski tip, do `č` pri evropejski tip) | `'`, s Shift `"`; s AltGr gravis i `~` (D-048) |
| Skobi | klavišyt vlävo ot 1 | `[`, s Shift `]`, s AltGr `{`, s AltGr+Shift `}` (D-047, D-048) |
| Po-malko, po-golämo | pri evropejski tip klavišyt vlävo ot Z; na vsäka klaviatura AltGr+`,` i AltGr+`.` | `<` `>`; s AltGr dopylnitelnijat klaviš dava obratna naklonena čerta i vertikalna čerta (D-048) |
| Simvoli (AltGr) | `AltGr+3/6/7`, `AltGr+-/=` | `# ^ &`, obratna naklonena čerta i vertikalna čerta |
| Bylgarski kavički i tire | `AltGr+Shift+,` `AltGr+Shift+.` `AltGr+Shift+-` | `„` `“` `–` (D-047) |

Lipsvaštite v azbukata `q`, `w` i `x` ne se izveždat; tezi fizičeski pozicii se izpolzvat syotvetno
za `ä`, `v` i `ö`.

Za kompilirane i instalirane:

1. Instalirajte Microsoft Keyboard Layout Creator 1.4.
2. Otvorete fajla `keyboard/bulgar-latin-bgph.klc` s **File → Load Source File**.
3. Proverete podredbata s **Project → Validate Layout**.
4. Generirajte instalacionnija paket s **Project → Build DLL and Setup Package**.
5. V generiranata papka startirajte `setup.exe` ili paketa `.msi`, podhodäšt za
   operacionnata vi sistema; sled tova izberete podredbata **Bulgar Latin - BG Phonetic**
   ot nastrojkite za ezik/klaviatura na Windows.

Kompiliranijat instalacionen paket e v `keyboard/dist/bulgar-latin-bgph/`
(`setup.exe`, `BLBGPH_amd64.msi`, `BLBGPH_i386.msi`, `SHA256SUMS.txt`; generiran s MSKLC 1.4
na 2026-10-11, sled D-048). Gornite stypki sa za tezi, koito iskat da generirat paketa otnovo.

Izhodnite fajlove `.klc` sa vyv format UTF-16 LE s BOM i CRLF za syvmestimost s grafičnija interfejs
na MSKLC. Git syhranäva tezi fajlove, bez da prilaga tekstovo preobrazuvane.

## Android (HeliBoard)

`keyboard/android/heliboard/bulgar-latin-bgph.txt` e osnovnata triredova podredba na
Bulgar Latin za HeliBoard. Podredbata za Android sledva navika ot bylgarskata fonetična podredba na Gboard;
zatova mästoto na näkoi bukvi kato `š`, `ü` i `č` syznatelno se različava ot podredbata
za Windows. `ì` se izbira s prodylžitelno natiskane na klaviša `i`;
cifrovijat red ne e vgraden vyv fajla i se vklüčva ot nastrojkite na HeliBoard.

Za instalirane (provereno s aktualnija format na podredbite v stabilnata versija HeliBoard 4.1):

1. Kopirajte fajla `bulgar-latin-bgph.txt` na telefona.
2. V HeliBoard otidete v **Nastrojki → Ezici i podredbi**; ako opcijata za izpolzvane na
   sistemnite ezici e vklüčena, izklüčete ja.
3. Dokosnete ezika, kojto šte izpolzvate, izberete butona `+` do **Podredba** i
   importirajte fajla črez **Dobaväne na personalizirana podredba / zareždane ot fajl**.
4. Dajte imeto **Bulgar Latin BG Phonetic** i izberete podredbata. Po želanie vklüčete
   otdelno cifrovija red ot predpočitanijata na HeliBoard.

Fajlyt izpolzva prostija tekstov format na HeliBoard: vseki red e edin klaviš, a praznijat red
započva sledvaštija red na klaviaturata. Shift syzdava glavnite formi avtomatično; vtorata stojnost v reda
`i ì` e variantyt pri prodylžitelno natiskane. Tyj kato v tova hranilište näma emulator na Android
ili fizičeska instalacija na HeliBoard, vizualna proverka na ustrojstvo ne e
pravena.

## Matrica na poddryžkata

| Komponent | Systojanie | Proverka |
|---|---|---|
| Preobrazuvatel | Node 22+ (vgraden izpylnitel na testove), brauzyr (UMD), CLI | avtomatični testove (`npm test`): dvuposočno preobrazuvane na 78 238 dumi v tri registyra i na vsičkite 867 136 slovoformi na rečnika (s edno zapisano izklüčenie: grešnata forma `хвърлейа` v izhodnija rečnik) |
| Šriftove | 12 stila, TTF i WOFF2; podmnožestvo, vgradeno v DOCX | proverka na imenata i glifovete, `compare.png`, mostrena stranica |
| Klaviatura za Windows | izhoden fajl `.klc`, paket na MSKLC (`keyboard/dist/`) i edinen instalacionen fajl (`release/`) | kompilirana s MSKLC 1.4 (2026-10-11, sled D-048); edinnijat instalacionen fajl 0.3.4 e instaliran tiho na mašinata na razrabotčika na 2026-10-12 (provereni sa zapisyt v registyra i fajlovete); proba s klavišite sled D-048 ne e zapisana |
| Klaviatura za Android | HeliBoard, FUTO, FlorisBoard (.flex), AnySoftKeyboard (XML na podredbata i APK na ezikovija paket, `release/BulgarLatin-AnySoftKeyboard-0.3.4.apk`) | formatite sa provereni po dokumentacijata na upstream; ne e izprobvano na ustrojstvo. Gboard, SwiftKey, Typewise ne priemat personalizirana podredba |
| Klaviatura za Linux | XKB symbols (`keyboard/linux/xkb/bglatin`); v paketite deb i rpm | generirana; fajlyt ot paketa se kompilira s `xkbcomp` (proverka: `packaging/`); ne e izprobvana na mašina s Linux |
| Klaviatura za macOS | `.keylayout` (format na Ukelele); v obraza dmg | generirana; ne e izprobvana na Mac |
| Klaviatura za iOS | näma | sistemata ne priema personalizirana podredba; vyzmožno e samo s klaviaturno priloženie ot App Store |
| Pravopisen rečnik | Hunspell: `data/bg_Latn/hunspell/` (867 137 slovoformi) | izpitan v Notepad++ (DSpellCheck), Floorp i Zen; vklüčen v paketite za Windows, Linux i macOS |
| Podreždane (collation), prenasäne na srički | näma | — |

### Kakvo ne e provereno

Tova izdanie ne e preminalo slednite proverki i te sa uslovie, a ne svyršena rabota: podredbite za macOS, Linux i Android
ne sa izprobvani na ustrojstvo (za Linux e provereno samo kompiliraneto); paketite deb, rpm i dmg ne sa instalirani na mašina
s Linux ili Mac, a APK za AnySoftKeyboard – na telefon (provereno e samo sydyržanieto im); näma proba na Windows na ARM64 i na nadgraždane
vyrhu po-stara instalacija; näma proba s klavišite na Windows sled D-048; tekstyt na razrabotkata i na dokumentite ne e
redaktiran ot nositel na bylgarski ezik; četimostta i priemlivostta na azbukata ne sa izsledvani s potrebiteli.

## Rabota s agenti s izkustven intelekt

V tova hranilište rabotät dva agenta, Claude Code i Codex (D-059; meždu 2026-10-10 i 2026-10-12 Codex beše otteglen, D-039). Obštite pravila sa vyv fajla `AGENTS.md`. Zadačite, rešenijata i beležkite za predavane sa v papkata `coord/`. Rykovodstvoto za instalirane na paketa za Windows e vyv fajla `release/README.md`; `coord/SETUP.md` e rykovodstvoto za rabotata s dva agenta; za rolite e merodaven `coord/PROTOCOL.md` (D-032).

## Pri rabota po razrabotkata

Dokumentite na razrabotkata se generirat ot bylgarskija izhoden tekst v `gen_thesis.js`. Redakciite, napraveni v Word, se gubät pri sledvaštoto generirane, zatova trajnite promeni träbva da se vnasät v skripta. V izhodnija fajl tekstyt meždu `⟦...⟧` ostava na kirilica i vyv versijata na latinica. Tozi znak se izpolzva za primeri s bukvi i dumi.

## Licenz

Kodyt (preobrazuvatelät, generatorite, skriptovete, testovete, mostrenata stranica) se razprostranäva s licenza MIT; tekstyt mu e vyv fajla `LICENSE`. Rečnikyt v `data/bg_BG/` i proizvodnite mu v `data/bg_Latn/` sa s licenz GNU GPL v2 (`data/bg_BG/COPYING`, `data/bg_Latn/COPYING`). Tekstyt na razrabotkata (bylgarskoto sydyržanie v `gen_thesis.js` i dokumentite v `docs/`) e s licenz Creative Commons Attribution 4.0 (CC BY 4.0). Šriftovete sa proizvodni na šriftovete DejaVu i sa podčineni na licenza Bitstream Vera / DejaVu; tekstyt mu e vyv fajla `fonts/LICENSE-DejaVu.txt`. Tozi licenz iziskva promenenite šriftove da se razprostranävat pod ime, koeto ne sydyrža „Bitstream“ ili „Vera“. Zatova imeto na semejstvoto e „Bulgar Latin“.

## Ezik na hranilišteto

Vsički dokumenti, zapisi, komentari i syobštenija sa na bylgarski na kirilica (D-051). Do vseki Markdown dokument stoi generirano kopie na latinica, v azbukata Bulgar Latin: `README.lat.md`, `coord/DECISIONS.lat.md` i t.n. (bez kopie sa samo šablonyt na zadačite i `README.md` v `keyboard/dist/`). Kopijata se generirat sys skripta `gen_latn_docs.js` i ne se redaktirat na ryka:

```bash
npm run build:lat
```
