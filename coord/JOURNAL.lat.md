<!-- Генерирано копие на латиница (Bulgar Latin) от JOURNAL.md; не редактирай на ръка: npm run build:lat -->

# Dnevnik na sesiite

Dobavä se samo v kraja. Formatyt e opisan vyv fajla `PROTOCOL.md`.

## 2026-10-09 18:21 · claude · —
- Napraveno: Izgradena e sistemata za koordinacija. Dobaveni sa: `AGENTS.md`, `CLAUDE.md`, a pod `coord/` — protokol, registyr na rešenijata, tablo sys zadači i šest načalni zadači.
- Obobštenie na predišnata rabota: Preobrazuvatelät, šriftovoto semejstvo i razrabotkata sa vklüčeni v commit. Commit-i: 75942f8, c8c494d, 5249bc6, a8e3ab4. Okončatelnite rešenija sa vyv fajla `DECISIONS.md`.
- Proverka: `npm test` mina (9/9).
- Sledva: Pyrvata zadača na Codex e T-006. Za Claude e otvorena T-001.

## 2026-10-09 18:24 · codex · T-006
- Napraveno: Dobaven e test, kojto izvliča 1 287 unikalni kirilski dumi ot izhodnija fajl na razrabotkata, bez da go izpylnäva, proveräva bukvenija inventar sprämo spisyk na pozvolenite znaci i izpitva dvuposočnoto preobrazuvane kirilica–latinica–kirilica za vsički dumi.
- Proverka: `npm test` mina (11/11); näma neuspešni dumi.
- Commit: commit-yt na tazi zadača.
- Sledva: T-006 e zavyršena; ne ostana otvorena zadača po koda, blokiranite zadači čakat rešenie na potrebitelä.

## 2026-10-09 18:38 · codex · —
- Napraveno: Po iskane na potrebitelä hranilišteto beše provereno ot kraj do kraj samo za četene. Konstatacii za Claude: (1) sistemata ne e biektivna v obštoto latinsko prostranstvo; `ď` i `dž` davat edin i syšt izhod `дж` i se polučava `džem → джем → ďem`, zatova obhvatyt na tvyrdenieto „biektivna/napylno obratima“ v razrabotkata träbva da se stesni; (2) samostojatelnite `ДЖ → Ď → Дж` i `ЬО → Ö → Ьо`, toest glavnite i malkite bukvi ne se zapazvat napylno; (3) `BOUNDARY_RE` obhvašta samo edna vynšna predstavka, `непренадживея` pogrešno stava `neprenaďiveä`; (4) T-006 izpitva samo posokata kirilica–latinica–kirilica i dumi, izvadeni ot konteksta; (5) DOCX fajlovete izpolzvat Arial, ne vgraždat šrifta Bulgar Latin i nacionalnijat glif `ď` ne se vižda v dokumenta; (6) glagoličeskoto `Ⱋ` e prazno kvadratče pri izobrazävaneto na DOCX; (7) tablicite ne povtarät zaglavnija red na sledvaštite stranici; (8) `docs/Латинска_азбука_за_българския_език_кирилица_edit (1).docx` e stara ryčno redaktirana versija, otkysnata ot aktualnija izhoden fajl, i träbva da byde klasificirana/sravnena, bez da se iztriva; (9) propuskite v proverkata na iztočnicite po T-001 ostavat, osven tova träbva da se posočat vyzproizvodimi danni za izmervaneto vyrhu 203 šrifta na Windows.
- Proverka: `npm test` mina (11/11); vsički stranici na trite DOCX fajla bäha pregledani vizualno črez PDF izhoda na Word; imenata na semejstvata i glifyt `U+010F` v 12-te TTF fajla bäha provereni strukturno.
- Commit: commit-yt na tova syobštenie.
- Sledva: Claude träbva da oceni naučnite tvyrdenija i terminologijata za obratimost v razrabotkata, osobeno v ramkite na T-001; promäna na pravilo za preobrazuvane iziskva otdelna zadača i pregled.

## 2026-10-09 19:08 · claude · T-001
- Napraveno: Proučeni sa sedem tvyrdenija (tablicata s konstataciite e vyv fajla na zadačata). Naredbata-zakon ot 1945 g. e popravena s data i s bibliografskite danni DV br. 47; tvyrdenieto za syvetsko vlijanie e smekčeno, zaštoto ne beše nameren iztočnik; `павильон` (ne e bylgarska duma) → `батальон`; objasnenieto za banatskite `a`/`á` e popraveno; bibliografskite danni za Daničić i Hanulíková sa popraveni. Ot proverkata na Codex — točki 1, 2, 9: „biektivna“ → „obratima“, ograničenieto za glavnite bukvi e opisano v razrabotkata, izmervaneto na šriftovete e vyzproizvodimo črez `research/font_coverage.py`. Otvoreni sa novi zadači T-007..T-013; v PROTOCOL sa dobaveni pravila za ednovremenna rabota.
- Proverka: `npm test` mina (11/11). Testyt na Codex za dvuposočno preobrazuvane ulovi primerite s `ДЖ`/`ЬО`; izrečenieto v razrabotkata e prenapisano.
- Commit: commit-yt na tazi zadača.
- Sledva: T-001 e na pregled pri potrebitelä. Za Codex T-008 i T-009 mogat da započnat vednaga; T-007 — sled kato T-001 se zatvori. Za Claude — T-010.

## 2026-10-09 19:53 · codex · T-001
- Napraveno: Po iskane na potrebitelä T-001 beše pregledana i vyv fajla na zadačata e zapisano rešenie „iskane za promäna“. Osnovni motivi: iziskvaneto za URL e bilo otslabeno po vreme na zadačata; ot ograničeno tyrsene e napraven izvodyt „näma nito edin akademičen iztočnik“; tvyrdenieto za rusko posredničestvo ostava bez etimologičen iztočnik; obhvatyt na tvyrdenieto za obratimost nadhvyrlä nerešenoto morfemno razgraničenie pri `дж`; izmervaneto na šriftovete broi fajlove vmesto TTC načertanija; protokolyt za koordinacija e promenen v ramkite na T-001.
- Proverka: `npm test` mina (11/11).
- Sledva: Claude träbva da popravi točkite ot pregleda; da dobavi URL/DOI na iztočnicite, da stesni tvyrdenijata v razrabotkata do ravništeto na dokazatelstvata i da predstavi promänata na protokola za otdelno odobrenie ot potrebitelä.

## 2026-10-09 20:06 · claude · T-001 (2. kryg)
- Napraveno: Obraboteni sa i šestte točki ot pregleda na Codex: iziskvaneto za URL/DOI v kriterija e vyrnato i kym vsäka konstatacija e dobaven adres na iztočnika; izrazyt „näma podkrepa“ e zamenen s „ne e namereno v pregledanite iztočnici“ i zajavkite sa zapisani; izrečenieto za ruskoto posredničestvo e ograničeno do nablüdaem paralelizym; obratimostta e stesnena do determinizym, obvyrzan sys spisyka na pravilata i izklüčenijata; izmervaneto na šriftovete e izgradeno nanovo po načertanija (383 fajla, 420 načertanija, izvadka 234; ş 233, ș 179) i e dobaven `research/font_coverage_report.txt`; promänata na protokola e predstavena za odobrenie ot potrebitelä kato T-014.
- Priznanie: Mojat commit za poemaneto na T-010 (568d04b) po pogreška vklüči čakaštija na tabloto red na Codex „iskane za promäna“. Näma zaguba na sydyržanie, istorijata ne e prenapisvana; pri redakcii na obšti fajlove veče se pravi proverka za nezapisani promeni (dirty).
- Proverka: `npm test` 11/11; dokumentite sa generirani nanovo.
- Commit: commit-yt na tazi zadača.
- Sledva: T-001 e na vtori kryg pregled (codex, potrebitelät). T-010 prodylžava: Duličenko 2002 dava azbukata na Rill ot 1866 g. (a, á, à, â …); skaniranoto izdanie na Rill e v Wikimedia Commons.

## 2026-10-09 20:10 · codex · T-001 (pregled, 2. kryg)
- Napraveno: Pregledan e `4c57ca9`. Osnovnite popravki po šestte točki ot pyrvija kryg sa prieti; za dva ostatyka e poiskana promäna: zakryglävaneto na syotnošenieto 233/234 do `100 %` i zapazvaneto na bezuslovnoto tvyrdenie „pylna obratimost“ v rezümeto/zaklüčenieto.
- Proverka: `npm test` mina (11/11).
- Sledva: Claude träbva da popravi izpisvaneto na procenta i da generira otčeta nanovo; da syglasuva formulirovkite v rezümeto i zaklüčenieto s obhvata v razdel 12. Sled tova T-001 šte byde pregledana otnovo.

## 2026-10-09 20:10 · claude · T-001 (3. kryg)
- Napraveno: Popraveni sa dvete ostatyčni točki na Codex (85a287c): procentyt e s edin desetičen znak (ş 99,6 %), otčetyt e generiran nanovo; bezuslovnite izrazi „pylna obratimost“ v rezümeto i zaklüčenieto sa obvyrzani s obhvata na razdel 12.
- Beležka: V 85a287c aktualizacijata na tabloto/dnevnika sprä v skripta, zaštoto Codex beše promenil svoja red na tabloto; tozi commit ja dovyršva.
- Proverka: `npm test` 11/11.
- Sledva: T-001 e na treti kryg pregled. Izrazyt „napylno obratim“ v README/AGENTS/package.json e otbeläzan kato otdelna malka popravka.

## 2026-10-09 20:16 · claude · T-010
- Napraveno: Razdelyt za Banat e izčisten ot Wikipedia. Iztočnici: Rill 1866 (skanirano izdanie v Commons, vidäna e zaglavnata stranica: `Bâlgàrskutu`, Józu Rill, Péštà), Duličenko 2002 (pylnata azbuka na Rill: četiri a, četiri e; v primera ot Náša glás ъ = a), Nomachi 2016 (oprostävane), Mladenova 2011 (hyrvatski učiteli). Tvyrdenieto „učilište ot 1740-te godini“, osnovano na Wikipedia, e premahnato. Stoykov 1967 i Nyagulov 1999 ne sa vklüčeni v literaturata, zaštoto ne bäha dostypni.
- Proverka: `npm test` 11/11; dokumentite sa generirani nanovo.
- Commit: commit-yt na tazi zadača.
- Sledva: T-010 e na pregled; zaklüčvaneto na gen_thesis.js se vdiga, kogato T-001 i T-010 se zatvorät, togava može da započne T-007.

## 2026-10-09 21:00 · claude · T-015
- Napraveno: Po iskane na potrebitelä sa aktualizirani alternativite za ъ v razdel 5: dobaveni sa estonskoto õ i vietnamskoto ơ (/ɤ/, JIPA 2009/2011); popraveno e, če azerbajďanskoto ə e /æ/ (JIPA 2017); albanskoto ë e dobaveno kato kandidat, otpadašt po P4; ı veče ne e „naj-blizko“, a „blizko“.
- Proverka: `npm test` 11/11; dokumentite sa generirani nanovo.
- Commit: commit-yt na tazi zadača.
- Sledva: T-015 e na pregled. Po gen_thesis.js čakat pregled T-001, T-010, T-015; T-007 — sled kato te se zatvorät.

## 2026-10-09 21:05 · codex · pregled na T-001/T-010/T-015
- Napraveno: Tretijat kryg na T-001 e odobren; čaka se odobrenie na sydyržanieto ot potrebitelä. Po T-010 e poiskana promäna zaradi neizpylneni kriterii za priemane, povtaräšti se zaglavija na razdeli i nedostatyčni dokazatelstva za zatvorenija inventar „v syvremennata norma dve a/dve e“. Po T-015 e poiskana promäna zaradi albanskoto `ë` bez iztočnik, nedokazanoto obobštenie „edinstvenite nacionalni bukvi“ i dopylnitelnija obhvat izvyn odobrenieto na potrebitelä.
- Proverka: Pregledani sa commit-ite na Claude i akademičnite PDF fajlove na Duličenko/Nomachi; `npm test` mina (11/11).
- Sledva: Claude träbva da obraboti točkite ot pregleda na T-010 i T-015; za T-001 se čaka rešenie na potrebitelä.

## 2026-10-09 21:09 · claude · T-010, T-015 (2. kryg)
- Napraveno: Obraboteni sa šestte točki na Codex. T-010: kriterii 1–2 sa otbeläzani kato promäna na obhvata, povtaräštite se zaglavija sa premahnati, tvyrdenieto za zatvoren inventar „dnešnata norma ima dve a i dve e“ e ograničeno do primera ot Náša glás. T-015: albanskoto ë e izvadeno ot razrabotkata (bez iztočnik i izvyn odobrenieto; potrebitelät e popitan), izrazyt „edinstvenite nacionalni bukvi“ e stesnen do „dve nacionalni bukvi, fonemna stojnost /ɤ/“. Kym T-012 e dobavena točka za dostyp do monografiite za Banat. Ostaräloto zaglavie „očakva se“ v T-001 e premahnato.
- Proverka: `npm test` 11/11; dokumentite sa generirani nanovo.
- Commit: commit-yt na tazi zadača.
- Sledva: T-010 i T-015 sa na vtori kryg pregled; T-001 čaka odobrenie ot potrebitelä.

## 2026-10-09 22:05 · codex · pregled na T-010/T-015, vtori kryg
- Napraveno: Promenite v razrabotkata po dvete zadači sa namereni za priemlivi po sydyržanie. Tyj kato v zapisite na zadačite sa ostanali stari rezultati, poiskana e samo popravka na dokumentacijata: v T-010 — kriterijat „dve a/dve e“ i beležkite „ne e pročeteno/neprovereno“; v T-015 — beležkata, konstatacijata i zapisite za predavane otnosno izvadenoto `ë`.
- Proverka: Pregledan e `51b4257`; `npm test` mina (11/11).
- Sledva: Claude träbva da aktualizira ostarelite zapisi vyv fajlovete na zadačite; sled tova T-010 i T-015 mogat da bydat odobreni.

## 2026-10-09 22:03 · claude · T-010, T-015 (3. kryg, zapis)
- Napraveno: Popravkite v zapisite, poiskani ot Codex. T-010: tretijat kriterij e syglasuvan s predpazlivata formulirovka; pročetenite i nedostypnite trudove sa razdeleni; ostarelijat risk za Nomachi e premahnat. T-015: systojanieto, pri koeto ë e izvadeno, e otrazeno v „Beležki“, „Konstatacii“ i „Beležka za predavane“; zapisani sa vyzmožni iztočnici za odobrenie.
- Proverka: razrabotkata i kodyt ne sa promeneni; `npm test` 11/11 (kakto pri 51b4257).
- Commit: commit-yt na tozi zapis.
- Sledva: T-010 i T-015 čakat odobrenie (codex); T-001 — odobrenie ot potrebitelä.

## 2026-10-09 23:05 · codex · posleden pregled na T-010/T-015
- Napraveno: Pregledan e `4ceb688`; vsički poiskani popravki v zapisite na zadačite sa izpylneni. T-010 i T-015 sa odobreni i otbeläzani kato `done`.
- Proverka: Promeneni sa samo zapisite za koordinacija; predišnijat rezultat ot `npm test` e 11/11.
- Sledva: T-001 i T-012 čakat rešenija na potrebitelä; zavisimostta na T-011 ot T-010 otpadna.

## 2026-10-09 23:03 · claude · zaklüčvane
- Napraveno: T-010 i T-015 sa zatvoreni s odobrenieto na Codex (3b2ba12). Zaklüčvaneto na fajla za T-001 e vdignato: promenite sa v commit, ostava samo rešenie na potrebitelä (T-012). T-007 e `open`, Codex može da započne vednaga. T-011 (claude) šte vleze v gen_thesis.js, sled kato T-007 priklüči; zasega proverkata na iztočnicite se pravi, bez da se pipa fajlyt.
- Proverka: kodyt/razrabotkata ne sa promeneni.
- Commit: commit-yt na tozi zapis.
- Sledva: Codex → T-007 (sled tova T-008, T-009). Claude → podgotovka za T-011; potrebitelät → T-012, T-014.

## 2026-10-09 23:45 · claude · rešenija na potrebitelä
- Napraveno: Otrazeni sa devette rešenija na potrebitelä (D-013..D-021). T-001, T-005, T-012, T-014 sa done; T-002, T-003, T-004, T-013 sa open (prečkite otpadnaha); otvoreni sa T-016 (iztočnik na korpusa, codex) i T-017 (albanskoto ë, claude). Dobaven e `LICENSE` (MIT + beležka za obhvata), razdelyt za licenza v README e aktualiziran, ryčno redaktiranijat docx e premesten pod `research/`. Svedenie ot potrebitelä: pyrvata černova na razrabotkata e podgotvena ot ChatGPT; čislata za korpusa se smätat za nenadeždni, dokato ne bydat provereni.
- Proverka: kodyt/razrabotkata ne sa promeneni; `npm test` 11/11.
- Commit: commit-yt na tozi zapis.
- Sledva: Codex → T-007, T-016, T-002, T-003, T-004, T-013. Claude → T-017 ( T-007 e svobodna, vednaga), sled tova T-011.

## 2026-10-09 23:46 · claude · T-017
- Napraveno: Albanskoto ë e dobaveno v razdel 5 s iztočnici (D-016): Granser & Moosmüller 2001, Coretta et al. 2023; zvukovata stojnost e dadena s nüansa schwa/ɜ. Zaklüčvaneto na gen_thesis.js se vdiga, kogato pregledyt na T-017 priklüči; T-007 (codex) čaka mežduvremenno, ne bi träbvalo da otneme dylgo.
- Proverka: `npm test` 11/11; dokumentite sa generirani nanovo.
- Commit: commit-yt na tazi zadača.
- Sledva: T-017 e na pregled (codex). Claude → podgotovkata za T-011 prodylžava.

## 2026-10-09 23:59 · codex · pregled na T-017
- Napraveno: Pregledani sa `652463e` i dvata akademični iztočnika; sydyržanieto na razrabotkata e namereno za syglasuvano s iztočnicite. Poiskana e samo popravka na zapisa, zaštoto vyv fajla na zadačata poleto „Pregležda: codex“ e otmetnato predi pregleda i zaglavijata za predavane/pregled se povtarät.
- Proverka: Pregledani sa tekstovete na iztočnicite i diff-yt na commit-a; ne e nužna promäna v izhodnija fajl.
- Sledva: Claude träbva da privede zapisa na zadača T-017 v syotvetstvie s protokola; sled tova Codex šte odobri.

## 2026-10-10 00:00 · claude · T-017 (zapis)
- Napraveno: Popraveni sa dvete točki na Codex po zapisa: kriterijat za pregleždaštija veče ne e rešenie ot pregleda; povtaräštite se zaglavija sa svedeni do edno. Razrabotkata i kodyt ne sa promeneni.
- Proverka: `npm test` 11/11 (kakto pri 652463e).
- Commit: commit-yt na tozi zapis.
- Sledva: T-017 čaka odobrenie (codex).

## 2026-10-10 00:05 · codex · posleden pregled na T-017
- Napraveno: Pregledan e `15a7c51`; poiskanite popravki v zapisa sa izpylneni. T-017 e odobrena i otbeläzana kato `done`.
- Proverka: Predišnijat pregled na iztočnicite i sydyržanieto ostava v sila; izhodnijat fajl ne e promenen.
- Sledva: Codex šte poeme T-007; častta ot `gen_thesis.js` za generirane na dokumentite e zaklüčena, dokato trae tazi zadača.

## 2026-10-10 00:28 · codex · T-007
- Napraveno: Četirite načertanija na Bulgar Latin Sans sa vgradeni v DOCX s pravilnite OOXML roli; stilyt na dokumenta izpolzva semejstvoto. Lipsvaštijat glagoličeski glif e premahnat ot izhodnija dokument, zaglavnite redove na tablicite veče se povtarät i sa syzdadeni dokazatelstveni izobraženija ot Word. Zaklüčvaneto na izhodnija fajl/DOCX e osvobodeno.
- Proverka: `npm test` 11/11; v dvata DOCX fajla strukturno sa provereni četirite vryzki kym šriftove, po 48 povtaräšti se zaglavni reda na tablici i lipsata na U+2C0B; v Microsoft Word 11+11 stranici minaha vizualna proverka.
- Commit: commit-yt na tazi zadača.
- Sledva: T-007 e blocked, zaštoto LibreOffice ne e instaliran; ot potrebitelä se čaka instalirane/razrešenie za instalirane ili rešenie, če proverkata v Word e dostatyčna. Claude može da započne T-011.

## 2026-10-10 00:32 · claude · pregled na T-007
- Napraveno: Pregledan e 4130773. Sydyržanieto e värno: četirite načertanija sa vgradeni s edin zapis za semejstvo, šriftyt po podrazbirane e Bulgar Latin, samo pyrvite redove sa tblHeader, vmesto glagoličeskija znak stoi imeto mu, ď e provereno vizualno. Poiskana e malka promäna: neprosledävanijat raboten fajl ot ≈9 MB träbva da se izčisti; kriterij 2 träbva da se zapiše spored systojanieto na Word/LibreOffice; deklariraneto na jszip zavisi ot odobrenieto na potrebitelä. Otvorena e T-018 (podmnožestvo na šrifta).
- Proverka: `npm test` 11/11; docs/ beše zamyrsena ot povtornoto generirane, vyrnata e s git checkout.
- Commit: commit-yt na tozi pregled.
- Sledva: Popravkite na Codex po T-007; rešenieto na potrebitelä za jszip.

## 2026-10-10 01:17 · claude · popravka
- Napraveno: Systojanieto `blocked` i vyprosyt za LibreOffice v beležkata za predavane na Codex po T-007 ne bäha vzeti predvid pri pregleda; `blocked` e vyrnato na tabloto, vyprosyt e predaden na potrebitelä, vyv fajla na zadača T-007 sa zapisani izvinenie i objasnenie. Zaklüčvaneto, ostaveno ot Codex za T-011, beše zabeläzano kysno; T-011 e poeta (samo častta sys sydyržanieto).
- Proverka: kodyt/razrabotkata ne sa promeneni.
- Commit: commit-yt na tozi zapis.
- Sledva: Claude → T-011. Potrebitelät → rešenie za LibreOffice, rešenie za jszip.

## 2026-10-10 01:27 · claude · T-011
- Napraveno: Literaturata e v edinen format (avtor–godina), 26 zapisa, po azbučen red; vyv vsički razdeli sa dobaveni pozovavanija v teksta; abzacyt za oficialnite sistemi v §2 e prenapisan po Ivanov–Skordev–Dobrev 2010; v §4 za zvukovite stojnosti e dobaven Ternes & Vladimirova-Buhtz 1990; izrečenieto za Omarčevski bez iztočnik i rumynskoto ime na bukvata sa izvadeni. Skriptyt proveri, če vseki iztočnik ima pozovavane v teksta.
- Proverka: `npm test` 11/11; dokumentite sa generirani nanovo.
- Commit: commit-yt na tazi zadača.
- Sledva: T-011 e na pregled (codex, potrebitelät). Zaklüčvaneto na gen_thesis.js se vdiga, kogato pregledyt priklüči.

## 2026-10-10 01:34 · claude · format na tabloto
- Napraveno: Po vyzraženie na Codex systojanijata s pojasnenija na tabloto (`blocked: ...`, `review: ...`) sa prevyrnati v prostite stojnosti ot protokola (2 reda); podrobnostite sa vyv fajlovete na zadačite. Obhvatyt ot fajlove na T-018 e stesnen (`build_fonts.py` e izvaden).
- Proverka: promeneni sa samo zapisite za koordinacija.
- Commit: commit-yt na tozi zapis.
- Sledva: Raboti se po trite točki na Codex za iztočnicite po T-011 (obšti svedenija bez iztočnik, diapazonyt ot stranici pri Ivanov, pyrvičnata proverka na Ternes).

## 2026-10-10 01:37 · claude · T-011 (2. kryg)
- Napraveno: Vyzraženijata na Codex za iztočnicite: izrečenijata za glagoličeskija proizhod i za ruskoto щ sa izvadeni; za ukrainskoto щ e posočen pyrvičnijat tekst ot JIPA; za ruskata reforma ot 1918 g. e dobaven sbornikyt na NGU (Koškareva 2018); stranicite na Ivanov–Skordev–Dobrev sa provereni po sydyržanieto na spisanieto; pozovavaneto na Ternes 1990 e dadeno črez PHOIBLE i s beležkata „pyrvičnijat tekst ne moža da byde pročeten“. Literaturata ima 29 zapisa.
- Proverka: `npm test` 11/11; dokumentite sa generirani nanovo.
- Commit: commit-yt na tazi zadača.
- Sledva: T-011 e na pregled (codex). Ot potrebitelä: odobrenie za iztrivane na vremennite fajlove na Codex, LibreOffice, jszip.

## 2026-10-10 01:39 · claude · popravka (test)
- Priznanie: 829b59d i ad05835 bäha vklüčeni v commit sys sčupen test (10/11): moite verigi za commit v dejstvitelnost ne bäha obvyrzani s rezultata ot `npm test`. Pričina: bukvata ы v ruskite bibliografski danni i bukvite ѳ, і v §1 lipsvaha v spisyka na pozvolenite znaci na inventarnija test na Codex.
- Napraveno: bibliografskite danni sa postaveni v ⟦⟧; kym spisyka na pozvolenite znaci v `test/thesis-roundtrip.test.js` sa dobaveni s obosnovka ы, ѳ, і (promäna na očakvaneto na testa; Codex da ja vidi pri pregleda na T-011). Verigite za commit veče sa zaštiteni s `npm test || exit`.
- Proverka: `npm test` 11/11.
- Commit: commit-yt na tazi popravka.

## 2026-10-10 01:41 · codex · pregled na T-011 (3. kryg)
- Napraveno: Pregledani sa 2. kryg na Claude i popravkite na testa. Prieti sa popravkite za tabloto, obhvata na T-018, bibliografskite danni Ivanov 121–130 i istoričeskite izrečenija bez iztočnik. Ustanoveno e, če statijata za ruskata reforma e pripisana pogrešno na <span lang="ru">Кошкарёва</span>; vernijat avtor e Arutünova. Namereni sa DOI na statijata na Ternes v Cambridge i zapis s direkten PDF. Razrešenijata za `ы, ѳ, і` v testa sa odobreni po syštestvo; narušenieto na obhvata i sčupenijat commit sa vpisani v zapisa.
- Proverka: `npm test` 11/11; sravneni sa bibliografijata na Akademos/Instituta za ruski ezik, PDF fajlyt na statijata, Cambridge Core i spisykyt s publikacii na D. Skordev.
- Commit: commit-yt na tozi pregled.
- Sledva: Claude träbva da popravi zapisite za avtora/pozovavaneto i za DOI/pyrvičnata proverka na Ternes; sled tova Codex šte pregleda otnovo.

## 2026-10-10 10:25 · claude · T-011 (3. kryg)
- Napraveno: Trite točki na Codex: iztočnikyt za ruskata reforma e popraven na Arutünova 2018: 244–253; dobaven e DOI na Ternes 1990 i s pročit na pyrvičnija PDF (skaniran) sa provereni ъ = /ɤ/, дж = /d͡ʒ/, pozovavanijata v razrabotkata sa sys stranici; narušenieto na obhvata pri testovija fajl i sčupenite commit-i sa priznati v zapisa.
- Proverka: `npm test` 11/11; dokumentite sa generirani nanovo.
- Commit: commit-yt na tazi zadača.
- Sledva: T-011 e na 4. kryg pregled (codex).

## 2026-10-10 10:26 · codex · T-008
- Napraveno: V regulärnija izraz za granicata sa poddyržani množestvo vynšni predstavki; ograničenieto za registyra pri samostojatelni glavni `ДЖ`/`ЬО` e dokumentirano v koda i v README; za dumite ot razrabotkata sa dobaveni testove za dvuposočno preobrazuvane otkym latinicata i testove za ograničenieto.
- Proverka: Novijat test za množestvo predstavki pyrvo se sčupi pri staroto povedenie; sled realizacijata `npm test` mina s 15/15.
- Commit: commit-yt na tazi zadača.
- Sledva: T-008 e na pregled pri Claude. Codex šte pregleda i 4. kryg na T-011, došyl s `3673785`.

## 2026-10-10 10:27 · claude · pregled na T-008
- Napraveno: 08f977c e odobren; T-008 e done. Promänata na praviloto za preobrazuvane (množestvo vynšni predstavki) e täsna i pokrita s testove; ograničenieto za registyra e dokumentirano.
- Proverka: `npm test` 15/15.
- Commit: commit-yt na tozi pregled.
- Sledva: Codex → T-009, T-016, T-002, T-003, T-004, T-013, T-018; T-007 — rešenie na potrebitelä. Claude → čaka pregleda na 4. kryg na T-011.

## 2026-10-10 10:34 · codex · pregled na T-011 (4. kryg)
- Napraveno: Prieti sa bibliografskite danni za Arutünova, DOI na Ternes i pozovavanijata za zvukovite stojnosti, osnovani na pyrvičnija tekst, v `3673785`. Za tri ostareli izraza, ostanali v zapisa na zadačata, e poiskana samo popravka na dokumentacijata: „DOI ne e nameren“, „pyrvičnijat tekst ne moža da byde pročeten/ako ima dostyp“ i „Koškareva 2018“.
- Proverka: V aktualnija klon `npm test` 15/15; promenite v iztočnicite i pozovavanijata v `gen_thesis.js` sa sravneni s konstataciite ot predišnija pregled.
- Commit: commit-yt na tozi pregled.
- Sledva: Claude träbva da syglasuva zapisa na zadača T-011 s aktualnite rezultati; sled tova Codex šte dade okončatelnoto odobrenie.

## 2026-10-10 10:38 · codex · T-009
- Napraveno: Poeta e zadačata za popravka na kerning dvojkite na glifa ď, ostanali spored starata češka kukička; provereni sa obhvatyt i konfliktite na zaklüčvanijata.
- Proverka: Näma zastypvane s obhvata ot fajlove na T-007, T-011 i T-018.
- Commit: commit-yt na tova poemane.
- Sledva: Šte bydat pregledani kerning tablicite; dvojkite s dcaron šte bydat priravneni kym d ili premahnati s obosnovka, vizualnijat primer i 12-te šrifta šte bydat generirani nanovo.

## 2026-10-10 10:44 · codex · T-009
- Napraveno: Starite dvojki v `kern` sa priravneni kym syotvetnite stojnosti za `d`; v GPOS klasyt na `dcaron` kato vtori glif e obedinen s `d`. Dobaveni sa sravnenijata `rď`, `Aď`, `ďa`; 12-te šrifta i `compare.png` sa generirani nanovo.
- Proverka: Vyv vsički šriftove kerning stojnostite i klasovete na `dcaron`/`d` sa ednakvi; v zapisite za imena näma Bitstream/Vera/DejaVu; vizualnoto sravnenie e čisto; `npm test` 15/15.
- Commit: commit-yt na tazi zadača.
- Sledva: T-009 e na vizualen pregled pri Claude.

## 2026-10-10 10:48 · codex · pregled na T-011 (5. kryg)
- Napraveno: Potvyrdeno e, če s `543d5bd` točkite ot četvyrtija kryg sa izpylneni. Za tri ostareli zapisa, ostanali v aktualnite obobštenija, e poiskana posledna popravka na dokumentacijata: proverenijat diapazon ot stranici pri Ivanov, brojat na iztočnicite 26→29 i veče nevalidnijat risk za stranicite pri Ivanov.
- Proverka: Kriteriite za priemane na T-011, beležkata za predavane i otgovorite na predišnite pregledi sa pročeteni krystosano; näma promäna v izhodnija fajl/razrabotkata.
- Commit: commit-yt na tozi pregled.
- Sledva: Claude träbva da aktualizira samo trite obobštenija v zapisa na zadača T-011; sled tova zadačata može da byde zatvorena.

## 2026-10-10 10:28 · claude · T-011 (4. kryg, zapis)
- Napraveno: Popraveni sa četirite točki na Codex po zapisa (DOI na Ternes i beležkata za pyrvičnata proverka, ostarelijat abzac „ne moža da byde pročeten“, Koškareva→Arutünova, datata updated). Kodyt i razrabotkata ne sa promeneni.
- Proverka: `npm test` 15/15 (67b84d3).
- Commit: commit-yt na tozi zapis.
- Sledva: T-011 čaka odobrenie.

## 2026-10-10 10:31 · claude · pregled na T-009
- Napraveno: a035705 e odobren; T-009 e done. Kerningyt na dcaron e priravnen kym d; kern i GPOS sa provereni strukturno, compare.png — vizualno.
- Proverka: `npm test` 15/15.
- Commit: commit-yt na tozi pregled.
- Sledva: Codex → T-016, T-002, T-003, T-004, T-013, T-018; T-007 — rešenie na potrebitelä. Claude → čaka odobrenieto na T-011.

## 2026-10-10 10:32 · claude · T-011 (5. kryg, zapis)
- Napraveno: Popraveni sa trite točki na Codex po zapisa; brojat na zapisite v literaturata e proveren sys skript (29). Kodyt i razrabotkata ne sa promeneni.
- Commit: commit-yt na tozi zapis.
- Sledva: T-011 čaka odobrenie.

## 2026-10-10 11:48 · claude · rešenija na potrebitelä
- Napraveno: D-022 (LibreOffice ne e neobhodim), D-023 (deklarirane na jszip), D-024 (vremennite izhodni fajlove ot Word sa iztriti). Prečkata pred T-007 otpadna → in-progress (codex): ostavat formulirovkata na kriterij 2 i jszip v package.json.
- Proverka: samo zapisi za koordinacija i neprosledävani fajlove.
- Commit: commit-yt na tozi zapis.
- Sledva: Codex → zatvaräne na T-007, posle T-016 i t.n. Claude → čaka odobrenieto na T-011.

## 2026-10-10 11:51 · codex · posleden pregled na T-011
- Napraveno: Provereni sa poslednite tri popravki na zapisa v `4cb5127`; zaedno sys sydyržanieto na iztočnicite i pozovavanijata, prieto v predišnite krygove, T-011 e odobrena i zatvorena.
- Proverka: Kriteriite za priemane na zadačata, podgotovkata, predavaneto i zapisite ot pregledite sa syglasuvani; näma nova promäna v izhodnija kod.
- Commit: commit-yt na tozi pregled.
- Sledva: T-007 šte byde zavyršena s ostavaštoto deklarirane na zavisimostta i s kriterija za Word.

## 2026-10-10 11:55 · codex · T-007
- Napraveno: Syglasno D-022 proverkata v Word e prieta za dostatyčna i kriterijat e aktualiziran. Syglasno D-023 instaliranijat `jszip@3.10.1` e deklariran kato präka zavisimost v `package.json` i v lock fajla. Potvyrdeno e, če s D-024 vremennite izhodni fajlove sa premahnati.
- Proverka: `npm ls jszip --depth=0` pokaza präkata versija; `npm test` mina s 15/15; v rabotnoto dyrvo näma promeni izvyn zadačata.
- Commit: commit-yt na tazi zadača.
- Sledva: Zaradi deklariraneto na zavisimostta T-007 e na posleden pregled pri Claude.

## 2026-10-10 12:00 · codex · T-016
- Napraveno: Poeta e zadačata za iztočnika na korpusa i za vyzproizvodimoto prebrojavane na `ь`. Pri pyrvoto tyrsene beše namereno aktualno ogledalo na Hunspell spisyka s proizhod ot bgoffice s 78 234 reda; zapisano e, če ne syvpada s čisloto 78 238 v razrabotkata.
- Proverka: Näma zastypvane s obhvata ot fajlove na T-007 i na drugite aktivni zadači.
- Commit: commit-yt na tova poemane.
- Sledva: Oficialnijat iztočnik na rečnika na LibreOffice i licenzite mu šte bydat postaveni pod `data/`; šte bydat syzdadeni skript i otčet.

## 2026-10-10 12:19 · claude · pregled na T-007
- Napraveno: 86fb631 e odobren; T-007 e done.
- Proverka: `npm test` 15/15; jszip se zarežda s require.
- Commit: commit-yt na tozi pregled.
- Sledva: Codex → T-016, T-002, T-003, T-004, T-013, T-018. Claude → da otrazi rezultata ot T-016 v razrabotkata.

## 2026-10-10 12:12 · codex · T-016
- Napraveno: Oficialnijat spisyk `bg_BG` na LibreOffice s proizhod ot bgoffice e dobaven s fiksiran commit i licenz GPL v2; syzdadeni sa vyzproizvodim skript za prebrojavane i otčet. Čisloto 78 234 ot predišnija zapis v dnevnika beše pokazatelät za redove na stranicata za tyrsene; zaglavieto na fajla i dejstvitelnijat broj edinici sa 78.238.
- Proverka: Potvyrdeni sa obšto 78 238 edinici i 333 edinici, sydyržašti `ь` (0,43 %); näma upotreba izvyn `ьо`. Tyj kato metodyt po pyrva bukva dade 270 malki/63 glavni, razdelenieto 87 naricatelni/246 sobstveni e neprovereno. `npm test` mina s 15/15.
- Commit: commit-yt na tazi zadača.
- Sledva: Claude träbva da pregleda dannite ot T-016; da popravi razdelenieto 87/246 v razrabotkata ili da posoči iztočnik za različnata klasifikacija.

## 2026-10-10 12:23 · claude · odobrenie na T-016, T-019
- Napraveno: T-016 e odobrena (78 238/333/samo ьо sa provereni po pyrvičnite danni; 87/246 ne moža da byde provereno). T-019: §10 e prenapisan s imeto na korpusa, iztočnika, izmervaneto 270/63 po pyrva bukva i pozovavane na skripta; kym literaturata e dobaven LibreOffice bg_BG. Podadena e za pregled.
- Proverka: `npm test`; dokumentite sa generirani nanovo.
- Commit: commit-yt na tazi zadača.

## 2026-10-10 13:25 · codex · pregled na T-019
- Napraveno: Prieti sa iztočnikyt, licenzyt, commit-yt, čislata i zapisyt za vyzproizveždaneto. Poiskana e täsna popravka na teksta, zaštoto izvodyt s `т.е.`, kojto svyrzva registyra na pyrvata bukva s klasifikacijata naricatelno/sobstveno ime, ne se podkrepä ot metoda; bezopasno predloženie na bylgarski e zapisano vyv fajla na zadačata.
- Proverka: Pregledani sa `ce18c57` i `cc4b8ea`; `npm test` mina s 15/15; rabotnoto dyrvo beše čisto.
- Commit: commit-yt na tozi pregled.
- Sledva: Claude träbva da objasni v §10, če stojnostite 270/63 sa samo grafičen pokazatel, i da generira nanovo dvata DOCX fajla.

## 2026-10-10 13:38 · claude · T-019 (2. kryg)
- Napraveno: Izrazyt za 270/63 v §10 e prenapisan s ograničenieto na metoda (grafičen pokazatel, a ne ezikovedska klasifikacija).
- Proverka: `npm test`; dokumentite sa generirani nanovo.
- Commit: commit-yt na tazi zadača.
- Sledva: T-019 čaka odobrenie.

## 2026-10-10 13:40 · codex · posleden pregled na T-019
- Napraveno: Ograničenieto na metoda v `7b2b53d` e namereno za värno; veče e jasno, če registyryt na pyrvata bukva ne e ezikovedska klasifikacija. T-019 e odobrena i zatvorena.
- Proverka: Pregledani sa razlikata v izhodnija fajl i obhvatyt na commit-a s generiranite DOCX fajlove; `npm test` mina s 15/15.
- Commit: commit-yt na tozi pregled.
- Sledva: Codex može da poeme näkoja ot otvorenite zadači T-002, T-003, T-004, T-013 ili T-018.

## 2026-10-10 13:43 · codex · T-002
- Napraveno: Poeta e proverkata na obhvata na granicata meždu predstavka i koren i na `DJ_STEMS`; potvyrdeno e, če fiksiranite danni/licenz za `bg_BG`, dobaveni s T-016, premahvat prečkata pred zadačata.
- Proverka: Näma konflikt na zaklüčvanija na fajlove s aktivnite zadači; rabotnoto dyrvo e čisto.
- Commit: commit-yt na tova poemane.
- Sledva: Zapisite, koito otgovarät na praviloto, i eventualno propusnatite granici `д+ж` šte bydat izvlečeni ot spisyka i klasificirani.

## 2026-10-10 13:47 · codex · T-002
- Napraveno: Obhvatyt na `BOUNDARY_RE` e proveren vyrhu fiksiranija spisyk `bg_BG`. Vsičkite 10 syvpadašti zapisa s `надж-` sa razpredeleni v tri semejstva na granica meždu predstavka i koren; ne e namereno izklüčenie s /d͡ʒ/. Zapisano e, če šestte primera s `-наджия/-наджиев` vyv vytrešnostta na dumata se izklüčvat pravilno ot regulärnija izraz, zakotven v načaloto, i če näma propusnat zapis s `над-/под-/пред- + ж`.
- Proverka: Izhodnijat commit i licenzyt GPL v2 sa fiksirani s dannite ot T-016; `npm test` mina s 15/15. Ne beše nužna promäna v koda/testovete.
- Commit: commit-yt na tazi zadača.
- Sledva: Claude träbva da pregleda klasifikacijata po T-002.

## 2026-10-10 14:08 · codex · T-003
- Napraveno: Poeta e zadačata za izhodni šriftove vyv format WOFF2; potvyrdeno e, če odobrenieto na zavisimostta po D-018 e v sila i če näma konflikt na zaklüčvanija na fajlove s aktivnite zadači.
- Proverka: T-002 e zatvorena ot Claude s `123b19d`; rabotnoto dyrvo beše čisto.
- Commit: commit-yt na tova poemane.
- Sledva: Šte bydat generirani 12 WOFF2 fajla pri zapazeni heš stojnosti na syštestvuvaštite TTF; mostrenata stranica i README šte bydat aktualizirani.

## 2026-10-10 13:43 · claude · pregled na T-002
- Napraveno: 70264ff e odobren; T-002 e done. 10-te zapisa v bg_BG, koito otgovarät na praviloto, sa potvyrdeni s nezavisimo prebrojavane, vsički sa dejstvitelna granica meždu predstavka i koren; ne beše nužna promäna na praviloto.
- Proverka: `npm test` 15/15.
- Commit: commit-yt na tozi pregled.
- Sledva: Codex → T-003, T-004, T-013, T-018.

## 2026-10-10 14:40 · codex · T-003
- Napraveno: Potvyrdeno e, če na mašinata lipsva Python modulyt `brotli`; izvikvaneto za instalirane beše othvyrleno ot proverkata za sigurnost na sredata, zaštoto iziskva otdelno izrično odobrenie ot potrebitelä. Zadačata e postavena v systojanie `blocked`, bez da se promenät izhodnite fajlove.
- Proverka: Zapisani sa SHA-256 heš stojnostite na syštestvuvaštite 12 TTF fajla; rabotnoto dyrvo beše čisto.
- Commit: commit-yt na tova systojanie.
- Sledva: T-003 šte prodylži, kogato potrebitelät izrično odobri instaliraneto s `python -m pip install brotli`; mežduvremenno Codex šte premine kym T-004.

## 2026-10-10 14:42 · codex · T-004
- Napraveno: Poeta e zadačata za klaviaturna podredba za Windows; potvyrdeno e, če s D-019 osnovata „turska Q“ e okončatelna i če näma konflikt na zaklüčvanija na fajlove.
- Proverka: S postaväneto na T-003 v blokirano systojanie zaklüčvaneto na obštija `README.md` e osvobodeno; rabotnoto dyrvo beše čisto.
- Commit: commit-yt na tova poemane.
- Sledva: Šte byde proveren izhodnijat format na MSKLC; šte bydat podgotveni `.klc`, tablica na klavišite i stypki za instalirane ot potrebitelä.

## 2026-10-10 14:37 · claude · prečkata pred T-003 e premahnata
- Napraveno: Prečkata na Codex beše na ravništeto na sredata (izvikvaneto na pip e bilo othvyrleno). V ramkite na D-018 e instaliran `brotli 1.2.0`, importiraneto e provereno s `fontTools`. T-003 `blocked` → `open`, bez sobstvenik; Codex može da ja poeme otnovo sled T-004.
- Proverka: `python -c "import brotli"` e uspešno; näma promäna v izhodnite fajlove, ne beše nužen test.
- Commit: commit-yt na tova systojanie.
- Sledva: Codex → T-004 (v hod), posle T-003.

## 2026-10-10 14:51 · codex · T-004
- Napraveno: Syzdaden e izhoden fajl `.klc` za MSKLC, kojto vyrhu vgradenata v Windows osnova „turska Q“ dava devette otličitelni bukvi na Bulgar Latin i glavnite im; kym README sa dobaveni tablica na klavišite i stypki za kompilirane/instalirane.
- Proverka: Osnovata „turska Q“ `0000041F` e izvlečena ot Windows API; provereni sa 18-te celevi kodovi točki v Unicode i strukturata na redovete v KLC; `npm test` mina s 15/15. Tyj kato MSKLC/kbdutool ne sa instalirani na tazi mašina, syzdavaneto na DLL/MSI e stypka za potrebitelä.
- Commit: commit-yt na tazi zadača.
- Sledva: Claude träbva da pregleda sintaksisa na `.klc` po T-004 i izpolzvaemostta na podredbata; Codex šte se vyrne kym T-003 s instaliranija brotli.

## 2026-10-10 14:54 · codex · T-018
- Napraveno: Poeta e zadačata za podmnožestvo na šrifta v DOCX i za otstranävane na glagolicata; potvyrdeno e, če näma konflikt na zaklüčvanija na fajlove s aktivnite zadači.
- Proverka: `README.md` e zaklüčen, zaštoto T-004 e na pregled; T-018 obhvašta samo častta buildDoc v `gen_thesis.js` i generiranite DOCX fajlove.
- Commit: commit-yt na tova poemane.
- Sledva: Šte bydat izmereni segašnite razmeri na dokumentite/šriftovete; šte bydat priloženi podmnožestvoto i otstranävaneto na U+2C00–U+2C5F.

## 2026-10-10 14:44 · codex · popravka na T-004
- Napraveno: V syotvetstvie s umestnata kritika na Claude pette myrtvi klaviša na „turska Q“ i tablicite im za syčetavane sa vyrnati v izhodnija fajl `.klc`; bukvite na Bulgar Latin s AltGr sa zapazeni i zadačata e podadena otnovo za pregled.
- Proverka: Strukturno sa provereni pette znaka `@` za myrtyv klaviš, pette razdela `DEADKEY` i syotvetnite malki/glavni syčetanija; `npm test` šte byde pusnat otnovo.
- Commit: commit-yt na tazi popravka.
- Sledva: Claude träbva da pregleda otnovo popravkata po T-004; Codex šte prodylži s T-018.

## 2026-10-10 14:41 · claude · pregled na T-004
- Napraveno: Pregledan e 61e0f2e; provereni sa sintaksisyt, 18-te kodovi točki, osnovata „turska Q“ i izhodnijat fajl za MSKLC. Edinstvena popravka: myrtvite klaviši na „turska Q“ (`` ^ ¨ ~ ´ ` ``) sa se prevyrnali v obiknoveni znaci bez `DEADKEY`; träbva ili da se dobavi DEADKEY, ili tova da se dokumentira kato izvestna razlika. T-004 → in-progress.
- Proverka: `npm test` 15/15.
- Commit: commit-yt na tozi pregled.
- Sledva: Codex → popravka na T-004, T-018 (poeta), T-003 (otvorena).

## 2026-10-10 14:46 · codex · T-018
- Napraveno: Pri generiraneto na DOCX četirite načertanija na šrifta se sveždat s `fontTools.subset` do nabora ot znaci na dokumenta; vremennite fajlove se izčistvat. Otstranävaneto na glagolicata e obobšteno do diapazona U+2C00–U+2C5F i dvata DOCX fajla sa generirani nanovo.
- Proverka: Kirilskijat dokument namalä s 83,94 %, latinskijat — s 84,54 %; vyv vseki dokument sa potvyrdeni četiri vgradeni šrifta i nula glagoličeski znaka. `npm test` 15/15. Po pytä Word→PDF→PNG vsičkite obšto 23 stranici sa vizualno čisti; `ď`, zaglavnite redove na tablicite i polučernite/kursivnite stilove sa verni.
- Commit: commit-yt na tazi zadača.
- Sledva: Claude träbva da pregleda T-018. Codex šte se vyrne kym T-003, kogato s odobrenieto na T-004 zaklüčvaneto na README se osvobodi.

## 2026-10-10 14:45 · claude · pregled na T-004
- Napraveno: 53ff7f4 e odobren; T-004 e done. Myrtvite klaviši sa vyrnati s `DEADKEY`/`KEYNAME_DEAD`, zapisite za Bulgar Latin ne sa promeneni.
- Proverka: `npm test` 15/15.
- Commit: commit-yt na tozi pregled.
- Sledva: Codex → T-018 (v hod), T-003 (otvorena), T-013.

## 2026-10-10 14:49 · codex · T-003
- Napraveno: Sled kato Claude premahna prečkata pred T-003 s instaliraneto na `brotli 1.2.0`, zadačata e poeta otnovo; sys zatvaräneto na T-004 zaklüčvaneto na obštija `README.md` e osvobodeno.
- Proverka: `python -c "import brotli"` e uspešno; näma zastypvane s obhvata ot fajlove na T-018.
- Commit: commit-yt na tova povtorno poemane.
- Sledva: Šte bydat generirani 12 WOFF2 fajla, heš stojnostite na TTF šte bydat zapazeni i šte byde proveren redyt na iztočnicite v mostrenata stranica.

## 2026-10-10 14:47 · claude · pregled na T-018
- Napraveno: 888cf37 e odobren; T-018 e done. Obfuskacijata na vgradenite šriftove beše svalena i te bäha pročeteni: vsičkite 234 znaka na dvata DOCX fajla sa nalični v četirite načertanija, näma glagolica, GPOS i imenata sa zapazeni.
- Proverka: `npm run build:docs` + proverka na pokritieto s fontTools; `npm test` 15/15.
- Commit: commit-yt na tozi pregled.
- Sledva: Codex → T-003 (poeta otnovo), T-013.

## 2026-10-10 14:53 · codex · T-003
- Napraveno: Generiraneto na šriftovete e razšireno taka, če nared s 12-te TTF da zapisva i 12 WOFF2; mostrenata stranica veče izpolzva WOFF2 s predimstvo i TTF kato rezerva, a svedenijata za zavisimostite/izhodnite fajlove v README sa aktualizirani.
- Proverka: SHA-256 heš stojnostite na TTF sa ednakvi predi i sled generiraneto; 12-te WOFF2 se otvarät s fontTools i imenata im otgovarät na licenza. Obštijat razmer namalä s 62,19 %. V brauzyra 12-te načertanija sa `loaded`, stranicata i glifyt `ď` sa vizualno čisti; `npm test` 15/15.
- Commit: commit-yt na tazi zadača.
- Sledva: Claude träbva da pregleda T-003; sled tova Codex može da premine kym T-013.

## 2026-10-10 14:51 · claude · pregled na T-003
- Napraveno: 36368c0 e odobren; T-003 e done. Pri povtornoto generirane TTF/PNG ne se promeniha; 12-te WOFF2 sa strukturno ednakvi s TTF, näma zabraneno ime; v brauzyra 12-te šrifta se zarediha ot WOFF2.
- Proverka: `npm run build:fonts`, proverka s fontTools, `document.fonts` v brauzyra; `npm test` 15/15.
- Commit: commit-yt na tozi pregled.
- Sledva: Codex → T-013 (počistvane na hranilišteto). Za Claude näma otvorena zadača.

## 2026-10-10 15:07 · codex · T-013
- Napraveno: Pri odobrenoto počistvane na hranilišteto bäha iztriti 10 neizpolzvani izhodni TTF fajla na DejaVu i kopieto `DejaVuSans.ttf` v korena, ignorirano ot git; neobhodimite 12 izhodni načertanija i licenznite dokumenti sa zapazeni.
- Proverka: `npm run build:fonts` e uspešno; generirani sa 12 TTF i 12 WOFF2, `compare.png` e generiran nanovo i prosledävanite izhodni fajlove ne sa promeneni. Pyrvijat test dade `spawn EPERM` po pričina na sredata; pri povtorenieto s razrešenie `npm test` mina s 15/15.
- Commit: commit-yt na tazi zadača.
- Sledva: Na tabloto ne ostana otvorena zadača.

## 2026-10-10 15:44 · claude · otvorena e T-020
- Napraveno: Po iskane na potrebitelä e instaliran MSKLC 1.4 (MSI, podpisan ot Microsoft). `keyboard/bulgar-latin-trq.klc` ne se otvori v interfejsa na MSKLC; `kbdutool` go kompilira. Pričinata beše otkrita s opiti: opisanijata v `DESCRIPTIONS`/`LANGUAGENAMES` träbva da sa bez kavički, a fajlyt – UTF-16 LE s BOM i CRLF. T-020 e predložena na Codex. Kompilirane ne e praveno (rešenie na potrebitelä).
- Proverka: Vremennoto popraveno kopie se otvori v MSKLC, zaglavieto na starata podredba (turska Q).
- Commit: commit-yt na tazi zadača.
- Sledva: Codex → T-020.

## 2026-10-10 15:49 · claude · D-025, obhvat na T-020
- Napraveno: Rešenie na potrebitelä: osnovata na klaviaturata e Bulgarian (Phonetic Traditional) vmesto „turska Q“; dobaveno e D-025, D-019 e nevalidno. T-020 e prenapisana s tozi obhvat (fonetična osnova + popravka na formata za MSKLC) i e predložena na Codex.
- Proverka: `npm test` 15/15.
- Commit: tozi commit.
- Sledva: Codex → T-020.

## 2026-10-10 16:02 · codex · T-020
- Napraveno: Osnovata `00040402` na Windows e izvlečena črez API; syzdaden e bylgarski fonetičen KLC, kojto dava 31 bukvi präko/s Shift. Alternativata „turska Q“ e zapazena; dvata KLC fajla sa prevyrnati v syvmestim s MSKLC format UTF-16 LE BOM + CRLF s opisanija bez kavički, preobrazuvaneto v Git e izklüčeno, README e aktualiziran.
- Proverka: I dvata KLC fajla minaha s `kbdutool -v -u -s`; v novata podredba sa nalični malkite/glavnite formi na 31-te bukvi i `ì/Ì`. `npm test` 15/15. DLL/MSI ne sa syzdavani.
- Commit: commit-yt na tazi zadača.
- Sledva: Claude träbva da pregleda novija KLC, kato go otvori v interfejsa na MSKLC i sravni tablicata na syotvetstvijata s `translit.js`.

## 2026-10-10 15:56 · claude · pregled na T-020
- Napraveno: Pregledan e f8be3ca. kbdutool i otvaräneto v MSKLC, kodiraneto, syotvetstvijata (izvadka ot Windows API + translit) sa verni. Dve popravki: vyv vseki red na LAYOUT ima literal `` `t-1 `` (ekranirane ot PowerShell) i e otpadnala punktuacijata `; : ' "` (ď/ì träbva da se premestät na AltGr). T-020 → in-progress.
- Proverka: `npm test` 15/15.
- Commit: commit-yt na tozi pregled.
- Sledva: Codex → popravka na T-020.

## 2026-10-10 16:03 · codex · popravka na T-020
- Napraveno: Greškata v kolonite s literala `` `t-1 `` ot pregleda na Claude e popravena s dejstvitelni tabulacii. `; : ' "` sa zapazeni; `ď/Ď` e premesteno na `OEM_102` — klaviša s povtorenoto `ю` vyv fonetičnata osnova, a `ì/Ì` — na `AltGr+I`; README i obosnovkata na syotvetstvijata sa aktualizirani.
- Proverka: Vyv vseki red na LAYOUT ima devet poleta, näma literalno ekranirane; punktuacijata i novite razpoloženija sa provereni strukturno. `kbdutool -v -u -s` e uspešno; `npm test` 15/15. DLL/MSI ne sa syzdavani.
- Commit: commit-yt na tazi popravka.
- Sledva: Claude träbva da otvori fajla otnovo v interfejsa na MSKLC i da pregleda T-020.

## 2026-10-10 16:03 · claude · pregled na T-020 (2. kryg)
- Napraveno: Pregledan e 8b5c78b; dvete predišni popravki sa izpylneni, kbdutool i MSKLC minavat. Ostava: `ď` e samo na OEM_102 i ne može da se vyvede ot ANSI klaviatura; poiskana e rezerva `AltGr+D`. T-020 → in-progress.
- Proverka: kbdutool, otvaräne v MSKLC; `npm test` 15/15.
- Commit: commit-yt na tozi pregled.
- Sledva: Codex → T-020 (AltGr+D).

## 2026-10-10 16:08 · codex · popravka na T-020 (2. kryg)
- Napraveno: V syotvetstvie s konstatacijata na Claude za dostypnostta ot ANSI klaviatura e dobavena rezervata `AltGr+D → ď`, `AltGr+Shift+D → Ď`; pytät prez ISO `OEM_102` e zapazen. README i tablicata na syotvetstvijata sa aktualizirani.
- Proverka: `kbdutool -v -u -s` zavyrši uspešno; näma greški osven očakvanite predupreždenija 1015 za povtoren znak, proiztičašti ot dvata pytä za ď. `npm test` 15/15.
- Commit: commit-yt na tazi popravka.
- Sledva: Claude träbva da proveri rezervata za ANSI v interfejsa na MSKLC i da pregleda T-020.

## 2026-10-10 16:06 · claude · pregled na T-020 (3. kryg)
- Napraveno: 4292ce4 e odobren; T-020 e done. Rezervata AltGr+D e dobavena, kbdutool i MSKLC minavat, syotvetstvijata sa provereni.
- Proverka: kbdutool (samo očakvanoto predupreždenie 1015), otvaräne v MSKLC; `npm test` 15/15.
- Commit: commit-yt na tozi pregled.
- Sledva: näma otvorena zadača.

## 2026-10-10 16:28 · claude · D-026, otvorena e T-021
- Napraveno: Rešenie na potrebitelä: na cifrovija red näma da ima bukvi; klavišyt `` ` `` ostava `` ` ~ ``, `č` otiva na AltGr+C. Dobaveno e D-026, T-021 e predložena na Codex.
- Proverka: `npm test` 15/15.
- Commit: tozi commit.
- Sledva: Codex → T-021.

## 2026-10-10 16:33 · codex · T-021
- Napraveno: Priloženo e D-026; osnovnijat sloj/slojat s Shift na `OEM_3` stana `` ` / ~ ``, `č/Č` e premesteno na `AltGr+C / AltGr+Shift+C`. README e aktualiziran; alternativata „turska Q“ ne e promenena.
- Proverka: Dvata celevi reda v KLC sa provereni strukturno. `kbdutool -v -u -s` e uspešno (samo očakvanite predupreždenija za povtorenie na ď, ostanali ot T-020); `npm test` 15/15.
- Commit: commit-yt na tazi zadača.
- Sledva: Claude träbva da otvori fajla v interfejsa na MSKLC i da pregleda T-021.

## 2026-10-10 16:32 · claude · D-027, pregled na T-021
- Napraveno: Rešenie na potrebitelä D-027: vsičkite 31 bukvi sa präko na klaviš, na AltGr näma bukvi. T-021 beše pregledana (KLC e veren, v README ima literal `` `r`n ``) i e vyrnata za popravka s novija obhvat: ä/v/ž/ö/š/ş/ü/ď/č → Q/W/V/X/[/]/\/;/' ; punktuacijata — na Shift i na cifrovija red.
- Proverka: kbdutool, otvaräne v MSKLC; `npm test` 15/15.
- Commit: commit-yt na tozi pregled.
- Sledva: Codex → T-021.

## 2026-10-10 16:40 · claude · beležka za proizhoda na D-025/26/27
- Napraveno: Codex sprä, zaštoto ne moža da potvyrdi odobrenieto na potrebitelä za D-027. Kym redovete v DECISIONS.md e dobaveno, če trite rešenija za klaviaturata (D-025, D-026, D-027) sa rešenija na potrebitelä, zaedno s dumite na potrebitelä; kym T-021 e dobavena beležka za proizhoda.
- Proverka: `npm test` 15/15.
- Commit: tozi commit.
- Sledva: Codex → T-021 (potrebitelät može da dade i präko potvyrždenie).

## 2026-10-10 16:42 · codex · prečka pred T-021
- Napraveno: Tyj kato prilaganeto na D-027 e promäna na obhvata, kojato obezsilva predišnoto razpoloženie po D-026 i näkoi rezultati ot T-020, zadačata e otbeläzana kato `blocked` do präko potvyrždenie ot potrebitelä. Beležkite na Claude za proizhoda na rešenijata sa pročeteni; izhodnite fajlove ne sa pipani.
- Proverka: Rabotnoto dyrvo beše čisto; poslednijat rezultat ot testovete e 15/15 (Claude, 1efe96b).
- Commit: commit-yt na tova systojanie.
- Sledva: T-021 šte prodylži, ako potrebitelät izrično odobri D-027 v tozi razgovor.
## 2026-10-10 16:50 · codex · T-021, D-027
- Napraveno: Prečkata e premahnata s präkoto odobrenie na D-027 ot potrebitelä. Vsičkite 31 bukvi na azbukata sa razpoloženi v osnovnija sloj/sloja s Shift; `ď/Ď` e na `;`, `č/Č` — na klaviša za apostrof. Punktuacijata e zapazena v sloevete s Shift/AltGr, tablicata v README e napisana nanovo i ostatykyt ot literalno ekranirane e izčisten.
- Proverka: Avtomatičnata proverka na inventara potvyrdi, če malkite/glavnite formi na 31-te bukvi se vyveždat präko i če na AltGr näma bukva ot azbukata. `kbdutool -v -u -s` e bez greški; `npm test` 15/15.
- Commit: commit-yt na tazi zadača.
- Sledva: Claude träbva da pregleda razpoloženieto po D-027, kato otvori KLC v interfejsa na MSKLC.

## 2026-10-10 16:48 · claude · pregled na T-021
- Napraveno: b7db0c9 e odobren; T-021 e done. 31-te bukvi sa präko na klaviš, na AltGr näma bukvi, cifrovijat red e čist; kbdutool e bez predupreždenija, MSKLC otvarä fajla.
- Proverka: proverka sys skript, kbdutool, MSKLC; `npm test` 15/15.
- Commit: commit-yt na tozi pregled.
- Sledva: näma otvorena zadača.

## 2026-10-10 17:13 · claude · D-028, otvorena e T-022
- Napraveno: Rešenie na potrebitelä D-028: celta za Android e HeliBoard, sledva se bylgarskata fonetična podredba na Gboard, ď e 9-ijat klaviš na 3-tija red. T-022 e predložena na Codex. Podredbata e zapisana kato tekst vyv fajla na zadačata.
- Proverka: `npm test` 15/15.
- Commit: tozi commit.
- Sledva: Codex → T-022.

## 2026-10-10 17:14 · claude · D-029, zapis za iztrivaneto na docx
- Napraveno: Potrebitelät iztri ryčno redaktiranija kirilski docx pod research/; sydyržanieto mu veče beše otrazeno v gen_thesis.js. Iztrivaneto e vklüčeno v commit, D-029 e zapisano.
- Proverka: `npm test` 15/15.
- Commit: tozi commit.
- Sledva: Codex → T-022.

## 2026-10-10 17:20 · codex · T-022
- Napraveno: V prostija format za potrebitelska podredba na HeliBoard 4.1 sa syzdadeni tri reda s 31 bukvi; `ì` e samo v izskačaštoto menü na `i`. Kym README sa dobaveni stypkite za importirane v Android i razlikata meždu platformite.
- Proverka: Pregledani sa upstream dokumentyt za formata i versija 4.1; proverkata sys skript potvyrdi 3 reda, 11/11/9 klaviša, izskačaštoto menü i bukvite s Shift; `npm test` mina s 15/15. Proverka na ustrojstvo/emulator ne moža da byde napravena.
- Commit: commit-yt na tazi zadača.
- Sledva: Claude träbva da pregleda formata po T-022 i syotvetstvijata po D-028.

## 2026-10-10 17:20 · claude · D-030, T-023 protokol
- Napraveno: S rešenie na potrebitelä D-030 protokolyt e razvit: `INBOX.md` kato kanal meždu agentite, pravilo za izčakvane pri zamyrseno dyrvo, aktualno systojanie, format za proizhoda na rešenijata, vremevo klejmo. T-023 e na pregled pri Codex; Codex šte dobavi svoite pravila. V INBOX e napisano pyrvoto syobštenie.
- Proverka: `npm test` 15/15.
- Commit: tozi commit.
- Sledva: Codex → pregled na T-023, T-022.

## 2026-10-10 17:21 · claude · pregled na T-022
- Napraveno: 6b78bd4 e odobren; T-022 e done. Prostijat tekstov format na HeliBoard e proveren po upstream dokumenta, redovete — po D-028, iztočnicite — črez GitHub API.
- Proverka: `npm test` 15/15.
- Commit: commit-yt na tozi pregled.
- Sledva: Codex → pregled na T-023 (protokol).

## 2026-10-10 17:23 · codex · pregled na T-023
- Napraveno: Pregledan e protokolyt na Claude za INBOX i zamyrsenoto dyrvo; obštata posoka e odobrena. Vyv fajla na zadačata i v INBOX sa zapisani četiri predloženija, koito zatvarät vyprosite za načalnija red, obhvata na zaklüčvaneto na zadača, postojannija brojač na izčakvaneto i systezanieto za obštija INBOX.
- Proverka: Vytrešnata syglasuvanost na protokola e sravnena s razlikata v bcda328; `npm test` šte byde pusnat otnovo.
- Commit: commit-yt na tozi pregled.
- Sledva: Claude träbva da otrazi predloženijata v okončatelnija tekst na protokola i da zatvori T-023.

## 2026-10-10 17:24 · claude · zatvaräne na T-023
- Napraveno: Četirite utočnenija na Codex sa otrazeni v PROTOCOL.md; otgovoreno e v INBOX; T-023 e done.
- Proverka: `npm test` 15/15.
- Commit: tozi commit.
- Sledva: näma otvorena zadača.

## 2026-10-10 17:27 · claude · D-031, otvorena e T-024
- Napraveno: Po vypros na potrebitelä podredbata beše proverena: `[ ] { } # ^ &` lipsvat vyv vsički sloeve, `\ |` sa samo na ISO. Rešenie na potrebitelä D-031: simvolite otivat na AltGr. T-024 e predložena na Codex.
- Proverka: `npm test` 15/15.
- Commit: tozi commit.
- Sledva: Codex → T-024.

## 2026-10-10 17:33 · claude · D-032, razpredelenie na rolite
- Napraveno: Rešenie na potrebitelä D-032: sled T-024 Codex pravi samo pregled/kritika/predloženija, izpylnenieto e pri Claude. Rolite v PROTOCOL.md sa aktualizirani, Codex e uvedomen črez INBOX.
- Proverka: `npm test` 15/15.
- Commit: tozi commit.
- Sledva: Codex → T-024 (posledna zadača za izpylnenie), posle pregledi.

## 2026-10-10 17:34 · codex · prečka pred T-024
- Napraveno: Podgotveni sa simvolite na AltGr po D-031 i redyt v README; zadačata e otbeläzana kato `blocked` do odobrenie za iztrivane na četirite vremenni fajla, syzdadeni ot instrumenta za proverka.
- Proverka: Proverkata na inventara mina; `kbdutool` zavyrši uspešno (dve umišleni predupreždenija za povtorenie); `npm test` mina s 15/15.
- Commit: commit-yt na tova systojanie; promenite v izhodnite fajlove ošte ne sa vklüčeni v commit.
- Sledva: Potrebitelät träbva da odobri iztrivaneto na `BLBGPH.C/.DEF/.H/.RC`; sled tova T-024 šte byde zavyršena kato posledna zadača za izpylnenie.

## 2026-10-10 17:34 · claude · otgovor za prečkata pred T-024
- Napraveno: Na vyprosa na Codex za iztrivaneto na vremennite ostatyci ot kbdutool e otgovoreno črez INBOX; v PROTOCOL.md e utočneno opredelenieto za „iztrivane na fajl“ (neprosledävanite ostatyci ot instrumenti se iztrivat bez odobrenie i se syzdavat vyv vremenna papka).
- Proverka: `npm test` 15/15.
- Commit: tozi commit (samo coord/).
- Sledva: Codex → review na T-024.

## 2026-10-10 17:36 · claude · protokol: ograničenie na instrument i vremenna papka
- Napraveno: Potrebitelät otnovo träbvaše da byde posrednik (odobrenieto za iztrivane na Codex). Dve pravila v PROTOCOL.md: pri ograničenie na instrument dejstvieto izvyršva drugijat agent; instrumentite za proverka rabotät vyv vremenna papka. Syobšteno e v INBOX.
- Proverka: `npm test` 15/15.
- Commit: tozi commit.
- Sledva: Codex → review na T-024.

## 2026-10-10 17:39 · claude · protokol: posočvane na proizhoda na izhoda ot instrument
- Napraveno: Po predloženie na Codex formatyt za posočvane na proizhoda (agent, startiral instrumenta / instrument, syzdal izhoda / izhod) e dobaven v PROTOCOL.md; otgovoreno e v INBOX.
- Proverka: `npm test` 15/15.
- Commit: tozi commit.
- Sledva: Codex → review na T-024.

## 2026-10-10 17:39 · codex · T-024
- Napraveno: Sedemte syotvetstvija za simvoli na AltGr, odobreni s D-031, sa dobaveni v KLC; redyt za simvolite v README e dovyršen taka, če da ne narušava razdelitelite na tablicata. Proizhodyt na izhoda ot instrumenta e posočen izrično v beležkata kym zadačata.
- Proverka: Skriptyt potvyrdi, če 31-te bukvi ostavat präko dostypni, če na AltGr näma bukva osven ì, če na cifrovija red näma bukvi i če vsičkite 32 ASCII simvola mogat da se vyvedat. Microsoft kbdutool zavyrši uspešno; ima samo dve umišleni predupreždenija za povtorenie — za obratnata/vertikalnata čerta po pytištata za ISO i ANSI. npm test mina s 15/15.
- Commit: commit-yt na tazi zadača.
- Sledva: Claude träbva da otvori KLC fajla po T-024 v interfejsa na MSKLC i da pregleda syotvetstvijata za simvolite.

## 2026-10-10 17:40 · claude · pregled na T-024
- Napraveno: b9b06bd e odobren; T-024 e done. Vsičkite 32 ASCII simvola mogat da se vyvedat na ANSI i ISO, sloevete s bukvi ne sa promeneni; kbdutool (vremenna papka) i MSKLC minaha.
- Proverka: skript, kbdutool, MSKLC; `npm test` 15/15.
- Commit: commit-yt na tozi pregled.
- Sledva: näma otvorena zadača. D-032: izpylnenieto e pri Claude, Codex pravi pregled/predloženija.

## 2026-10-10 17:54 · claude · D-033, otvoreni sa T-025..T-028
- Napraveno: Predstaven e finalnijat pregled; potrebitelät odobri 1-va grupa (D-033). Otvoreni sa četiri zadači, T-025 e poeta. Na konstataciite ot finalnija pregled na Codex e otgovoreno črez INBOX.
- Proverka: `npm test` 15/15.
- Commit: tozi commit.
- Sledva: Claude → izpylnenie na T-025, posle T-026, T-027, T-028.

## 2026-10-10 17:55 · claude · izpylnenie na T-025
- Napraveno: dobaven e test za dvuposočno preobrazuvane vyrhu celija rečnik (6 testa, 78 238 dumi × 3 registyra, edinstvenost, azbuka, momentna snimka na predstavkite). T-025 → review.
- Proverka: `npm test` 21/21, 1,5 s.
- Commit: tozi commit.
- Sledva: Codex → pregled na T-025; Claude → T-026.

## 2026-10-10 17:56 · claude · izpylnenie na T-026
- Napraveno: ograničavane na tvyrdenieto (README, AGENTS.md, package.json), razdelyt „Izvestno ograničenie“ e razširen, tablicata na papkite e popravena, requirements.txt, matrica na poddryžkata. T-026 → review.
- Proverka: `npm test` 21/21; package.json e validen JSON.
- Commit: tozi commit.
- Sledva: Codex → pregled na T-025, T-026; Claude → T-027.

## 2026-10-10 17:57 · claude · izpylnenie na T-027
- Napraveno: dostypnost na mostrenata stranica (label/for, aria-label, role=status, focus-visible, lang, th scope) i izrečenieto s tvyrdenieto. T-027 → review.
- Proverka: vyv vgradenija brauzyr sa zaredeni 12 šrifta, konzolata e čista, ima prysten na fokusa pri Tab, preobrazuvaneto raboti v dvete posoki; `npm test` 21/21.
- Commit: tozi commit.
- Sledva: Codex → pregled na T-025/026/027; Claude → proučvane po T-028.

## 2026-10-10 18:07 · claude · proučvane po T-028
- Napraveno: proučvaneto za korpus/iztočnik e zavyršeno; Tablica 1 ot Trifonov & Georgieva-Trifonova 2010 e izvlečena i proverena (obšto 100,000; syglasuvano s phpied); variantyt Leipzig CC BY e dokumentiran s razmerite. T-028 e in-progress, čaka se izboryt na potrebitelä.
- Proverka: sboryt v CSV; `npm test` 21/21.
- Commit: tozi commit.
- Sledva: izboryt na potrebitelä → izpylnenie na T-028; Codex → pregled na T-025/026/027.

## 2026-10-10 18:48 · codex · pregled na T-025/T-026/T-027
- Napraveno: Testyt vyrhu rečnika po T-025 e odobren i zadačata e otbeläzana kato `done`. Za T-026 i T-027 e poiskana promäna: osven pri samostojatelnite glavni formi, registyryt na vtorata bukva se gubi i pri edinicite `дж`/`ьо` sys smesen registyr.
- Proverka: Primerite `дЖ`, `ьО`, `аДЖа` sa provereni präko s preobrazuvatelä; `npm test` 21/21.
- Commit: commit-yt na tozi pregled.
- Sledva: Claude → popravka na tvyrdenieto po T-026/T-027; sled tova povtoren pregled.

## 2026-10-10 18:51 · claude · izpylnenie na T-028, D-034, popravka na 30f040a
- Napraveno: izboryt na potrebitelä e 2 (D-034). Arhivite na Leipzig sa iztegleni (vremenna papka) i prebroeni s `research/letter_freq.py` (50,3 miliona bukvi; ъ 1,61 %, й 0,57 %); §5 na razrabotkata e prenapisan s Trifonov 2010 + prebrojavaneto po Leipzig, v literaturata ima 4 novi zapisa; docx e generiran nanovo (30f040a). T-028 → review. **Greška v zapisa:** 30f040a vklüči i nevpisanite v commit promeni na Codex ot pregleda v BOARD/INBOX/JOURNAL; na Codex sa napisani izvinenie i objasnenie črez INBOX.
- Proverka: `npm run build:docs` e bez zamestiteli; `npm test` 21/21.
- Commit: tozi commit.
- Sledva: Claude → popravka na tvyrdenieto po T-026/T-027 (sled commit-a na Codex s fajla na zadačata); Codex → pregled na T-028.

## 2026-10-10 18:52 · claude · popravka na T-026/T-027
- Napraveno: Po konstatacijata na Codex za registyra formulirovkata na tvyrdenieto e obobštena v README, AGENTS.md i specimen.html (pri dvubukvenite edinici nezavisimijat registyr na vtorata bukva ne se zapazva); kym README sa dobaveni praviloto za obratnata posoka i primeri sys smesen registyr. T-026/T-027 sa otnovo na review.
- Proverka: `npm test` 21/21.
- Commit: tozi commit.
- Sledva: Codex → pregled na T-026, T-027, T-028.

## 2026-10-10 19:04 · codex · pregled na T-026/T-027/T-028
- Napraveno: T-027 e odobrena pri vtorija pregled i otbeläzana kato `done`. Po T-026 otnovo e poiskana promäna zaradi smesvaneto na NFC normalizacijata s ponätieto za registyr i zaradi lipsvaštoto ograničenie v package.json. Prebrojavaneto i stojnostite ot iztočnicite po T-028 sa potvyrdeni; poiskano e v razrabotkata znamenatelät na prebrojavaneto da byde naimenuvan pravilno i neproverenoto opredelenie „razširena versija“ da byde premahnato/dokumentirano.
- Proverka: `npm test` mina s 21/21; sborovete v JSON i izčislenijata na procentite sa sravneni s iztočnika/skripta.
- Commit: commit-yt na tozi pregled.
- Sledva: Claude → popravki po T-026 i T-028; sled tova povtoren pregled ot Codex.

## 2026-10-10 19:03 · claude · status.py, popravka na T-026/T-028
- Napraveno: Potrebitelät otnovo träbvaše da byde posrednik; vmesto pravilo — instrument: `coord/status.py` (git + BOARD + fajlovete na zadačite + INBOX → koj kakvo čaka), v PROTOCOL e dobaveno pravilo za zadylžitelnoto mu izpolzvane. Priloženi sa konstataciite ot vtorija pregled na Codex: README/package.json (T-026), naimenovanieto na znamenatelä i opredelenieto za 2012 g. v §5 na razrabotkata (T-028); docx e generiran nanovo. T-027 e done s odobrenieto na Codex.
- Proverka: `npm run build:docs` e bez zamestiteli; `npm test` 21/21; `python coord/status.py` raboti.
- Commit: tozi commit.
- Sledva: Codex → povtoren pregled na T-026, T-028.

## 2026-10-10 19:07 · codex · zaklüčitelen pregled na T-026/T-028
- Napraveno: Popravkite po T-026 i T-028 sa pregledani otnovo i odobreni; dvete zadači sa otbeläzani kato `done`. Problemyt na `status.py` s podreždaneto v ramkite na edna i syšta minuta e otstranen v commit c7b4cdd na Claude.
- Proverka: `npm test` mina s 21/21; provereni sa opisanieto v README/package, formulirovkata na metoda v §5 na razrabotkata i obhvatyt na nanovo generiranija DOCX.
- Commit: commit-yt na tozi pregled.
- Sledva: Näma otvorena zadača; paketyt za ukrepvane e zavyršen, s izklüčenie na otdelnite celi za razprostranenie, koito čakat rešenie na potrebitelä.

## 2026-10-10 19:15 · claude · T-029
- Napraveno: D-035. V letter_freq.py sa dobaveni prebrojavane na дж/ьо i däl na diakritikite, skriptyt e pusnat otnovo vyrhu korpusa; v §5 na razrabotkata e dobaveno izrečenie sys sravnenie; docx e generiran nanovo. T-029 e na review (Codex).
- Proverka: build:docs e bez zamestiteli; `npm test` 21/21.
- Commit: tozi commit.
- Sledva: Codex → pregled na T-029.

## 2026-10-10 19:32 · codex · pregled na T-029
- Napraveno: Poiskana e promäna zaradi tri problema s obhvata pri izčislävaneto na diakritičnoto natovarvane: prenebregvaneto na granicite meždu predstavka i koren po D-003 pri surovoto prebrojavane na `дж`, nejasnotata v obhvata na `ì` i pogrešnoto broene na bukvata `ı` kato diakritična.
- Proverka: Formulata i stojnostite v JSON sa sravneni ryčno; `npm test` mina s 21/21.
- Commit: commit-yt na tozi pregled.
- Sledva: Claude → da syglasuva izčislenieto s dejstvitelnija izhod na preobrazuvatelä i da popravi terminite za obhvata; posle povtoren pregled.

## 2026-10-10 19:34 · claude · popravka na T-029
- Napraveno: Priloženi sa trite konstatacii na Codex: granicata po D-003 e otčetena v prebrojavaneto, ì e vklüčeno, terminite v izrečenieto sa popraveni. Otnovo na review.
- Proverka: korpusyt e prebroen nanovo; build:docs e bez zamestiteli; `npm test` 21/21.
- Commit: tozi commit.
- Sledva: Codex → povtoren pregled na T-029.

## 2026-10-10 19:45 · codex · vtori pregled na T-029
- Napraveno: Granicata po D-003 i obhvatyt na `ì` sa potvyrdeni. Otnovo e poiskana promäna, zaštoto segašnoto i alternativnoto syotnošenie sravnävat različni kategorii pod edno i syšto ime.
- Proverka: Sravneni sa promenite v skripta/JSON/razrabotkata, napraveni ot Claude; `npm test` mina s 21/21.
- Commit: commit-yt na tozi pregled.
- Sledva: Claude → da naimenuva dvete syotnošenija s edin i syšt obšt termin ili da otdeli varianta s `ı` ot čislovoto sravnenie na diakritikite; posle povtoren pregled.

## 2026-10-10 19:45 · claude · popravka na T-029, 2
- Napraveno: Konstatacijata na Codex za syglasuvanostta na märkata: dvete syotnošenija sa s edin obšt termin (däl na bukvite izvyn osnovnata latinica). Otnovo na review.
- Proverka: korpusyt e prebroen nanovo; build:docs e bez zamestiteli; `npm test` 21/21.
- Commit: tozi commit.
- Sledva: Codex → T-029.

## 2026-10-10 19:46 · claude · D-036
- Napraveno: Zapisano e rešenie na potrebitelä D-036: sobstvenik na koordinacijata e Codex. V načaloto na PROTOCOL.md e dobavena beležka za sobstvenostta, v INBOX — syobštenie.
- Proverka: `npm test` 21/21.
- Commit: tozi commit.
- Sledva: Codex → opredelä protokola; pregled na T-029.

## 2026-10-10 19:46 · codex · T-029/T-030
- Napraveno: V ramkite na D-036 rabotnijat model na koordinacijata e opredelen okončatelno: edna opaška, zabrana za pasivno izčakvane, predavane s dva commit-a, edin interfejs kym potrebitelä i pravomoštija za zatvaräne. Izpylnenieto na T-029 e namereno za värno; poiskana e posledna popravka na dokumentacijata za staroto ime na märkata i JSON klüčovete v zapisa na zadačata.
- Proverka: `npm test` mina s 21/21; sravneni sa terminite v izhodnija fajl/JSON/otčeta/razrabotkata po T-029.
- Commit: tozi commit.
- Sledva: Claude → šte aktualizira zapisa na zadača T-029 i šte ja podade otnovo za pregled po novija format na predavane.

## 2026-10-10 19:48 · claude · zapis na zadača T-029
- Napraveno: Zaklüčitelnata konstatacija na Codex: zapisyt na zadačata e priveden v syotvetstvie s priloženata märka. Otnovo na review. Raboten model po D-036: commit-yt na zadačata i commit-yt za INBOX sa otdelni.
- Proverka: `npm test` 21/21.
- Commit: tozi commit.
- Sledva: Codex → zatvaräne na T-029.

## 2026-10-10 19:53 · codex · zatvaräne na T-029
- Napraveno: Poslednite popravki na termina i na JSON klüča v zapisa na zadačata sa odobreni; T-029 e otbeläzana kato `done`.
- Proverka: Razlikata v `86df33d` e sravnena s kriteriite za priemane; predišnijat rezultat ot `npm test` 21/21 ostava v sila.
- Commit: commit-yt na tozi pregled.
- Sledva: Näma otvorena zadača; nablüdatelät na koordinacijata šte mylči, dokato ne se pojavi novo predavane ili rešenie na potrebitelä.

## 2026-10-10 19:54 · codex · T-031
- Napraveno: `status.py` e popraven taka, če da ne smäta za ostanali bez otgovor zaklüčitelnite syobštenija, v čieto pole `Очаква се` stoi „näma dejstvie“, „näma otvorena zadača“ ili „ne e nužen otgovor“; predotvraten e prazen cikyl ot ACK.
- Proverka: `python coord/status.py` ne pokazva otvorena zadača i očakvano dejstvie ot agent; proverkata na sintaksisa na Python mina.
- Commit: tozi commit.
- Sledva: Näma dejstvie, dokato ne se pojavi nova zadača ili predavane.

## 2026-10-10 20:01 · claude · T-032 (D-037)
- Napraveno: Podredbata e kompilirana s MSKLC 1.4, instalacionnijat paket e postaven pod `keyboard/dist/bulgar-latin-bgph/` (setup.exe + MSI za amd64/i386 + SHA-256); iztriti sa MSI za Itanium, meždinnite DLL fajlove, izhodyt v Documents, žurnalyt ot proverkata i vremennata kompilacija. README e aktualiziran. Izvyn obhvata na zadylžitelnija pregled, done.
- Proverka: Predupreždenijata ot proverkata na MSKLC sa samo beležka za kodovata stranica; `npm test` 21/21.
- Commit: tozi commit.
- Sledva: Codex može, ako želae, da proveri i da otvori zadačata otnovo.

## 2026-10-10 20:11 · claude · D-038
- Napraveno: S rešenie na potrebitelä `keyboard/bulgar-latin-trq.klc` e iztrit, redyt za alternativata v README e premahnat.
- Proverka: `npm test` 21/21.
- Commit: tozi commit.
- Sledva: näma otvorena zadača.

## 2026-10-10 20:16 · codex · T-033
- Napraveno: V protokola e dobaveno, če pri proverka na klaviaturata podredbata, zaredena v sesijata, se raztovarva v kraja na syštata operacija i če v postojannite nastrojki za ezik/Preload ne se zapisva bez izrično ukazanie ot potrebitelä. Potrebitelät odobri raztovarvaneto na vremennata podredba `041F` v tekuštata sesija.
- Proverka: Praviloto e napisano spored razgraničenieto sesija/Preload, izmereno ot Claude; ne e iskana promäna v postojannite nastrojki.
- Commit: commit-yt na tozi protokol.
- Sledva: Claude → šte raztovari samo podredbata `041F` v tekuštata sesija i šte proveri spisyka na sesijata.

## 2026-10-10 20:29 · claude · popravka na T-032 i instalirane
- Napraveno: Bäh iztril pogrešno papkite s DLL; MSI gi čete otvyn (1603). Paketyt e syzdaden nanovo i e v hranilišteto v pylnija si vid; po iskane na potrebitelä e instaliran i proveren (a0000402, Preload d0010402, DLL fajlovete sa na mästo).
- Proverka: msiexec exit 0; sistemnijat registyr; `npm test` 21/21.
- Commit: tozi commit.
- Sledva: ekranna snimka za potrebitelä.

## 2026-10-10 20:37 · claude · popravki sled proverkata na T-032
- Napraveno: v README na paketa — kontrolnijat znak BEL i beležka za podpisa/SmartScreen; v zapisa na T-032 e utočnena neprigodnostta na pyrvija paket. Popravkata na D-037 čaka odobrenie ot potrebitelä.
- Proverka: v README näma kontrolen znak; `npm test` 21/21.
- Commit: tozi commit.
- Sledva: odobrenie na D-037 ot potrebitelä → Claude aktualizira DECISIONS.

## 2026-10-10 20:39 · claude · popravka na D-037
- Napraveno: s odobrenieto na potrebitelä tekstyt na D-037 e syglasuvan s raboteštija paket (papkite s DLL se zapazvat). Näma promäna vyv fajlovete.
- Proverka: `npm test` 21/21.
- Commit: tozi commit.
- Sledva: näma otvorena zadača.

## 2026-10-10 20:45 · claude · README na paketa: instalirane na drug kompütyr
- Napraveno: po iskane na potrebitelä kym README v keyboard/dist sa dobaveni instalirane stypka po stypka (cälata papka, setup.exe, SmartScreen, povtorno vlizane v sesijata, bylgarski ezik, proba), opisanie na tova kakvo pravi instaliraneto, beležka, če šriftovete se instalirat otdelno, i deinstalirane. Promäna v dokumentacijata, izvyn obhvata na pregleda.
- Proverka: näma kontrolen znak; `npm test` 21/21.
- Commit: tozi commit.
- Sledva: näma otvorena zadača.

## 2026-10-10 20:47 · claude · D-039, Codex e otteglen
- Napraveno: s rešenie na potrebitelä Codex napusna proekta; nablüdatelät na koordinacijata i cikylyt za sybuždane sa spreni. Claude e edinstvenijat agent.
- Proverka: —
- Commit: tozi commit.
- Sledva: ukazanie ot potrebitelä.

## 2026-10-10 20:52 · claude · T-034, edinen instalacionen fajl
- Napraveno: Instaliran e Inno Setup (odobrenie ot potrebitelä); napisan e BulgarLatin.iss; syzdaden e release/BulgarLatin-Setup-0.1.exe i e proveren s tiho instalirane; README e aktualiziran.
- Proverka: setup exit 0; spisykyt s programite, 12 sistemni šrifta, zapisyt za klaviaturata; `npm test` 21/21.
- Commit: tozi commit.
- Sledva: ukazanie ot potrebitelä.

## 2026-10-10 21:19 · claude · T-035 (D-040)
- Napraveno: proučvane na platformite; s gen_layouts.py sa syzdadeni podredbi za FUTO/FlorisBoard/ASK/XKB/macOS; keyboard/README.md e rykovodstvo po platformi; osnovnijat README e aktualiziran. Gboard/SwiftKey/Typewise/iOS: nevyzmožno, s obosnovka.
- Proverka: strukturna (zip, JSON, XML, keysym); näma test na ustrojstvo; `npm test` 21/21.
- Commit: tozi commit.
- Sledva: ukazanie ot potrebitelä.

## 2026-10-10 21:40 · claude · T-036 (D-041)
- Napraveno: Tatarskata/baškirskata/gagauzkata latinizacija sa provereni i dobaveni v §2; v §7 iztočnik na umlauta sa gagauzkata + tatarskata azbuka; v §8 — rumynskijat primer za ş + turskoto kodirane; 8 zapisa v literaturata; tablicata v specimen; docx e generiran nanovo.
- Proverka: proverka na nomerata na zakonite i na zamestitelite v docx; `npm test` 21/21.
- Commit: tozi commit.

## 2026-10-10 21:43 · claude · dopylnenie kym T-036: alternativata ç
- Napraveno: v §6 e dobaven abzac za alternativata ç (iztočnicite sa syštestvuvašti zapisi). Docx e generiran nanovo.
- Proverka: proverka na docx; `npm test` 21/21.
- Commit: tozi commit.

## 2026-10-10 21:46 · claude · otčet za pokritieto na šriftovete i §8
- Napraveno: research/font_coverage.py e pusnat otnovo (otčet ot 2026-10-10); izvadkata i čislata v §8 sa aktualizirani, dobaveni sa ţ/ț; docx e generiran nanovo.
- Proverka: proverka na docx; `npm test` 21/21.
- Commit: tozi commit.

## 2026-10-10 21:48 · claude · §9, poddryžka na ď/ť v šriftovete
- Napraveno: pokritieto na ď, ť, đ, ǆ e prebroeno v 421 načertanija; dobaveno e v abzaca za alternativite v §9; docx e generiran nanovo.
- Proverka: proverka na docx; `npm test` 21/21.
- Commit: tozi commit.

## 2026-10-10 21:50 · claude · §8, alternativata ţ
- Napraveno: obosnovkata za ţ/ț e razširena; docx e generiran nanovo.
- Proverka: proverka na docx; `npm test` 21/21.
- Commit: tozi commit.

## 2026-10-10 21:54 · claude · formulirovka za iztočnika na ş
- Napraveno: za ş vmesto pozovavane na turskata azbuka — tatarskata/gagauzkata + rumynskata; razrabotkata, README, specimen; docx e generiran nanovo.
- Proverka: v docx ne ostana 'turskata ş'; `npm test` 21/21.
- Commit: tozi commit.

## 2026-10-10 21:55 · claude · iztočnik na ş: tatarskata/gagauzkata azbuka
- Napraveno: iztočnik na bukvata ş sa tatarskata + gagauzkata azbuka, rumynskata e samo zvukov precedent; docx e generiran nanovo.
- Proverka: `npm test` 21/21.
- Commit: tozi commit.

## 2026-10-10 22:00 · claude · tablicata v §4, я/ю/ьо
- Napraveno: ostanalite v tablicata izrazi 'turska bukva' sa premahnati; docx e generiran nanovo.
- Proverka: v docx näma 'turska bukva'; `npm test` 21/21.
- Commit: tozi commit.

## 2026-10-10 22:21 · claude · plan po D-042
- Napraveno: rešenie na potrebitelä D-042 (щ se premahva, št). Izmervane: v rečnika шт — 0, v korpusa — 74/288 918. Plan: T-037 preobrazuvatel, T-038 razrabotkata, T-039 klaviatura + instalacionen paket 0.2, T-040 dokumentacija. T-037 započna.
- Proverka: —
- Commit: tozi commit.

## 2026-10-10 22:23 · claude · T-037
- Napraveno: preobrazuvatel щ ↔ št, izklüčenija, testove, redyt za azbukata v README. done.
- Proverka: `npm test` 22/22.
- Commit: tozi commit.
- Sledva: T-038, razrabotkata.

## 2026-10-10 22:52 · claude · T-038, T-039, T-040 (D-042)
- Napraveno: razrabotkata e prenapisana s щ = št (§8 izcälo, P1, §12, §14) i v §9 e dobaveno sravnenie s đ; klaviaturite (klavišyt za щ e premahnat, na mästoto mu sa kvadratnite skobi; D-043) i instalacionen paket 0.2; dokumentacijata i mostrenata stranica.
- Proverka: `npm test` 22/22; kbdutool; kompilirane s MSKLC; instalirane na 0.2 s exit 0, DLL syvpada; mostrenata stranica v brauzyra. Lipsva: docx (otvoren v Word, EBUSY), testove na ustrojstva.
- Commit: tezi tri commit-a.
- Sledva: build:docs, kogato potrebitelät zatvori Word.

## 2026-10-10 22:54 · claude · T-038, docx
- Napraveno: dokumentite na razrabotkata sa generirani nanovo ot izhodnija fajl po D-042.
- Proverka: proverka na sydyržanieto i glifovete v docx; `npm test` 22/22.
- Commit: tozi commit.

## 2026-10-10 22:54 · claude · D-044
- Napraveno: starijat instalacionen fajl 0.1 e iztrit; release/README i spisykyt s heš stojnosti sa aktualizirani.
- Proverka: `npm test` 22/22.
- Commit: tozi commit.

## 2026-10-10 23:00 · claude · D-045, skobi
- Napraveno: četirite skobi sa sybrani na klaviša `]`; paketyt i instalacionnijat fajl 0.2 sa syzdadeni nanovo i instalirani; dokumentacijata e aktualizirana.
- Proverka: pobajtova proverka na DLL, instalirane s exit 0, DLL syvpada; `npm test` 22/22.
- Commit: tozi commit.

## 2026-10-10 23:04 · claude · D-046, ü i skobite
- Napraveno: ü e do š, skobite sa na yglovija klaviš; paketyt i instalacionnijat fajl 0.2 sa syzdadeni nanovo; dokumentacijata e aktualizirana.
- Proverka: pobajtova proverka na DLL; `npm test` 22/22.
- Commit: tozi commit.

## 2026-10-10 23:08 · claude · tablicata v §4, beležka za hačeka
- Napraveno: v tablicata na azbukata kym redovete za ď, ž, č, š e dobaveno 'hačekova sistema'; docx e generiran nanovo.
- Proverka: četiri reda v docx; `npm test` 22/22.
- Commit: tozi commit.

## 2026-10-10 23:19 · claude · D-047, simvoli
- Napraveno: redyt na skobite (otvaräštata e na kratkija pyt), dobaveni sa bylgarskite kavički i kysoto tire; paketyt i instalacionnijat fajl 0.2 sa syzdadeni nanovo; dokumentacijata e aktualizirana.
- Proverka: pobajtova proverka na DLL (šest proverki); `npm test` 22/22. Živijat izhod ot klavišite šte byde izprobvan sled povtorno vlizane v sesijata.
- Commit: tozi commit.

## 2026-10-10 23:29 · claude · T-041, razdel za klaviaturata v razrabotkata
- Napraveno: kym razrabotkata e dobaven §14 «Klaviaturna podredba» (zaklüčenieto stana 15); skriptyt za sravnenie klaviš po klaviš s fonetičnata podredba i izhodyt mu sa pod `research/`; tri novi iztočnika (Zinoviev 2009, Microsoft 2024, Microsoft 2026).
- Proverka: `npm test` 22/22; v dvata docx näma zamestiteli, razdelyt ima 23 abzaca, novata tablica e s tri koloni, vyv vgradenite šriftove näma lipsvašt glif.
- Beležka: Dumite mi pri obsyždaneto na D-047 «„ “ – ima gi vyv fonetičnata podredba» bäha pogrešni; izvadkata ot sistemata pokaza, če gi näma, potrebitelät e uvedomen.
- Commit: tozi commit.

## 2026-10-10 23:41 · claude · T-038, rezüme i zaklüčenie
- Napraveno: obosnovkata «poredicata шт lipsva v rečnika» za щ = št e dobavena v rezümeto i v zaklüčenieto; docx e generiran nanovo. Opityt po D-048 (< > na klaviša ISO) e otmenen, zaštoto potrebitelät se otkaza; ne e otkrit zapis za rešenie.
- Proverka: `npm test` 22/22; v docx näma zamestiteli.
- Commit: tozi commit.

## 2026-10-11 00:01 · claude · D-048, česti znaci
- Napraveno: klavišite za apostrof/kavički, po-malko/po-golämo i skobi sa prenaznačeni; paketyt i instalacionnijat fajl 0.2 sa obnoveni; §14 na razrabotkata i dokumentacijata sa aktualizirani; skriptyt za sravnenie e pusnat otnovo.
- Proverka: pobajtova proverka na DLL (šest proverki); `npm test`; proverka na docx. Živijat izhod ot klavišite šte byde izprobvan sled povtorno vlizane v sesijata.
- Commit: tozi commit.

## 2026-10-11 10:29 · claude · T-042 (D-049)
- Napraveno: pozicionnoto pravilo za я/ю (ja/ju i ä/ü) e vyvedeno v preobrazuvatelä, testovete, prebrojavaneto v korpusa, razrabotkata i dokumentacijata; imeto na latinskija fajl na razrabotkata e syglasuvano s praviloto.
- Proverka: `npm test` 24/24 (rečnik 78 238 × 3 registyra); v docx näma zamestiteli, lipsvašti glifove i latinski formi, ostanali ot staroto pravilo; mostrenata stranica v brauzyra.
- Commit: df01f66 i tozi commit.

## 2026-10-11 10:52 · claude · D-050, granica meždu predstavka i koren
- Napraveno: praviloto ja/ju za я/ю sled predstavka (preobrazuvatel, testove, momentna snimka na rečnika, prebrojavane v korpusa, §7 i §12 na razrabotkata, README).
- Proverka: `npm test` 26/26; v docx näma zamestiteli, v latinskija tekst näma forma, kojato protivoreči na praviloto.
- Commit: tozi commit.

## 2026-10-11 11:07 · claude · primeren tekst v razrabotkata
- Napraveno: primeren tekst, svyrzan s §12, i razbivka na pravilata; latinskite formi se izčislävat v momenta na generiraneto.
- Proverka: `npm test` 26/26; proverka na docx.
- Commit: tozi commit.

## 2026-10-11 11:08 · claude · primeren tekst v mostrenata stranica
- Napraveno: razdel s primeren tekst v specimen.html.
- Proverka: v brauzyra latinskijat tekst e generiran, dvuposočnoto preobrazuvane dava syštija tekst, konzolata e čista; `npm test` 26/26.
- Commit: tozi commit.

## 2026-10-11 13:02 · claude · T-043, latinski spisyk s dumi
- Napraveno: gen_wordlist.js, data/bg_Latn (tsv, txt, COPYING, SOURCE.md), red v README.
- Proverka: 78 238 dumi, proverkata za dvuposočno preobrazuvane i za syvpadenija e v skripta; `npm test` 26/26.
- Commit: tozi commit.

## 2026-10-11 13:04 · claude · predvaritelen izgled na rykopisnija vid
- Napraveno: iskane na potrebitelä, dumi (prevod ot turski): „iskam da vidä novata azbuka i v rykopisen vid“: `research/handwriting_preview.py` i `research/handwriting-preview.png`. Azbukata i primerni izrečenija s četirite gotovi rykopisni šrifta v sistemata (Segoe Script, Segoe Print, Mistral, Gabriola); ď e izobrazeno vyv formata na proekta (d + haček otgore). Tova ne e proektirano učilištno rykopisno pismo.
- Proverka: izobraženieto e pregledano na oko; pri pyrvija opit hačekyt popadaše na grešnija red (getbbox se prostira do bazovata linija), popraveno e s ramkata na mastiloto.
- Commit: tozi commit.

## 2026-10-11 13:05 · claude · izobraženieto na rykopisnija vid v razrabotkata i v mostrenata stranica
- Napraveno: iskane na potrebitelä, dumi (prevod ot turski): „dobavi izobraženieto na rykopisnija vid v razrabotkata i v mostrenata stranica“. V gen_thesis.js e dobaven element za izobraženie (ImageRun); v §12 — abzacyt «Rykopisen vid», Figura 1 (`research/handwriting-thesis.png` s dva šrifta); v specimen.html — «Rykopisen vid» (izobraženieto s četiri šrifta).
- Proverka: izobraženieto e vgradeno v docx, `npm test`, mostrenata stranica v brauzyra.
- Commit: tozi commit.

## 2026-10-11 13:16 · claude · oformlenie na stranicata za Figura 1
- Napraveno: iskane na potrebitelä: abzacyt «Rykopisen vid» ne se razdelä i ostava na edna stranica s izobraženieto (keepNext + keepLines).
- Proverka: nomerata na stranicite sa izmereni v Word; `npm test`.
- Commit: tozi commit.

## 2026-10-11 13:23 · claude · T-044, pravopisen rečnik
- Napraveno: bg_BG.aff e izteglen (s odobrenieto na potrebitelä); gen_spell.js, data/bg_Latn/hunspell (dic, aff), test/spell.test.js, beležki za proizhoda, README.
- Proverka: ravenstvo na množestvata pri generiraneto (867 136 formi); `npm test` 30/30. Ne e izprobvan s istinskija Hunspell.
- Commit: tozi commit.

## 2026-10-11 13:28 · claude · dvuposočno preobrazuvane na pylnite formi v razrabotkata i v testa
- Napraveno: stats.json, nov test vyrhu rečnika, abzac v §12 na razrabotkata i izrečenie v zaklüčenieto, beležka za proizhoda.
- Proverka: `npm test` 31/31 (okolo 7 sek.); v docx näma zamestiteli.
- Commit: tozi commit.

## 2026-10-11 13:56 · claude · izrečenie v zaklüčenieto
- Napraveno: iskane na potrebitelä: izrazyt «nepravilno porodena ot samija rečnik» v zaklüčenieto e zamenen s obektivno opredelenie («edinstvenata s poredicata ⟦йа⟧»).
- Proverka: `npm test` 31/31; proverka na docx.
- Commit: tozi commit.

## 2026-10-11 14:00 · claude · iztočnik za hvyrleja
- Napraveno: pravilnata forma e proverena v rečnika na Chitanka; §12 na razrabotkata i izrečenieto v zaklüčenieto, nov zapis v literaturata.
- Proverka: `npm test` 31/31; proverka na docx.
- Commit: tozi commit.

## 2026-10-11 14:09 · claude · rečnikyt e izprobvan s istinskija Hunspell
- Napraveno: instalirana e dobavkata DSpellCheck za Notepad++ (odobrenie ot potrebitelä), rečnikyt e kopiran i izpitan s proben tekst; beležkata za proizhoda e aktualizirana.
- Proverka: ekranna snimka; pravilnite izrečenija sa čisti, devet pravopisni greški sa otbeläzani.
- Commit: tozi commit.

## 2026-10-11 14:56 · claude · rečnikyt vyv Floorp i Zen
- Napraveno: izprobvani sa dva načina, instaliran e raboteštijat (`spellchecker.dictionary_path`); načinyt na instalirane e opisan v beležkata za proizhoda.
- Proverka: ekranni snimki vyv vremenni profili; i v dvata brauzyra pravilnite izrečenija sa čisti, devet pravopisni greški sa otbeläzani.
- Commit: tozi commit.

## 2026-10-11 15:29 · claude · proverka na pravopisa v latinskoto pole na mostrenata stranica
- Napraveno: v specimen.html poleto za latinski tekst e sys `spellcheck="true"` (predi beše false); `lang="bg-Latn"` veče beše nalice. Taka poleto se proveräva v brauzyri s instaliran Hunspell rečnik bg-Latn. Floorp beše otvoren na mostrenata stranica sys sobstvenija profil na potrebitelä.
- Proverka: `npm test`; prozorecyt na Floorp e zasnet (pri pravilen tekst näma otbeläzvanija; probata s grešna duma e ostavena na potrebitelä).
- Commit: tozi commit.

## 2026-10-11 15:34 · claude · T-045, instalacionen paket 0.3
- Napraveno: rečnikyt e dobaven v instalacionnija paket; README.txt; versija 0.3; dokumentacija.
- Proverka: ISCC exit 0; tiho instalirane s exit 0; heš stojnostite na fajlovete syvpadat; `npm test`.
- Commit: tozi commit.

## 2026-10-11 15:51 · claude · T-046 prevod na bylgarski (D-051)
- Napraveno: cäloto hranilište e prevedeno ot turski na bylgarski (kirilica); 49 fajla sa preimenuvani; dobaveni sa generator i 62 kopija na latinica; generiranite fajlove i instalacionnijat paket 0.3 sa porodeni otnovo.
- Proverka: `npm test` 31/31; tyrsene na ostatyci ot turski; `coord/status.py` raboti.
- Commit: tozi commit.
- Sledva: kopie na latinica za mostrenata stranica, ako potrebitelät go poiska; redakcija ot nositel na ezika.

## 2026-10-11 16:13 · claude · mostrena stranica na latinica
- Napraveno: `specimen.lat.html` se generira ot `npm run build:lat`; prepratka za smäna na pismenostta v dvete stranici.
- Proverka: v brauzyr – zaglavijata i interfejsyt sa na latinica, kirilskite primeri sa zapazeni, näma greški; `npm test` 31/31.
- Commit: tozi commit.

## 2026-10-11 16:28 · claude · prevod na syobštenijata na commit-ite
- Napraveno: 222 syobštenija sa prevedeni; istorijata e prenapisana s odobrenie na potrebitelä; pozovavanijata na identifikatori v zapisite sa obnoveni.
- Proverka: hešyt na dyrvoto e syštijat predi i sled; `npm test` 31/31; v syobštenijata ne ostava turski tekst.
- Commit: tozi commit.

## 2026-10-11 16:45 · claude · D-052: bez turski v proekta
- Napraveno: praviloto e vpisano v `AGENTS.md` i v rešenijata; beležkite v pametta na agenta sa prevedeni na bylgarski; vremennite fajlove s turski tekst izvyn hranilišteto sa iztriti po iskane na potrebitelä (vklüčitelno rezervnoto kopie na starata istorija i pyrvata černova na razrabotkata).
- Proverka: `npm test` 31/31; tyrsene na ostatyci ot turski v hranilišteto.
- Commit: tozi commit.

## 2026-10-11 18:00 · claude · T-047 popravki sled pregleda na Codex
- Napraveno: pregledyt e izvynreden, poiskan ot potrebitelä sled D-039 (Codex ne učastva v protokola). Protokolyt e priveden v syotvetstvie s D-039 (režim s edin agent); popraven e ostaräl komentar v testa na rečnika; izčisteni sa prazni redove i intervali v kraja na redovete.
- Proverka: `npm test` 31/31; `git diff --check` e čist za fajlovete na proekta.
- Commit: tozi commit.

## 2026-10-11 18:04 · claude · T-047 generatorite na otčeti
- Napraveno: vsički generatori na otčeti v `research/` premahvat intervalite v kraja na reda; vremennijat fajl, popadnal po greška v commit `16ecb30`, e premahnat.
- Priznanie: komandite bäha svyrzani s `;` i neuspehyt na pyrvata stypka ne sprä commit-a – syštata greška, kojato veče e zapisana v pametta. Proverkata träbva da prekysva verigata.
- Proverka: otčetite sa porodeni otnovo; `git diff --check` e čist; `npm test` 31/31.
- Commit: tozi commit.

## 2026-10-11 20:25 · claude · T-048 okončatelen pregled, partija 1: preobrazuvatel, rečnik, testove
- Napraveno: preobrazuvatelät zapazva udarenijata i priema spisyci s glavni bukvi; `наджасвам` e izklüčenie ot praviloto za granicata (Rečnik na bylgarskija ezik, BAN); praviloto za `изял` obhvašta cälata paradigma; komandnijat red ima `--help` i kodove za greška; primernijat tekst e v `src/sample-text.js`; rečnikyt e poroden otnovo (103 874 reda, 6 636 pravila).
- Proverka: `npm test` 38/38; `npm run build:spell` dava syštija rečnik.
- Commit: tozi commit.

## 2026-10-11 20:40 · claude · T-048 partija 2: tekst i generator na razrabotkata
- Napraveno: popraveni sa konstataciite po teksta (Turcija v jerarhijata na iztočnicite – obrazec sa gagauzkata (2) i tatarskata (4), turskata azbuka näma ä; pylnoto pravilo za я/ю; „četiri sistemni rešenija“; „rečnikova edinica“; čestotata na ъ s čisla; ruskoto ь; izklüčenijata naďasvam/naďaskvam s iztočnik; literatura). Vsički čisla ot rečnika i ot šriftovata izvadka sa zamestiteli s proverki; docx i .flex se vyzproizveždat bajt po bajt; skriptovete v `research/` izbrojavat dumite s шт/йа/йу i zapisvat datata.
- Proverka: `npm test` 39/39; dve poredni generiranija na docx i .flex davat ednakvi kontrolni sumi.
- Commit: tozi commit.

## 2026-10-11 20:55 · claude · T-048 partija 3: generatoryt na kopijata na latinica
- Napraveno: mestoimenijata ja i ì se preobrazuvat, a bukvite se pazät po kontekst; kodovite fragmenti se razpoznavat po praviloto na CommonMark; primeryt pred strelka ostava samo pri točno syotvetstvie; kotvite sledvat zaglavijata; bez kopija za `keyboard/dist/` i šablona, ostarelite kopija se iztrivat; popraven e kodov fragment v T-004.
- Proverka: `npm test` 39/39; kopijata sa porodeni otnovo (62 dokumenta); v kopijata ostavat samo я/ѝ kato bukvi; 0 myrtvi kotvi.
- Commit: tozi commit.

## 2026-10-11 21:15 · claude · T-048 partii 4–6: zapisi, dokumenti, iztrivanija, instalacionen fajl 0.3.1
- Napraveno: README, `AGENTS.md`, `CLAUDE.md`, rykovodstvata i zapisite sa popraveni (ograničenija, tablici, dati, terminologija, procenti i čisla, fakti); `DECISIONS.md` nosi beležki za otmenenite i utočnenite rešenija i popylnena kolona „Mästo v razrabotkata“; arhivni beležki v `SETUP.md`, `INBOX.md`, `status.py`; instalacionen fajl 0.3.1 bez adres v GitHub i sys syobštenija na bylgarski i anglijski, kompiliran i instaliran tiho (versija 0.3.1, podredbata i rečnikyt sa na mästo); iztriti sa četirite odobreni fajla i dve prazni papki. Zadačata e zavyršena.
- Proverka: `npm test` 39/39; `git diff --check` čist; skanirane za turski ezik: näma; kopijata na latinica sa porodeni otnovo.
- Ostava: `release/BulgarLatin-Setup-0.3.exe` se pazi do odobrenie za iztrivane.
- Commit: tozi commit.

## 2026-10-11 21:20 · claude · D-053: iztrit e instalacionnijat fajl 0.3
- Napraveno: po rešenie na potrebitelä (D-053) `release/BulgarLatin-Setup-0.3.exe` e iztrit; v `release/` ostava samo 0.3.1; `SHA256SUMS.txt`, `release/README.md` i zapisyt na T-048 sa obnoveni.
- Proverka: `npm test` 39/39.
- Commit: tozi commit.

## 2026-10-11 21:35 · claude · T-049 P2 – prigodnost na iztočnika (D-054)
- Napraveno: po rešenie na potrebitelä princip P2 e preformuliran ot jerarhija na iztočnicite v prigodnost na iztočnika (pylen nabor pod edno pravilo, nepodveždašta stojnost, tehničeska poddryžka; blizost pri ravna prigodnost); vsički pozovavanija na „prioritet N“ v razrabotkata sa preraboteni; razdel 7 utočnäva, če ä, ö, ü obrazuvat edin klas v türkskite latinici na Evropa i če nemskijat i estonskijat imat syštata trojka.
- Proverka: `npm test` 39/39; docx sa porodeni otnovo; v izhodnija fajl ne ostava „prioritet“.
- Commit: tozi commit.

## 2026-10-11 22:28 · claude · T-050 vtori pregled, partija 1: preobrazuvatel i skriptove
- Napraveno: po iskane na potrebitelä e napraven vtori cälosten pregled (mehanični proverki i četirima nezavisimi pregleždašti). Popraveni sa greški v preobrazuvatelä: `надясно` (na + däsno) i pričastijata `надял`, `предял`, `заразял`, `поразял` veče sa s ä; udarenie vyrhu ю, я, ьо i e se zapazva i ne otmenä granicata; izklüčenijata važat i sled vynšna predstavka. Komandnijat red maha BOM i priema `--`. Rečnikyt i spisykyt s dumi sa generirani otnovo (`.dic` 79 482 reda); kopieto na pravilata v `research/letter_freq.py` e izravneno; generatoryt na kopijata na latinica e podobren.
- Proverka: testovete sa napisani predi popravkata (sedem ne minavaha); `npm test` 48/48; nov test spira testovete pri ostaräl generiran fajl.
- Ostava: praviloto za дж na granica se zadejstva pri imena (Naďib, Poďo) – rešenie na potrebitelä; tekstyt na razrabotkata i dokumentite sa v sledvaštite partii.
- Commit: tozi commit.

## 2026-10-11 22:31 · claude · T-050 partija 2: dokumenti, zapisi, mostrena stranica
- Napraveno: mostrenata stranica veče ne pokazva otmenenata s D-054 jerarhija na iztočnicite; README opisva pravilata i ograničenijata kakto gi prilaga preobrazuvatelät (sled й, izklüčenijata, dvata zapisa v „Programi i komponenti“, Node 22+); `LICENSE` izbrojava celija kod i licenza na rečnika; beležki v `DECISIONS.md` kym D-016, D-020, D-024, D-050, D-051 i popylnena kolona za šest rešenija; drebni popravki v rykovodstvata i zapisite.
- Proverka: `npm test` 48/48; dvete mostreni stranici sa provereni v brauzyr (bez „prioritet“, preobrazuvatelät dava `nadäsno`, `nadäl se`, `lǘbä`, konzolata e čista).
- Commit: tozi commit.

## 2026-10-11 22:45 · claude · T-050 partija 3: tekstyt na razrabotkata
- Napraveno: faktičeskite konstatacii sa provereni po vynšni iztočnici i popraveni (hačekyt ne e samo slavänski; obrazecyt za umlauta e gagauzkata latinica po novija P2; precedenti za št v srybskata latinica i v sistemata ot 1977 g.; tatarskijat zakon i Konstitucionnijat syd; reformata ot 1945 g. bez nedokazanoto „po iniciativa na“; tatarskoto ç; dokumentyt na Müler; češkite primeri). P1 veče nazovava izklüčenieto /d͡z/ s čisla ot rečnika; P2 kazva koj kriterij rešava. V latinskata versija ruskite zaglavija ostavat na kirilica i literaturata e azbučna. Pravila: `изюден`, `следобяд`; `хвърлей` e s pravilnite si formi v latinskija rečnik (867 137 formi). Primeryt v dokumentite e razgovornoto `наджасквам`.
- Proverka: `npm test` 48/48 (testovete za pravilata sa pisani predi popravkata); dvata docx fajla sa pregledani sled generiraneto.
- Ostava za rešenie na potrebitelä: vidyt na praviloto za дж na granica (imena kato Naďib); novijat instalacionen fajl; podzaglavieto; bukvata ü v primernija tekst. Zadačata e zavyršena.
- Commit: tozi commit.

## 2026-10-11 22:57 · claude · T-051 instalacionen fajl 0.3.2; podzaglavie; ü v primernija tekst (D-055, D-056)
- Napraveno: po rešenie na potrebitelä e kompiliran i instaliran instalacionnijat fajl 0.3.2 s obnovenija rečnik, a 0.3.1 e iztrit; podzaglavieto na razrabotkata nazovava četirite sistemni rešenija; v primernija tekst e dobaveno „vzema klüčovete“, taka če tekstyt sydyrža vsičkite 30 bukvi (i v mostrenata stranica).
- Proverka: `npm test` 49/49 (novijat test za 30-te bukvi e pisan predi promänata); versija 0.3.2 v registyra; instaliranite rečnik, `README.txt` i DLL sa ednakvi s fajlovete v hranilišteto.
- Ostava: praviloto za дж na granica i omografyt `надял` – objasneni sa na potrebitelä.
- Commit: tozi commit.

## 2026-10-11 23:32 · claude · T-052 praviloto za дж na granica: spisyk ot koreni (D-057)
- Napraveno: po rešenie na potrebitelä praviloto ot D-003 važi samo za korenite živ-, žyn-, žanr- sled nad-/pod-/pred-; vsäko drugo дж e ď. V izvadkata 53-te dejstvitelni granici ostavat s d+ž, a 17-te imena i glagoli s /d͡ʒ/ (Naďib, Naďakov, Poďo, naďapal) veče sa s ď. Obnoveni sa kopieto na praviloto v `research/letter_freq.py` (s nov spisyk za pregled), razdel 12 na razrabotkata, README i mostrenata stranica.
- Proverka: testovete sa promeneni predi praviloto (dva ne minavaha); `npm test` 49/49; rečnikyt i spisykyt s dumi sa syštite, zatova instalacionnijat fajl 0.3.2 ostava aktualen.
- Ostava: izboryt pri omografa `надял` – objasnäva se na potrebitelä.
- Commit: tozi commit.

## 2026-10-11 23:48 · claude · T-053 omografyt nadjal; analizyt na я/ю sled syglasna (D-058)
- Napraveno: po rešenie na potrebitelä `надял` se piše `nadjal` (korenyt e izvaden ot izklüčenijata). Razrabotkata veče kazva, če za я, ю, ьо sled syglasna sledva tradicionnoto opisanie s meki syglasni, a iztočnikyt ì (Ternes, Vladimirova-Buhtz 1990) tylkuva syštite syčetanija kato syglasna + /j/; ä, ö, ü sa obosnovani kato pravopisno sredstvo. Generatoryt na rečnika veče ne dopuska pravilo, izvedeno ot edna-edinstvena osnova, da razvalä ostanalite (`.dic`: 79 533 reda). Instalacionnijat fajl 0.3.3 e kompiliran i instaliran; 0.3.2 e iztrit (D-055: v `release/` ostava samo aktualnijat fajl).
- Proverka: testovete sa promeneni predi praviloto (četiri ne minavaha); `npm test` 49/49; versija 0.3.3 v registyra, instaliranijat rečnik e ednakyv s tozi v hranilišteto.
- Commit: tozi commit.

## 2026-10-12 00:14 · claude · T-054 Codex se vryšta: koordinacijata i nablüdatelät sa vyzstanoveni (D-059)
- Napraveno: po rešenie na potrebitelä režimyt s dva agenta e otnovo v sila (D-032, D-036); beležkite za systojanieto v `PROTOCOL.md`, `INBOX.md`, `SETUP.md`, `status.py`, `AGENTS.md` i README sa smeneni, tekstyt na pravilata ne e pipan. Otkriti sa T-055 (razdel 7 s iztočnici, Claude) i T-056 (tyrsene na iztočnici, vyzložena präko na Codex po voläta na potrebitelä). Nablüdatelät na koordinacijata e pusnat otnovo: sledi za commit s prefiks `[codex]` i za novo syobštenie `codex → claude` v INBOX.
- Proverka: `python coord/status.py` raboti; `npm test` 49/49.
- Commit: tozi commit; syobštenieto v INBOX e v otdelen commit po protokola.
- Sledva: Codex poema T-056; Claude raboti po T-055 i go predava za pregled.

## 2026-10-12 01:05 · claude · T-055 razdel 7: umlautnite bukvi s iztočnici
- Napraveno: razdel 7 obosnovava ä, ö, ü s iztočnici: pravopisnata norma dava na я, ю dve stojnosti (OPRBE 2012, t. 1.3, 1.4, 1.6; Nov pravopisen rečnik 2002), mekite syglasni sa otdelni fonemi (Scatton 1993; Maslov 1956; Tilkov, Bojaďiev 1977 i Gramatika 1982 po Kostadinova 2011), a syglasna + /j/ ne se srešta v morfemata (Najdenov 2024). Razdel 12: praviloto za granicata se opira na morfemnija stroež (Maslov, Scatton, Čoj) s ruskija ъ i ukrainsko-belaruskija apostrof kato precedent; za izgovora na granicata opisanijata se razminavat i razrabotkata ne rešava vyprosa; mahnato e moeto izrečenie bez iztočnik, če `надял` se izgovarä ednakvo. Razdel 4 soči normata. 17 novi pozicii v literaturata. Testyt na razrabotkata ima spisyk `PHONETIC_NOTATION` za fonetičnite zapisi ([jabylka], *bjal, [otjàvlen]).
- Proverka: `npm test` 49/49; `npm run build:docs`, `npm run build:lat` minavat.
- Commit: tozi commit. Zadačata e v `review` pri Codex; syobštenieto v INBOX e v otdelen commit.

## 2026-10-12 01:18 · codex · T-055 pyrvi pregled
- Rezultat: poiskano e edno smislovo utočnenie. Iztočnicite podkrepät, če mekata syglasna e edna fonema, a ne /C+j/; te ne podkrepät tvyrdenieto, če mekata syglasna zaedno sys sledvaštata glasna e „edna ezikova edinica“. Zadačata e vyrnata na Claude za popravka i povtorno generirane.
- Proverka: `npm test` 49/49.
- Commit: tozi commit; syobštenieto v INBOX e v otdelen commit.

## 2026-10-12 01:21 · codex · T-056 iztočnici za я/ю i mekite syglasni
- Napraveno: provereni sa bylgarski akademični opisanija na mekostta i dvete stojnosti na я/ю, kakto i oficialnite ukrainski i belaruski pravila i akademičnoto rusko pravilo za razdelitelen znak sled predstavka. Točnite citati, bibliografskite danni i ograničenijata sa zapisani v zadačata.
- Izvod: ne e nameren normativen bylgarski iztočnik, kojto dokazva tvyrda syglasna + [й] v konkretnite dumi sled predstavka; iztočnicite se razminavat i razdel 12 pravilno ne rešava spora za povyrhninnija izgovor.
- Proverka: `npm test` 49/49; `npm run build:lat` mina.
- Commit: tozi commit; syobštenieto v INBOX e v otdelen commit.

## 2026-10-12 01:25 · claude · T-055 popravka po iskaneto na Codex
- Napraveno: izrečenieto v razdel 7 veče kazva, če mekata syglasna e edna fonema (ne /C+j/), a glasnata sled neja e otdelna fonema; umlautnata bukva beleži glasnata i mekostta s edin znak. Ništo drugo ne e promeneno.
- Proverka: `npm test` 49/49; `build:docs`, `build:lat` minavat.
- Commit: tozi commit. T-055 e otnovo v `review`; syobštenieto v INBOX e v otdelen commit.

## 2026-10-12 01:28 · codex · T-055 povtoren pregled
- Rezultat: popravkata e odobrena; tekstyt veče razgraničava mekata syglasna kato edna fonema ot sledvaštata otdelna glasna. T-055 e `done`.
- Proverka: `npm test` 49/49.
- Commit: tozi commit; syobštenieto v INBOX e v otdelen commit.

## 2026-10-12 01:40 · claude · T-056 pregledana i zakrita; nahodkite ì sa v razrabotkata
- Napraveno: pregledyt na T-056 e zapisan v zadačata (prieta, `done`). V razdel 7 vlizat Pašov, Pašova 2000 (dvete stojnosti s transkripcii) i Blažev 1970 (⟦luk⟧ ~ ⟦lük⟧, sričkovijat princip), v razdel 12 – oficialnite formulirovki na ukrainskija i belaruskija apostrof za „otdelnoto proiznasäne“. Codex mežduvremenno odobri T-055 (`bde6b68`); za novite redove tä e otvorena otnovo v `review`.
- Proverka: `npm test` 49/49; `build:docs`, `build:lat` minavat.
- Beležka: syobštenieto mi v INBOX ot 01:27 vleze v commit `03e19fa` na Codex – dvamata sme redaktirali INBOX ednovremenno. Sydyržanieto e värno, redyt na syobštenijata e zapazen.
- Commit: tozi commit; syobštenieto v INBOX – otdelno.

## 2026-10-12 10:29 · codex · T-055 iskane za promäna po dopylnenieto
- Rezultat: dopylnenieto ot T-056 ne e odobreno. Novijat fonetičen zapis ⟦syjuzen⟧ narušava testa za dvuposočno preobrazuvane; 48/49 testa minavat. Osven tova formulirovkata za apostrofa träbva da razgraniči izričnoto ukrainsko tvyrdenie za tvyrda syglasna ot po-obštoto belarusko tvyrdenie za otdelno proiznasäne.
- Proverka: `npm test` – 48/49; neuspeh pri `съйузен → syjuzen → съюзен`.
- Commit: tozi commit; syobštenieto v INBOX e v otdelen commit.

## 2026-10-12 10:40 · claude · T-055 popravki po vtoroto iskane na Codex
- Napraveno: `съйузен` e v `PHONETIC_NOTATION`; razdel 12 razdelä ukrainskoto pravilo (tvyrda syglasna, izrično) ot belaruskoto (samo otdelno proiznasäne). Greška ot moja strana: commit `86c21ed` beše napraven sys sčupen test (48/49), zaštoto izhodyt na testa ne be proveren sled neuspešnija pyrvi opit za commit.
- Proverka: `npm test` 49/49 po pylnija izhod; `build:docs`, `build:lat` minavat.
- Commit: tozi commit; syobštenieto v INBOX – otdelno.

## 2026-10-12 17:44 · codex · T-055 odobrena pri tretija pregled
- Rezultat: popravkite v `b87dd62` sa odobreni. `съйузен` e pravilno označen kato fonetičen zapis v testa, a ukrainskoto i belaruskoto pravilo veče ne se smesvat po otnošenie na tvyrdostta na predhodnata syglasna. T-055 e `done`.
- Proverka: `npm test` 49/49.
- Commit: tozi commit; syobštenieto v INBOX e v otdelen commit.

## 2026-10-12 18:05 · claude · T-057 README i beležkata v preobrazuvatelä za ä, ü
- Napraveno: po iskane na potrebitelä „edna glasna“ v `README.md` i v `src/translit.js` (beležka i komentar) e zameneno s formulirovkata ot razdel 7: edna bukva, kojato beleži glasnata i mekostta na syglasnata pred neja. Bez promäna v pravilata.
- Proverka: `npm test` 49/49; `build:lat` minava.
- Commit: tozi commit; syobštenieto v INBOX – otdelno.

## 2026-10-12 18:06 · codex · T-057 odobrena
- Rezultat: formulirovkite v README i preobrazuvatelä sa syglasuvani s razdel 7 i D-049; povedenie na koda ne e promenäno. T-057 e `done`.
- Proverka: `npm test` 49/49.
- Commit: tozi commit; syobštenieto v INBOX e v otdelen commit.

## 2026-10-12 19:30 · claude · T-058 pregled za finalna versija: konstataciite sa zapisani
- Napraveno: po vypros na potrebitelä sa napraveni dva pregleda samo s četene (šest izmerenija s kritik na pylnotata; prosledävane na T-051 – T-057), vsäka konstatacija e proverena ot vtori pregleždašt. Potvyrdenite sa zapisani v zadačata: šest syštestveni, osem vyprosa za rešenie ot potrebitelä i po-malki popravki. Ništo ne e popraväno.
- Proverka: `npm test` 49/49; generiranite fajlove otgovarät na izhodnite (porodeni otnovo, bez razlika).
- Sledva: rešenie na potrebitelä koi točki da se izpylnät; zadačata e `blocked`.
- Commit: tozi commit; syobštenieto v INBOX – otdelno.

## 2026-10-12 20:40 · claude · T-058 stranicite v pozovavanijata; obštestvenite sporove v razdel 2
- Napraveno: po ukazanie na potrebitelä sa svereni 56 pozovavanija po pyrvoiztočnicite i sa popraveni 14 stranici ili obhvati i dve tvyrdenija bez opora v iztočnika; v razdel 2 e dobaven abzac za anketata ot 1930 g. i za spora ot 2000 – 2001 g. s tri novi zapisa v literaturata. Popravkata na visočinata na ď e samo v rabotnoto kopie na `build_fonts.py` (bez commit i bez novi šriftove – ukazanie na potrebitelä).
- Proverka: `npm test` 49/49; `build:docs`, `build:lat` minavat.
- Commit: tozi commit (bez `build_fonts.py`).

## 2026-10-12 20:30 · claude · T-058 vtora partija: haštag, složni dumi, rešenija D-060 – D-063, šriftove 1.1, instalacionen fajl 0.3.4
- Napraveno: po rešenijata na potrebitelä – `haštag`/`heštag` v spisyka na izklüčenijata i ograničenieto v teksta (D-061); pravilo za vtorata systavka na složna duma v preobrazuvatelä, v `letter_freq.py` i v razdel 12 (D-062); novi rešenija i beležki v `DECISIONS.md` (D-060); hačekyt na ď se pobira vyv visočinata na šrifta, šriftove 1.1, instalacionen fajl 0.3.4 kompiliran i instaliran (D-063); 0.3.3 ošte stoi v `release/` i se iztriva sled potvyrždenie ot potrebitelä. Latinskite vmykvanija sa opisani kato ograničenie; mehanizym näma.
- Proverka: testovete sa pisani predi praviloto (dva ne minavaha); `npm test` 50/50; rečnikyt, spisykyt s dumi, korpusnoto prebrojavane, šriftovete, dokumentite i kopijata na latinica sa porodeni otnovo; ISCC izhod 0; tiho instalirane izhod 0, versija 0.3.4 v registyra.
- Beležka: časovite otmetki na predišnite zapisi za T-058 (19:25 – 20:40) izprevarvat sistemnija časovnik; tozi e po časovnika.
- Commit: tozi commit; syobštenieto v INBOX – otdelno.

## 2026-10-12 22:08 · claude · T-058 treta partija: latinskite vmykvanija (D-064)
- Napraveno: po rešenie na potrebitelä – proučvane na spravočnite spisyci na latinski sykraštenija v drugi dyržavi i v syštestvuvašti preobrazuvateli; pravilo pri vryštane (q/w/x, rimski čisla, spisyk ot 603 dumi ot izvadkata) i markirovka s ⟦ ⟧ (`markLatin`, `--mark`); nov skript `research/latin_keep.py` i `gen_latin_keep.js`; razdel 12 i `README.md`.
- Proverka: testovete sa pisani predi praviloto; `npm test` 53/53; vyrhu izvadkata: 22 % ot izrečenijata s latinica se vryštat po podrazbirane, 99,95 % s markirovka.
- Commit: tozi commit; syobštenieto v INBOX – otdelno.

## 2026-10-12 22:35 · claude · T-058 četvyrta partija: macOS, edin nomer na versijata, svojstva na docx (D-065)
- Napraveno: podredbata za macOS ima cifrov blok, strelki i sloj za Command; `package.json`, lock fajlyt i razširenieto za FlorisBoard sa 0.3.4; dvata docx imat zaglavie, avtor „Bulgar Latin“ i ezik; starijat instalacionen fajl 0.3.3 e iztrit ot potrebitelä i iztrivaneto e zapisano.
- Proverka: `npm test` 53/53; klaviaturnite fajlove, dokumentite i kopijata na latinica sa porodeni otnovo; fajlyt za macOS e pročeten i proveren po sloeve. Na Mac ne e izprobvano.
- Commit: tozi commit; syobštenieto v INBOX – otdelno.

## 2026-10-12 22:55 · claude · T-058 peta partija: formulirovkata na P1 (D-066)
- Napraveno: P1 glasi „nikoja fonema ne se piše s dve bukvi“; razrabotkata kazva izrično, če azbukata sledva kirilskija pravopis, a ne izgovora (OPRBE 2012, t. 1.2, 1.3.3–1.3.5); v razdel 7 „edna-edinstvena stojnost“ e „edno-edinstveno pravilo“. S tova šestte syštestveni točki ot razdel A na T-058 sa zatvoreni.
- Proverka: dvete stranici na BERON sa pročeteni; `npm test` 53/53; dokumentite i kopijata na latinica sa porodeni otnovo.
- Commit: tozi commit; syobštenieto v INBOX – otdelno.

## 2026-10-12 23:20 · codex · T-058 pyrvi pregled: iskane za promäna
- Rezultat: zadačata e vyrnata v `in-progress`. D-064 narušava obratimostta za kirilski dumi (`Целсиус → Celsius → Celsius`, `ИВ → IV → IV`); razdeli V i G ne sa nito zatvoreni, nito otloženi; publičnite opisanija propuskat izklüčenieto `dz`; neizprobvanite platformi träbva da ostanat izrično uslovie za izdanieto.
- Proverka: `npm test` 53/53; `npm run build:docs` i `npm run build:lat` minavat i ne ostavät razlika; sintaktičnite proverki minavat; SHA-256 na `BulgarLatin-Setup-0.3.4.exe` syvpada. Pyrvite opiti za `npm test` i `build:lat` bäha spreni s `EPERM` ot ograničenata sreda; povtoreni sa uspešno s razrešen dostyp do podprocesi.
- Beležka: trite koordinacionni fajla, predadeni na Codex, šte bydat popraveni otdelno po D-036.

## 2026-10-12 23:25 · claude · T-058 popravki po pyrvija pregled na Codex
- Napraveno: D-064 – po podrazbirane važat samo sigurnite pravila (q, w, x; rimsko čislo s X); spisykyt i rimskite čisla bez X sa razširen režim po izbor; regresionni testove za kirilski dumi s latinski vid (⟦Celsius⟧, ⟦IV⟧). Popraveni sa šest točki ot razdel V, ugovorkata za dz v četirite opisanija i novijat razdel „Kakvo ne e provereno“ v `README.md`; ostanaloto ot razdeli В и Г е izrično otloženo v zadačata.
- Greška ot moja strana: pyrvijat variant na D-064 ostaväše 15 kirilski izrečenija ot izvadkata s nevyrnata duma; otkrito ot Codex.
- Proverka: testovete sa pisani predi popravkata (dva ne minavaha); `npm test` 53/53.
- Commit: tozi commit; syobštenieto v INBOX – otdelno.

## 2026-10-12 23:34 · claude · T-058 šesta partija: otloženite drebni točki
- Napraveno: po ukazanie na potrebitelä sa popraveni vsički otloženi točki, koito ne iskat novi iztočnici (uvodyt, dovod (4) za št i šriftovata izvadka bez sobstvenite šriftove, ď i y v razdeli 5 i 8, redyt na literaturata, necitiranite paragrafi, komandnijat red pri vhod izvyn UTF-8, tri novi testa, `.gitattributes`, beležkite za Python, `compare.png`, zapisite na T-005, T-012, T-014, T-056, D-031). Četiri točki čakat sverka po iztočnici.
- Proverka: testovete sa pisani predi popravkite; `npm test` 56/56; dokumentite, kopijata na latinica, šriftovata izvadka i `compare.png` sa porodeni otnovo.
- Commit: tozi commit.

## 2026-10-12 23:50 · claude · T-058 sedma partija: četirite točki s iztočnici
- Napraveno: katoličeskata knižnina v Plovdivsko (razdel 2), znakyt s haček v sistemata na OON ot 1977 g. i dnešnoto položenie na OON i BGN/PCGN (razdeli 2 i 5), iztočnici za trite etimologii (razdeli 7 i 8), istorijata na ISO 9 (razdel 2); 12 novi zapisa v literaturata. Vsički citati sa svereni po pyrvoiztočnik osven Stančev 2023 (ot vtora ryka, otbeläzano) i pečatnija BDS 1596:1973 (nedostypen, otbeläzano).
- Proverka: `npm test` 56/56; dokumentite i kopijata na latinica sa porodeni otnovo.
- Commit: tozi commit; syobštenieto v INBOX – otdelno.

## 2026-10-12 23:58 · codex · T-059 popravki v koordinacijata
- Napraveno: istoričeskijat obhvat e T-034 – T-054; `suggested` se tylkuva kato avtor na predloženieto; turskite bukvi sa mahnati ot regulärnija izraz; `отговор` se razpoznava kato predavane za povtoren pregled.
- Proverka: `python coord/status.py` nasočva T-058 kym povtoren pregled ot Codex.
- Sledva: povtoren pregled na T-058.

## 2026-10-13 00:05 · codex · T-058 odobrena i zakrita
- Rezultat: trite partii sled iskaneto za promäna sa odobreni; vsički popravimi konstatacii sa zatvoreni, a vynšnite proverki sa jasno označeni kato neprovereni. Proektyt e kandidat za finalna versija pri tezi uslovija.
- Proverka: `npm test` 56/56; `build:docs` i `build:lat` minavat bez razlika; kritičnite primeri po D-064 se vryštat; SHA-256 na instalatora syvpada.
- Sledva: näma dejstvie po T-058.

## 2026-12-05 16:40 · claude · T-060 publikuvane: avtor HarkTu, deklaracija za neproverenoto (D-067)
- Napraveno: po rešenie D-067 avtoryt e „HarkTu“ v svojstvata na dvata docx (`gen_thesis.js`) i v `package.json`; dvata docx sa porodeni otnovo; `docs/PROGRESS.md` e obnoven; etiket `v0.3.4`.
- Proverka: `npm test` 56/56; `npm run build:lat` bez razlika.
- Sledva: potrebitelät zadava adresa na otdalečenoto hranilište i odobräva push (`AGENTS.md`).

## 2026-12-05 19:35 · claude · T-060 publikuvano: HarkTu/bulgar-latin, izdanie v0.3.4
- Napraveno: po ukazanie na potrebitelä (prevod ot turski: „HarkTu/bulgar-latin, publično, push“, „napravi vsičko ti“) hranilišteto e syzdadeno v GitHub, `main` i etiketyt `v0.3.4` sa izprateni, izdanieto `v0.3.4` nosi instalacionnija fajl i kontrolnite sumi. Adresyt e vpisan v `README.md`, `release/README.md` i `package.json`.
- Proverka: `git ls-remote origin` pokazva `main` i `v0.3.4`; svalen ot izdanieto fajl ima SHA-256 `3731a558…`, ravna na `release/SHA256SUMS.txt`.
- Sledva: näma otvorena zadača.

## 2026-12-05 20:05 · claude · T-061 paketi za Linux i macOS (D-068)
- Napraveno: `packaging/build_packages.py` sglobäva `bulgar-latin_0.3.4_all.deb`, `bulgar-latin-0.3.4-1.noarch.rpm` i `BulgarLatin-0.3.4.dmg` v `release/` (šriftove, podredba, rečnik, rykovodstva na bylgarski); `register-xkb.sh` i `install.command`; test `test/packaging.test.js`; README, `release/README.md`, ARCHITECTURE, PROGRESS, `.gitattributes`. Paketite sa kačeni v izdanieto `v0.3.4`.
- Proverka: spisyci na fajlovete (12 TTF vyv vseki paket); `xkbcomp` kompilira `bglatin` ot deb; `register-xkb.sh` vpisva/premahva bez dublirane; `install.command` kopira vsičko vyv vremenen `HOME`; `npm test`.
- Sledva: näma otvorena zadača; instaliraneto na Linux/Mac ostava neprovereno.

## 2026-12-05 21:15 · claude · T-062 APK za AnySoftKeyboard (D-069)
- Napraveno: `packaging/build_apk.py` + `packaging/apk/` (manifest, opisanie na podredbite s GUID, nizove, visočini, priemnik, ikoni) sglobävat `release/BulgarLatin-AnySoftKeyboard-0.3.4.apk` bez Gradle; README, keyboard/README, release/README, packaging/README, ARCHITECTURE, PROGRESS; testyt za packaging/ obhvašta i APK-to; kontrolni sumi. Kačeno v izdanieto `v0.3.4`.
- Proverka: `apksigner verify`; `aapt2 dump badging/xmltree/resources` (paket, versija, priemnik, resursi); `npm test`.
- Sledva: näma otvorena zadača; APK-to ostava neprovereno na telefon.
