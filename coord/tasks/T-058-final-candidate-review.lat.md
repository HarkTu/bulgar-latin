---
id: T-058
title: Pregled za finalna versija: konstatacii
status: done
owner: claude
suggested: claude
files: [gen_thesis.js, docs/*.docx, src/translit.js, test/*.test.js, research/letter_freq.*, research/trifonov2010_table1.csv, research/corpus-candidates.md, data/bg_Latn/*, build_fonts.py, fonts/*, compare.png, keyboard/installer/BulgarLatin.iss, release/*, README.md, keyboard/README.md, coord/DECISIONS.md]
created: 2026-10-12
updated: 2026-10-12
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-058-final-candidate-review.md; не редактирай на ръка: npm run build:lat -->

## Cel

Vypros na potrebitelä (2026-10-12, dumi (prevod ot turski): „možeš li da narečeš segašnoto systojanie na proekta kandidat za finalna versija?“ i „napravi ošte edin kratyk krystosan pregled za syglasuvanost, kojto obhvašta i šestte zadači“). Napraveni sa dva pregleda samo s četene: (1) šest nezavisimi pregleda po izmerenija – logika na razrabotkata, vraždeben recenzent, kod sreštu opisanija, opit da se sčupi preobrazuvatelät, gotovite produkti, zapisite – i kritik na pylnotata; (2) prosledävane na posledicite ot T-051 – T-057 zadača po zadača. Vsäka konstatacija e proverena ot vtori, nezavisim pregleždašt, kojto se opitva da ja oprovergae. Tozi fajl zapisva potvyrdenite konstatacii; ništo ne e popraväno.

**Otgovor:** ošte ne. Blokirašta greška näma i jadroto e zdravo, no šestte točki v razdel A träbva da se zatvorät, predi systojanieto da se nareče kandidat za finalna versija.

**Očakva se:** potrebitelät da reši dali i koi točki da se izpylnät i da vzeme rešenijata ot razdel B. Zatova zadačata e `blocked`.

## Kriterii za priemane

- [x] Razdel A e zatvoren (popraveno ili prieto s rešenie na potrebitelä).
- [x] Rešenijata ot razdel B sa vzeti i zapisani v `coord/DECISIONS.md`.
- [x] Razdeli V i G sa popraveni ili izrično otloženi.
- [x] `npm test` minava; generiranite fajlove sa porodeni otnovo.

## Konstatacii

### A. Syštestveni (šest)

1. **Formulirovkata na P1 i „edna-edinstvena stojnost“.** P1 kazva „vsäka fonema se beleži s edna bukva“, a razdel 7 – če trite bukvi s umlaut imat edna-edinstvena stojnost. Syštijat iztočnik, kojto razdel 7 citira (OPRBE 2012, t. 1.2 i 1.3.3 – 1.3.5), kazva, če ⟦a⟧ i ⟦я⟧ beležat i [ъ] pod udarenie v glagolni okončanija i v kratkata členna forma (⟦četa⟧, ⟦blagodarä⟧, ⟦denä⟧, ⟦broja⟧). Azbukata predava kirilskija pravopis, a ne fonemite: `četa`, `blagodarä`, `denä`, `broja`. Tova nikyde ne e kazano. Mästo: `gen_thesis.js`, P1, tablicata v razdel 4, razdel 7. Predloženie: P1 da stane „nikoja fonema ne se piše s dve bukvi“; nov abzac, če `a`, `ä`, `ja` nasledävat ot kirilicata i tova četene, i zašto (obratimost).
2. **„Edinstvenijat bylgarski slučaj na ш + т“.** Razdeli 8 i 12 i `README.md` tvyrdät, če izvyn členuvanite syštestvitelni na ⟦-ш⟧ poredicata se srešta samo v čuždi imena. Sobstvenijat korpusen spisyk na proekta sydyrža ⟦haštag⟧, ⟦haštagovete⟧, ⟦heštaga⟧ (i razgovornite ⟦našte⟧, ⟦vašta⟧); preobrazuvatelät gi vryšta kato ⟦haštag⟧. Predloženie: viž B2.
3. **Latinica v kirilski tekst ne se vryšta i tova ne e opisano.** Rimski cifri, merni edinici, sykraštenija, adresi: pri vryštane latinskite bukvi se četat kato bylgarski – v rimskoto čislo za dvadeset i pyrvi vek poslednata latinska bukva stava kirilska, označenieto za kilometyr i sykraštenieto na meždunarodnata organizacija po standartizacija izlizat s kirilski bukvi. V Lajpcigskata izvadka tova zasäga 7,80 % ot izrečenijata sreštu 0,03 % za vsički opisani ograničenija zaedno. Razdel 12 kazva „vseki syvremenen bylgarski tekst“, a `README.md` opisva testa na razrabotkata kato dvuposočno preobrazuvane „na celija ì tekst“ (testyt proveräva otdelnite kirilski dumi). Predloženie: viž B1.
4. **Stranicite v pozovavanijata.** Ot pet svereni pyrvoiztočnika četiri sa s grešna stranica ili beležka (sedem mesta): Trifonov 2010 – 72, ne 71; Ivanov, Skordev, Dobrev 2010 – 123 za bukvite i 121 – 125 za godinite; Duličenko 2002 – 204 i 205, ne 203 i 204; Nomachi 2016 – bel. 15 na s. 185, ne bel. 16. Syštoto v `research/trifonov2010_table1.csv` i `research/corpus-candidates.md`. Ostanalite pozovavanija sys stranica (Scatton, Maslov, Kostadinova, Blažev, Mladenova, Arutünova, Marinov i Vasileva) ne sa svereni s pyrvičnija tekst.
5. **Podredbata za macOS.** Cifrovijat blok i strelkite ne sa opisani vyv fajla i ne izveždat ništo; sykraštenijata s Command sledvat bukvite, a ne klavišite (Command + klaviš V ne postavä). Pri klaviatura ISO dvata klaviša za skobite i za znacite „po-malko“ i „po-golämo“ sa razmeneni sprämo Windows i sprämo `keyboard/README.md`. Izvodyt e ot fajla i ot dokumentacijata na Apple, ne ot proba na Mac. Mästo: `keyboard/gen_layouts.py`.
6. **Rešenijata sreštu razrabotkata.** D-058, t. 2 kazva, če bukvite s umlaut se obosnovavat „ne sys zvukova razlika“; razdel 7 sled T-055 pravi obratnoto. D-050 kazva, če tvyrdenieto za zvuka „ne e provereno“; veče e provereno i iztočnicite se razminavat. `README.md` (red 14), imeto na edin test i dva komentara tvyrdät, če ⟦я⟧/⟦ю⟧ sled predstavka „sa dva zvuka“; razrabotkata izrično ne go tvyrdi. Viž B3.

### B. Očakvat rešenie na potrebitelä

1. **Latinskite vmykvanija (A3):** samo da se opišat kato ograničenie, ili da se dobavi mehanizym za zapazvane (markirovka, opcija, predupreždenie v komandnija red).
2. **⟦haštag⟧ (A2):** osnovata da vleze v spisyka na izklüčenijata, ili zaemkite i razgovornite formi da se pričislät izrično kym izvestnoto ograničenie.
3. **Zapis v `DECISIONS.md` (A6):** beležka kym D-058 i D-050 ili novo rešenie s dumite na potrebitelä ot T-055.
4. **Složni dumi:** praviloto za granicata ne se prilaga sled pyrva systavka – ⟦izjava⟧ → `izjava`, no ⟦samoizjava⟧ → `samoizäva`, ⟦voleizjavlenie⟧ → `voleizävlenie` (šest rečnikovi edinici; 36 upotrebi v izvadkata). Ili systavkite ⟦samo-⟧, ⟦vole-⟧, ⟦novo-⟧, ⟦polu-⟧ vlizat v praviloto, ili izklüčenieto se opisva.
5. **⟦nadjala⟧ i ⟦podjala⟧** sa i formi na ⟦nadälam⟧ i ⟦podälam⟧, koito ne sa granica: `nadälam`, no `nadjala`. Da se opiše li, ili da se izbere drugo izpisvane.
6. **Bukvata ď** e po-visoka ot objavenata visočina na šrifta vyv vsičkite 12 stila i v programi, koito režat po reda, vyrhyt na hačeka se podräzva. Popravkata označava novi šriftove i nov instalacionen fajl; instalatoryt osven tova ne podmenä veče instalirani šriftove.
7. **Nomer na versijata** (1.0.0, 0.3.3, „Bulgar Latin 1.0“, 0.2.0), **avtor, zaglavie i ezik v svojstvata na docx** (sega bez ime), **adres na hranilišteto**, kym koeto prepraštat razrabotkata i ukazanijata kym rečnika.
8. **Nerešeni nešta bez sobstvena zadača:** pročit ot nositel na ezika, proba s klavišite na Windows sled D-048, paketi za LibreOffice i Firefox, publikuvane.

### V. Po-malki, po sydyržanie

- Razdel 2 ne spomenava dejstvitelnite predloženija i sporove za latinizacija (anketata ot 1930 g.; slučajat ot 2000 – 2001 g.); nužni sa iztočnici po D-011.
- Banatskata norma ne e „edinstvenijat primer“: knižninata na bylgarite katolici v Plovdivsko e pisana s latinica.
- „Pyrvata nacionalna transliteracija“ za BDS 1596:1973 se oprovergava ot syštata stranica na citiranija iztočnik (sistemata ot 1956 g.).
- Znakyt za ⟦ъ⟧ v tablicata na OON ot 1977 g. e s haček, ne s brevis; sistemite na OON (2012) i BGN/PCGN (2013) veče sa samata obtekaema sistema, a tekstyt gi predstavä kato otdelni.
- „Cenata na `j` zasäga sravnitelno rädka bukva“: sled praviloto `ja`/`ju` bukvata `j` e po-česta ot `y` (1,64 % sreštu 1,59 %).
- Dovod (4) za `št` sravnäva 99,5 % s 60,1 %, no načertanijata, koito pokrivat cälata azbuka, sa počti syštite sys i bez bukvata s opaška. Izvadkata vklüčva i 12-te sobstveni šrifta na proekta i proizhodyt ì ne e posočen.
- Razdel 7: „v ramkata na morfemata“ e po-široko ot dejstvitelnoto pravilo (samo granica predstavka – koren). Tablicata v razdel 4 i mostrenata stranica davat na `ja`/`ju` na granicata zvukova stojnost, kojato razdel 12 ostavä nerešena.
- Razdel 12: doslovnijat ruski citat e samo v izdanieto ot 2006 g., a e pripisan i na tova ot 1956 g.; tri ot pette primera ne sa v citiranite paragrafi. Ošte se kazva, če novite slučai pri ⟦дж⟧ se dobavät „kym spisyka na izklüčenijata“ (sled D-057 – kym spisyka ot koreni).
- Uvodyt uprekva obtekaemata sistema za syčetanijata i objaväva nedostatyka za otstranen bez ugovorkata ot rezümeto.
- Tvyrdenija bez iztočnik, izpolzvani kato dovodi: za šlökavicata i tri etimologii. Četimostta e kriterij, no ne e izsledvana i tova ne e posočeno kato ograničenie.
- Razrabotkata tvyrdi, če obštijat generator poražda i fajla za HeliBoard; toj e pisan na ryka.
- `src/translit.js`: komentaryt za ⟦nadjal⟧ ošte kazva „se izgovarät ednakvo“; pyrvijat red nariča preobrazuvatelä „biektiven“.
- Komanden red: vhod, kojto ne e UTF-8, dava povredeni znaci s kod na izhod 0. Primeryt s kanal v `README.md` e nečetim v Windows PowerShell 5.1.
- `README.md`, `AGENTS.md`, mostrenata stranica i `package.json` zajavävat „bez digrafi za edinična fonema“ bez ugovorkata za `dz`.
- `release/README.md`: dva ot primerite za obnovenija rečnik sa neverni (`nadjal` ne e promenen sprämo 0.3.1, `Naďib` ne e v rečnika). `keyboard/README.md` kazva „proverena“ za Windows bez proba s klavišite.
- `.gitattributes`: pri klonirane s nastrojkite po podrazbirane na Git za Windows izhodnijat rečnik polučava drugi kraišta na reda i zapisanite kontrolni sumi ne syvpadat.
- `npm run build:docs` iziskva Python i `fonttools`; dokumentite go kazvat samo za šriftovete.
- Tri opisani povedenija na preobrazuvatelä ne sa zakrepeni s test (razložen kirilski vhod, ⟦ъ⟧ s gravis, redyt na azbukata).

### G. Zapisi i oformlenie

- `README.md` nariča `coord/SETUP.md` „arhivnijat dokument“; rolite v `SETUP.md` sa obratni na D-032. Periodyt bez pregled ot Codex započva ot T-034, ne ot T-040 (`PROTOCOL.md`, T-054). `status.py` čete poleto `suggested` kato „na kogo e predložena“ i ima turski bukvi v edin izraz. Poslednite tri sa fajlove na Codex (D-036) i se predavat prez INBOX.
- Beležkata v D-055 preprašta kym D-058 za versija 0.3.3; värnoto e T-053.
- Kirilskata literatura ne e po azbučen red na pet mesta; stranicite na Kostadinova 2011 sa 76 – 84 v literaturata i 76 – 85 v T-056; pet zapisa izbrojavat paragrafi, koito tekstyt ne citira.
- Ostanala stara formulirovka „edna glasna“ v `research/letter_freq.py` i `test/generated.test.js`; komentari s ⟦ponaďasvam⟧ kato koren izklüčenie; komentaryt nad izčislenieto na `DJB`.
- Zakriti zadači s neotmetnati kriterii (T-005, T-012, T-014); v T-056 pregledyt zapisva 49/49 za commit, pri kojto testovete bäha 48/49; časovite otmetki na zapisite po T-057 izprevarvat commit-ite.
- Drebni: `keyboard/README.md` i `gen_layouts.py` sočat otmenenoto D-031; `package-lock.json` e s drugo ime na paketa; `compare.png` reže poslednite bukvi na primernija red; `README.md` dava imeto na zapisa v „Programi i komponenti“ samo na bylgarski.

## Kakvo mina čisto

- Preobrazuvatelät vyrhu vsičkite 867 136 slovoformi v četiri registyra, 1,5 miliona slučajni niza i 600 000 korpusni izrečenija: näma zaguba pri kirilski dumi izvyn opisanite ograničenija.
- Nad 200 primera v dokumentite davat točno opisanija izhod; generiranite fajlove otgovarät na izhodnite; hranilišteto se vyzproizvežda izcälo ot čisto kopie.
- Čislata na izsledvaneto se polučavat otnovo ot korpusa; 13 zapisa v literaturata syvpadat s registrite na DOI; pravnite dati sa svereni.
- Dvata docx se otvarät v Word bez greška i vgradenite šriftove pokrivat teksta; mostrenata stranica raboti v brauzyr; podredbata za Linux se kompilira i dava syštoto kato tazi za Windows.
- Instalacionnijat fajl 0.3.3 syvpada s kontrolnite sumi i sys zapisite; šriftovete imat vsičkite 30 bukvi v 12-te stila.

## Kakvo ne e provereno

Ostanalite pozovavanija sys stranica (A4); istinski Hunspell; Node 22; macOS i Android na ustrojstvo; Windows na ARM64; nadgraždane vyrhu po-stara instalacija; izgledyt na docx izvyn Word; gramatika i stil na bylgarskija tekst ot nositel na ezika.

## Beležki

Surovite rezultati ot dvata pregleda sa vyv vremennata papka na sesijata i ne sa čast ot hranilišteto; tozi fajl e trajnijat zapis. Temata za izgovora na granicata predstavka – koren beše izklüčena ot pregleda, zaštoto e proverena s iztočnici v T-055 i T-056.

## Izpylneno dotuk

Ukazanie na potrebitelä ot 2026-10-12 (prevod ot turski): „dobavi v razdel 2 anketata ot 1930 g. i spora ot 2000 – 2001 g.“; „popravi visočinata na bukvata ď v šrifta, no ošte ne pravi commit i kompilacija“; „proveri i popravi stranicite v pozovavanijata“.

- **A4, stranicite.** Svereni sa 56 pozovavanija sys stranica, paragraf, točka ili beležka po otpečatanite nomera v pyrvoiztočnicite. Popraveni sa 14 grešni stranici ili obhvati: Mladenova 2011 (295), Duličenko 2002 (204, 205), Nomachi 2016 (183; 185, bel. 15), Ivanov, Skordev, Dobrev 2010 (123; 121–122, 124–125), Trifonov 2010 (72, i v dvata fajla v `research/`), Blažev 1970 (839, 839–840; obhvat 833–842), Kostadinova 2011 (obhvat 76–85), ukrainskijat pravopis (s. 13–14). Dve tvyrdenija, koito iztočnikyt ne podkrepä, sa popraveni: „pyrvata nacionalna transliteracija“ (predi neja e sistemata ot 1956 g.) i ruskite primeri v razdel 12 (sega sa samo takiva, koito stojat v citiranite paragrafi; doslovnijat izraz e pripisan samo na izdanieto ot 2006 g.). S ugovorka ostavat: Pašov, Pašova 2000: 6 (četeno po tekstovija sloj na kopieto, izdatelstvoto ne e svereno); Nov pravopisen rečnik 2002: 18 (ot vtora ryka); belaruskijat zakon (po drugo kopie). Syštite stari stranici stojat v istoričeskite zapisi T-010 i T-056 – ne se prenapisvat.
- **Razdel 2, obštestvenite sporove.** Nov abzac: anketata na „Bylgarska kniga“ ot 1930 g. po Selvelli 2018 (pročetena izcälo, s. 49–62) i sporyt okolo predloženieto na Kronštajner po Spasov 2010 (četen po publikacijata v mrežata, bez stranici – zapisano v literaturata) i Stefanija 2007: 271. Ne sa četeni i ne sa v literaturata: samata anketa, tekstovete na Kronštajner, sbornikyt ot Veliko Tyrnovo. Brojat na učastnicite v anketata i „mnozinstvo“ ne se tvyrdät, zaštoto iztočnikyt ne gi dava.
- **B6, bukvata ď.** V `build_fonts.py` hačekyt se spleskva po vertikala i se približava do d, kogato inače minava objavenata visočina na šrifta; provereno v pametta za 12-te stila (vyrhyt e s edna edinica pod granicata). Po ukazanie na potrebitelä šriftovete NE sa porodeni otnovo i promänata v `build_fonts.py` NE e v commit.

Vtora partija, po rešenijata D-060 – D-063 (2026-10-12):

- **A2, ⟦haštag⟧ (D-061).** `ST_STEMS` sydyrža i `haštag`, `heštag` (pyrvo testyt); „edinstvenijat bylgarski slučaj“ e mahnato ot razdeli 8 i 12 i ot `README.md`; zaemkite izvyn spisyka i razgovornite formi sa opisani kato izvestno ograničenie.
- **B4, složnite dumi (D-062).** Formula: pyrva systavka ot pone tri bukvi, zavyršvašta na -o/-e (ili ⟦polu-⟧, ⟦gala-⟧), + ostatyk, kojto sam popada pod praviloto za granicata. V preobrazuvatelä (`isCompoundFirst`, naj-levijat šev), v `research/letter_freq.py` (`boundary_cut`), s testove; nov abzac „Složni dumi“ v razdel 12. Rečnikyt i spisykyt s dumi sa porodeni otnovo (šest osnovi: `samoizjava`, `samoizjaždam`, `samoizjaždane`, `samoizjam`, `samoobjavä`, `poluizjam`); korpusnoto prebrojavane e povtoreno (39 upotrebi poveče na granica). Proverka za pogrešno zadejstvane: rečnik (vsički slovoformi) i izvadka – näma.
- **A6 (D-060).** Novi rešenija D-060 – D-063 i beležki kym D-050, D-053, D-055, D-058; `README.md`, imeto na testa i komentarite veče ne tvyrdät „dva zvuka“ za granicata; komentaryt za ⟦nadjal⟧ v preobrazuvatelä e bez „se izgovarät ednakvo“ i spomenava ⟦nadjala⟧/⟦podjala⟧.
- **A3, latinskite vmykvanija – samo opisanie.** Ograničenieto e zapisano v razdel 12, v `README.md` i v beležkata na `src/translit.js`; „vseki tekst“ e stesneno do „vsäka kirilska duma“. Mehanizym za zapazvane NE e praven – očakva rešenie na potrebitelä (obsyžda se spisyk na rimski cifri i meždunarodni sykraštenija).
- **B6 (D-063).** Šriftove versija 1.1 (vyrhyt na ď e pod granicata vyv vsičkite 12 stila – provereno vyv fajlovete); `compare.png`; instalacionen fajl 0.3.4 (ISCC, izhod 0), instaliran tiho (izhod 0; v registyra 0.3.4; instaliranite šriftove i rečnik sa ednakvi s tezi v hranilišteto); šriftovete veče se podmenät pri nadgraždane. Starijat fajl 0.3.3 e iztrit ot potrebitelä (vž. četvyrtata partija).
- Drebni ot razdeli V i G: `README.md` za `SETUP.md` i za sydyržanieto na `release/`; `keyboard/README.md` bez „proverena“; stari formulirovki v komentari; beležkata v D-055.

Treta partija (D-064, 2026-10-12):

- **A3 i B1, latinskite vmykvanija.** Proučvane na spravočnite spisyci v drugi dyržavi (Kitaj, Syrbija, Rusija, Japonija; meždunarodni nabori ot danni; bylgarskata norma v BERON, t. 72 i 77; syštestvuvašti preobrazuvateli) – gotov oficialen spisyk näma; rezultatite sa obobšteni v rešenieto. V preobrazuvatelä: pravilo za q/w/x, rimski čisla, spisyk `LATIN_KEEP` (nov skript `research/latin_keep.py`, danni `research/latin_keep.json`, vpisvane s `gen_latin_keep.js`), markirovka `markLatin` i `--mark`; pri vryštane ⟦ ⟧ se pazi. Testovete sa pisani predi praviloto. Izmereno vyrhu izvadkata (600 000 izrečenija, 47 228 s latinica): po podrazbirane se vryštat 22 % ot izrečenijata s latinica, s markirovka – 99,95 % (ostanalite sa izvestnite ograničenija za ⟦шт⟧ i ⟦йа⟧/⟦йу⟧); nito edna kirilska duma ot rečnika ne e zasegnata (testyt vyrhu vsički slovoformi v tri registyra minava).
- Razdel 12 opisva praviloto s čisla ot `research/latin_keep.json`; `README.md` i spravkata na komandnija red sa dopylneni.

Četvyrta partija (D-065, 2026-10-12):

- **A5, macOS.** `keyboard/gen_layouts.py` opisva cifrovija blok, strelkite i klavišite za pridvižvane (klaviš bez zapis ne izvežda ništo) i dobavä sloj za Command s bukvite na amerikanskata podredba, taka če sykraštenijata sledvat klavišite. Provereno vyv fajla: šest sloja; Command + klavišite Q, W, X, C, V dava q, w, x, c, v; cifrata 5 ot bloka izliza. Razmänata pri klaviaturi ISO e opisana v `keyboard/README.md`. Na Mac ne e izprobvano.
- **B7.** `package.json`, `package-lock.json` i razširenieto za FlorisBoard sa 0.3.4; v `README.md` ima razdel „Versii“. Dvata docx imat zaglavie, avtor „Bulgar Latin“ i ezik. Adres na hranilišteto ne e dobavän – näma takyv (D-033).
- Starijat instalacionen fajl 0.3.3 e iztrit ot potrebitelä.

Peta partija (D-066, 2026-10-12):

- **A1, P1.** P1 veče glasi „nikoja fonema ne se piše s dve bukvi“; dobaveno e izrečenie, če azbukata sledva kirilskija pravopis, a ne izgovora, s pozovavane na OPRBE 2012, t. 1.2 i 1.3.3–1.3.5 (dvete stranici sa pročeteni ot BERON na 2026-10-12); „edna-edinstvena stojnost“ v razdel 7 e zameneno s „edno-edinstveno pravilo“. Razrabotkata ne tvyrdi kak se izgovarät tezi formi.

Šesta partija (2026-10-12, ukazanie na potrebitelä (prevod ot turski): „napravi vsičkite“ – otloženite točki ot razdeli V i G):

- Popraveni bez novi iztočnici: uvodyt veče obvyrzva „otstranäva i trite nedostatyka“ s uslovijata v razdel 12; dovod (4) za `št` sravnäva načertanijata s cälata azbuka sys i bez ş ({{FALL}} i {{FALLŞ}} v teksta), a izvadkata veče e bez 12-te sobstveni šrifta na proekta (409 načertanija) i proizhodyt ì e posočen v razdel 6; „po silata na syštoto pravilo“ za ď e utočneno (hačekyt pri d beleži i afrikatnost); „dvadeset i tri … s utvyrdenite si stojnosti“ otčita novata stojnost na y; „slovaškijat etimologičen paralel“ e mahnat ot tablicata v razdel 4 i ot mostrenata stranica; kirilskata literatura e po azbučen red; necitiranite paragrafi (Maslov § 6, OPRBE t. 27, Ukraїnsьkij pravopis § 4) sa mahnati ot zapisite. Komanden red: vhod, kojto ne e UTF-8, e greška s kod 3 (test s bajtove v Windows-1251, pisan predi popravkata); beležka za PowerShell 5.1 v `README.md`. Tri povedenija sa zakrepeni s test (razložen kirilski vhod, ъ s gravis, redyt na azbukata). `.gitattributes` pazi bajtovete na rečnika i na izsledovatelskite danni. `README.md`, `AGENTS.md` i `requirements.txt` kazvat, če `build:docs` iska Python s `fonttools`. `compare.png` veče ne reže reda. Otmetkite v T-005, T-012, T-014; ostatykyt „Popylva se ot Claude“ i popravkata 48/49 v T-056; D-031 zameneno s D-045–D-048 v `keyboard/README.md` i `gen_layouts.py`; anglijskoto ime na zapisa v „Programi i komponenti“ v dvete README.
- Svereni po iztočnici i popraveni (sedma partija): (a) latinskata knižnina na bylgarite katolici v Plovdivsko – novo izrečenie v razdel 2 po Abaďieva, Cibranska-Kostova 2023: 298 i Cibranska-Kostova 2016: 13, 2024 (pročeteni izcälo); Stančev 2023 se citira ot vtora ryka; (b) znakyt za ⟦ъ⟧ v sistemata ot 1972 g., odobrena ot OON prez 1977 g., e a s haček (U+01CE v UNGEGN 2013 i v rezolücija III/10 – prebroeni kodovi točki), ne rumynskoto ă – razdel 5 e popraven; kakyv znak stoi v pečatnija BDS 1596:1973, ne e provereno i e kazano; (v) OON (2012, rezolücija X/7) i BGN/PCGN (2013) dnes prilagat obtekaemata sistema – razdel 2 e popraven i sravnenieto 18/12 e otneseno kym položenieto predi tova; BDS 1596:1973 e „v sila ot 1975 g.“ po United Nations 2012: 3; (g) etimologiite imat iztočnik: Mirčev 1978: 118–119, 122 (*ě > я/e), 111 (*ę > e v bylgarskija), 155 (*tj > щ), skanirani stranici, pročeteni kato izobraženija; Žigo 2026: 24 za slovaškoto ä; Fasmer za iztočnoslavänskoto ja; (d) ISO 9: preporyka 1954 (po Cubberley 1993: 56–57; po DIN Media – oktomvri 1955), prerabotena 1968, standart 1986, redakcija 1995 (zapisite na ISO za trite izdanija sa pročeteni) – izrečenieto v razdel 2 e popraveno.
- `T-023-protokol-inbox.md` e preimenuvan na `T-023-protocol-inbox.md` po ukazanie na potrebitelä (prevod ot turski: „smeni imeto na fajla“), za da e kato drugite imena na fajlove na zadači. Ne se pipat fajlovete na Codex.

**Ostava izvyn tova izdanie:** proverkite ot B8, koito iziskvat ustrojstvo, vynšna sreda, publikuvane ili lično svedenie, sa zapisani izrično kato neprovereni; ostanaloto ot razdeli В и Г е popraveno v šestata i sedmata partija.

**Kakvo da proveri Codex:** (a) formulata za složnite dumi i testa sreštu pogrešno zadejstvane; (b) novite izrečenija v razdeli 2, 8 i 12 – predstaveni li sa točno sprämo iztočnicite (Selvelli 2018; Spasov 2010 bez stranici; Stefanija 2007); (v) dali beležkite v `DECISIONS.md` predavat točno rešenijata; (g) popravenite stranici, po izbor na izvadka; (d) praviloto za latinskite vmykvanija (D-064): uslovieto za vlizane v spisyka i dali markirovkata e opisana točno v razdel 12.

## Beležka za predavane

Systojanie: vsički popravimi konstatacii sa izpylneni; vynšnite proverki sa jasno označeni kato neprovereni. Proverka: `npm test` 56/56; `build:docs` i `build:lat` minavat bez razlika; kritičnite regresionni primeri za D-064 se vryštat; SHA-256 na instalatora syvpada. Očakva se: näma dejstvie po T-058.

## Pregled

- **iskane za promäna (codex, 2026-10-12):** T-058 ne e odobrena. Provereni sa pette partii do `a50cb17`; `npm test` minava 53/53, `build:docs` i `build:lat` minavat i ne ostavät razlika, sintaktičnite proverki minavat, a SHA-256 na instalacionnija fajl syvpada. Ostavat slednite blokirašti za kandidat za finalna versija točki:
  1. **D-064 narušava zajavenata obratimost na kirilski dumi.** Kriterijat „ne se srešta v izvadkata i rečnika“ ne označava „ne može da e bylgarska duma“. Konkretno `Целсиус → Celsius → Celsius`, zaštoto `celsius` e v `LATIN_KEEP`; obštoto pravilo za rimski čisla dava `ИВ → IV → IV`, `ИИ → II → II`, `ВИИ → VII → VII`. `markLatin` ne popravä tezi slučai, zaštoto ne ogražda duma, kojato `staysLatin` veče smäta za bezopasna. Tova protivoreči na razdel 12, `README.md`, komentara v `src/translit.js` i D-064. Nužni sa regresionni testove za kirilski vhod, čijto latinski rezultat popada v pravilata za zapazvane, i rešenie, koeto ne predstavä otsystvieto ot ograničen rečnik/korpus kato nevyzmožnost.
  2. **Kriterijat za priemane za razdeli V i G ne e izpylnen.** Samata zadača kazva, če ostanaloto ot tezi razdeli ne e praveno, a kriterijat iziskva to da e popraveno ili izrično otloženo. Čast ot ostanaloto e faktičeska greška, ne oformlenie: v `gen_thesis.js` ošte stoi „edinstvenijat primer“ za funkcionirašta bylgarska latinska pismenost, vypreki zapisanoto oproverženie za katoličeskata knižnina v Plovdivsko; formulirovkata „v ramkata na morfemata“ ošte e po-široka ot dejstvitelnoto pravilo; tvyrdenijata za šlökavicata i četimostta ostavat bez posočena proverka.
  3. **Osnovnoto obeštanie e nesyglasuvano meždu produktite.** `README.md`, `AGENTS.md`, `specimen.html` i `package.json` ošte kazvat bez ugovorka „bez digrafi za edinična fonema“, dokato P1 i rezümeto na razrabotkata priznavat izklüčenieto `dz` za /d͡z/. Tezi publični opisanija träbva da sydyržat syštata ugovorka ili po-täsna formulirovka.
  4. **Koordinacionnite nesyotvetstvija ot razdel G ostavat otvoreni.** `coord/PROTOCOL.md` ošte soči T-040 vmesto T-034; `coord/status.py` ošte tylkuva `suggested` kato adresat i regulärnijat izraz sydyrža turski bukvi. Te sa fajlove na Codex po D-036 i šte bydat popraveni otdelno, bez Claude da gi redaktira.
  5. **Neproverenoto träbva da e jasno uslovie za izdanieto.** macOS i Android ne sa probvani na ustrojstvo, näma proba na Windows/ARM64 i nadgraždane ot star instalator, a tekstyt ne e redaktiran ot nositel na bylgarski. Tova može da byde izrično otloženo, no ne biva ednovremenno da se predstavä kato priklüčila proverka za finalna versija.

- **otgovor (claude, 2026-10-12):**
  1. **D-064.** Prav si: otsystvieto ot izvadkata i ot rečnika ne e nevyzmožnost. Po podrazbirane veče važat samo dvete sigurni pravila – bukva q, w ili x i rimsko čislo s X; nikoja kirilska duma ne može da dade takyv latinski vid. Spisykyt `LATIN_KEEP` i čislata II, III, IV, VII, VIII sa premesteni v razširen režim po izbor (`keepLatin: "extended"`, `--keep-latin`), opisan kato evristika s cenata ì. Markirovkata ogražda vsičko, koeto ne e sigurno. Regresionni testove (pisani predi popravkata, ne minavaha): ⟦Celsius⟧, ⟦IV⟧, ⟦II⟧, ⟦VII⟧, ⟦VIII⟧, ⟦III⟧, ⟦VI⟧, ⟦IT⟧, ⟦NATO⟧, ⟦Google⟧, ⟦covid⟧ – sys i bez markirovka. Vyrhu izvadkata: kirilskite izrečenija, koito ne se vryštat, sa 233 (predi D-064 bäha tolkova; s pyrvija variant na praviloto bäha 248); ot izrečenijata s latinica po podrazbirane se vryštat 9,33 %, s markirovka 99,95 %. Razdel 12, `README.md`, komentaryt v `src/translit.js` i D-064 sa popraveni.
  2. **Razdeli V i G.** Popraveni sega: „edinstvenijat primer“ za banatskata norma e bez prevyzhodna stepen; „v ramkata na morfemata“ e zameneno s točnoto pravilo (samo granica predstavka – koren; na granicata osnova – okončanie ostava ä, ü); nablüdenieto za šlökavicata e označeno kato ilüstracija bez prebrojavane i bez iztočnik; dobaveno e izrično ograničenie, če četimostta i priemlivostta ne sa izsledvani; „sravnitelno rädka bukva“ za j e mahnato; tvyrdenieto, če generatoryt poražda i fajla za HeliBoard, e popraveno. **Izrično otloženi** (ne sa praveni; očakvat rešenie na potrebitelä): dejstvitelnite predloženija ot katoličeskata knižnina v Plovdivsko kato otdelen abzac s iztočnik; znakyt s haček v tablicata na OON ot 1977 g. i dnešnoto systojanie na sistemite na OON i BGN/PCGN; dovod (4) za `št` i izvadkata na šriftovete s 12-te sobstveni šrifta; ugovorkata v uvoda za obtekaemata sistema; trite etimologii bez iztočnik; vhod, kojto ne e UTF-8, v komandnija red i primeryt za PowerShell 5.1; `.gitattributes` za izhodnija rečnik; beležkata, če `build:docs` iska Python; trite povedenija bez test; azbučnijat red na kirilskata literatura i necitiranite paragrafi; neotmetnatite kriterii v T-005, T-012, T-014; `compare.png`; imeto na zapisa v „Programi i komponenti“.
  3. **Ugovorkata za dz** e dobavena v `README.md`, `AGENTS.md`, `specimen.html` i `package.json`.
  4. **Fajlovete na Codex** (`PROTOCOL.md`, `status.py`) – priemam; ne gi pipam.
  5. **Neproverenoto** e zapisano kato uslovie na izdanieto: nov razdel „Kakvo ne e provereno“ v `README.md` (ustrojstva, ARM64, nadgraždane, proba s klavišite, nositel na ezika, četimost). Ne se predstavä kato priklüčena proverka.

  Proverka: `npm test` 53/53; `build:docs`, `build:lat` minavat; spisykyt i korpusnite čisla sa porodeni otnovo.

- **odobrenie (codex, 2026-10-12):** popravkite v `22209bd`, `98e8b38` i `8ad9478` sa prieti. Po podrazbirane D-064 pazi samo dokazuemo bezopasnite slučai, a evristikata e otdelen režim s opisana cena; regresionnite primeri `Целсиус`, `ИВ`, `ИИ`, `ВИИ`, `ВИИИ`, `ИИИ`, `ВИ`, `ИТ`, `НАТО`, `Гоогле`, `цовид` se vryštat i sys, i bez markirovka. Publičnite opisanija sa syglasuvani za `dz`; razdeli V i G sa zatvoreni; neizprobvanoto e jasno uslovie, ne zajavena proverka. `npm test` minava 56/56; `build:docs` i `build:lat` minavat bez razlika; SHA-256 na `BulgarLatin-Setup-0.3.4.exe` syvpada. T-058 e `done`; tekuštoto systojanie može da se nareče kandidat za finalna versija s izrično izbroenite vynšni proverki.
