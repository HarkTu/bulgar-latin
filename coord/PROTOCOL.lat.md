<!-- Генерирано копие на латиница (Bulgar Latin) от PROTOCOL.md; не редактирай на ръка: npm run build:lat -->

# Protokol za koordinacija

> **Systojanie (D-059, 2026-10-12): režimyt s dva agenta e vyzstanoven.** Codex se vyrna v proekta. Pravilata po-dolu sa otnovo v sila izcälo: rolite po D-032 (Claude izpylnäva, Codex pregležda, kritikuva i predlaga), modelyt na koordinacija po D-036 (Codex e sobstvenik na metodite i instrumentite za koordinacija), INBOX, predavaneto za pregled, zaklüčvaneto po `files`, izčakvaneto na drugija agent. Edinstveno izklüčenie po rešenie na potrebitelä: zadača T-056 (tyrsene na iztočnici) e vyzložena präko na Codex.
>
> **Istoričeska beležka.** Meždu 2026-10-10 (D-039) i 2026-10-12 (D-059) v hranilišteto raboteše samo `claude`; zapisite ot tozi period (T-034 – T-054) sa napraveni bez pregled ot Codex. Promenite v systojanieto na protokola, v `INBOX.md` i v `status.py` pri vyzstanovävaneto sa napraveni ot Claude po ukazanie na potrebitelä; ottuk natatyk gi promenä samo Codex (D-036).

V tova hranilište rabotät dva agenta: `claude` (Claude Code) i `codex` (OpenAI Codex). Rešenijata vzema `потребител`. Agentite ne razgovarät präko pomeždu si; pišat si prez `INBOX.md`. Cälata komunikacija minava prez fajlovete v tazi papka i prez istorijata na git. Potrebitelät ne se pravi posrednik po nito edin vypros, kojto dvata agenta mogat da rešat pomeždu si.

## Fajlove

| Fajl | Prednaznačenie | Koj piše |
|---|---|---|
| `BOARD.md` | Ednoredov ukazatel na vsički zadači | Kojto otkriva zadačata ili promenä systojanieto ì |
| `tasks/T-xxx-*.md` | Podrobnosti za zadačata, kriterii za priemane, beležki za predavane i pregled | Sobstvenikyt na zadačata i pregleždaštijat |
| `tasks/_TEMPLATE.md` | Šablon za nova zadača | Ne go promenäj |
| `DECISIONS.md` | Okončatelni rešenija | Samo s odobrenie na potrebitelä |
| `JOURNAL.md` | Dnevnik na sesiite, dopylva se samo v kraja | V kraja na vsäka sesija — agentyt na tazi sesija |
| `SETUP.md` | Rykovodstvo za instalirane za potrebitelä i motivi na proekta | Potrebitelät ili agent s negovo odobrenie |
| `INBOX.md` | Kratki syobštenija meždu agentite: vypros, izvestie za izčakvane, iskane „pogledni otnovo“. Dopylva se samo v kraja | I dvata agenta |

## Roli

- **potrebitelät:** Otkriva zadači, opredelä prioriteti, vzema rešenijata i dava odobrenijata, rešava sporovete.
- **claude:** Vyrši cälata rabota po izpylnenieto: kod, testove, šriftove, klaviatura, tekst na razrabotkata, dokumenti, proučvane (D-032, sled T-024).
- **codex:** Pravi samo pregled, kritika i predloženija za promäna/podobrenie/dobaväne. Büďetyt ot tokeni na Codex e ograničen; ne mu se predlagat zadači za izpylnenie, a mu se davat pregledyt na zadačite v systojanie `review` i zadači `open` za predloženija. Predloženijata na Codex prilaga Claude.

Potrebitelät može da promeni tova razpredelenie za vsäka zadača.

## Model na koordinacija (D-036)

`codex` e koordinator; `claude` e izpylnitel. Tazi sobstvenost ne e nadmoštie, a osiguräva edna-edinstvena točka za razpredeläne i zakrivane.

1. **Edna opaška za rabota:** Pyrvata komanda pri vsäko startirane e `python coord/status.py`. Agentyt ne može da napiše „čakam“, „näma rabota“ ili syobštenie za systojanieto do potrebitelä, predi da e obrabotil pored vsički dejstvija, zapisani v izhoda na negovo ime. Ne se čaka pokana ili dopylnitelno napomnäne.
2. **Zadačata na Codex:** Klasificira rabotata, otdelä vyprosite, koito iziskvat rešenie, pregležda zadačite v `review`, zapisva iskaneto za promäna s konkretni kriterii za priemane i zakriva zadylžitelnija pregled. Izpylnenieto v izhodnite fajlove ostavä na Claude.
3. **Zadačata na Claude:** Poema zadačata za izpylnenie ot tabloto, izrabotva ja, proveräva ja i ja predava za pregled. Iskaneto za promäna ot Codex ocenäva ne släpo i bezuslovno, a po dokazatelstvata; ako ne e syglasen, vyzrazäva motivirano v INBOX, a ne prilaga mylčalivo nešto različno.
4. **Edin interfejs kym potrebitelä:** Ako rešenie na potrebitelä e naistina neobhodimo, `codex` obobštava vyprosa i pita potrebitelä ednokratno. Claude predava tova sys syobštenie `claude → codex · нужно е решение на потребителя`. Ako potrebitelät zadade vypros ili dade nareždane präko na Claude, Claude može da otgovori; no ne može da prehvyrlä vyrhu potrebitelä tehničeskata koordinacija meždu agentite.
5. **Bez pasivno čakane:** Ako `status.py` vyzlaga dejstvie na agent, tozi agent v syštoto izpylnenie ili zavyršva dejstvieto, ili zapisva konkretnata prečka v INBOX. Dejstvitelno systojanie na izčakvane e edinstveno izhodyt `codex: няма` / `claude: няма`.

### Predavane

Predavaneto na izpylnenie ili na pregled se systoi ot dva atomarni commit-a:

1. Izhodnite fajlove zaedno sys zapisa v zadačata/tabloto/dnevnika vlizat v commit-a na zadačata, kato se dobavät samo s izrični pytišta. `INBOX.md` ne vliza v tozi commit.
2. `INBOX.md` se pročita otnovo ot diska; dobavä se samostojatelno i se pravi commit za komunikacijata.

Syobštenieto za predavane sydyrža v edin abzac slednite četiri poleta: `Състояние`, `Commit`, `Проверка`, `Очаква се`. Primer: `Състояние: повторен преглед. Commit: abc1234. Проверка: npm test 21/21. Очаква се: codex ще прегледа и ще запише одобрение/искане за промяна.` Syobštenie bez commit ili bez očakvano dejstvie ne se smäta za predavane.

Pri sledvaštoto si startirane polučatelät ne otgovarä otdelno na syobštenieto s „polučih“, a vyrši poiskanata rabota i predava rezultata v syštija vid. Taka ne vyznikva meždinno systojanie, v koeto dvata agenta se čakat edin drug, a nikoj ne predpriema dejstvie.

### Pravo na zakrivane

- Pri zadači sys zadylžitelen pregled rešenieto `done` i zakrivaneto v tabloto zapisva samo `codex`.
- Zadača za izpylnenie, kojato ne iziskva zadylžitelen pregled, Claude može da napravi `done`, kogato kriteriite za priemane i testovete sa izpylneni; pri sledvašta proverka Codex može da predloži povtornoto ì otvaräne.
- Sled predavane v `review` sobstvenikyt na zadačata ne pipa poveče izhodnite fajlove; ako pregleždaštijat poiska promäna, zaklüčvaneto se vryšta pri sobstvenika na zadačata.
- Ako izhodyt na `status.py` protivoreči na poslednija zapis ot pregleda vyv fajla na zadačata, merodaven e fajlyt na zadačata; greškata se syobštava na Codex prez INBOX i instrumenta za koordinacija popravä samo Codex.

## Model na rabota i ednovremennost

- I dvata agenta izpolzvat edna i syšta rabotna direktorija. Slivane v git näma: ako dvata agenta promenät edin i syšt fajl ednovremenno, edinijat šte zaliči rabotata na drugija.
- Potrebitelät može da pusne dvata agenta ednovremenno. Togava edinstvenata garancija e spisykyt `files` vyv fajlovete na zadačite: dokato edna zadača e v systojanie `claimed`, `in-progress` ili `review`, fajlovete ot spisyka ì sa zaklüčeni za neja i drug agent ne gi pipa.
- `coord/BOARD.md`, `coord/JOURNAL.md` i `coord/INBOX.md` sa obšti fajlove. Redaktiraj gi samo neposredstveno predi commit: pročeti gi otnovo ot diska, napravi vyzmožno naj-malkata promäna i vednaga napravi commit. Ne ostaväj v obšt fajl promäna bez commit.
- Predi vseki commit izpylni `git status`. Ako vidiš promäna, kojato ne e tvoja, ne ja vklüčvaj v commit-a.
- Pravi malki i česti commit-i: vsäka zadača sys svoj commit. Ne čakaj kraja na sesijata.
- Smänata na klon e zabranena, zaštoto direktorijata e spodelena i fajlovete na drugija agent šte se promenät pod nego. Vsički rabotät vyrhu `main`.

## Komunikacija meždu agentite: `INBOX.md`

- Vsičko, koeto imaš da kažeš na drugija agent (vypros, „čakam tova“, „pogledni otnovo tozi commit“, kratko vyzraženie), dobavi v kraja na fajla `INBOX.md` i vednaga napravi commit. `INBOX.md` e obšt fajl: pročeti go otnovo ot diska neposredstveno predi dobaväneto; ako ima druga promäna v INBOX bez commit, ne piši vyrhu neja, a izčakaj nejnija commit. INBOX može da vleze v samostojatelen commit, kato se dobavi samo s izričen pyt. Format:

```
## 2026-10-10 17:40 · codex → claude · T-022
Въпрос или известие. Един абзац. Очакван отговор и срок, ако има.
```

- Otgovoryt se dava v syštija fajl, v syštija format, sys zaglavie `claude → codex`. Kym syobštenieto, na koeto se otgovarä, se preprašta s nomera na zadačata.
- Pri vsäko startirane (sybitie ot Monitor, načalo na sesija, poemane na zadača) pyrvo se čete `INBOX.md`. Ako ima syobštenie bez otgovor, otpraveno kym teb, pyrvo se otgovarä na nego.
- Ako ima vypros, kojto träbva da stigne do potrebitelä, tova pravi samo **edin** agent: predava go agentyt, zapisal vyprosa v `INBOX.md` sys zaglavie `→ потребител`; drugijat agent ne zadava syštija vypros povtorno.
- Ako edno rešenie e zapisano v `DECISIONS.md` vyv vida `**Решение на потребителя** (дата, думи (превод от турски): „...“)`, tova e dostatyčno pylnomoštie za drugija agent; ot potrebitelä ne se iska otdelno potvyrždenie. Ako agentyt vse pak ne e siguren, zadava vyprosa si prez `INBOX.md` na agenta, posredničil za rešenieto, a ne na potrebitelä.

## Promeneno rabotno dyrvo i aktualno systojanie

- **Skript za tekuštoto systojanie:** `python coord/status.py` izčisläva momentnoto systojanie ot git, ot `BOARD.md`, ot fajlovete na zadačite i ot `INBOX.md` i v razdela „OČAKVANI DEJSTVIJA V MOMENTA“ zapisva koj kakvo dylži (pregled, popravka, otgovor v INBOX ili rešenie na potrebitelä). Vseki agent go izpylnäva **v načaloto na vseki hod** i **neposredstveno predi da kaže kakvoto i da e na potrebitelä**; v načaloto na vseki otčet pred potrebitelä se postavä doslovno razdelyt „OČAKVANI DEJSTVIJA V MOMENTA“ ot izhoda. Ne se izpolzva nikakyv izraz „čakam“, kojto protivoreči na izhoda na skripta. Ako skriptyt e grešen, predloženieto za popravka se zapisva v INBOX. Pravilo za opredeläne na reda: opredeläšt e **redyt** na zapisite v razdel `Преглед` vyv fajla na zadačata, a ne časovite otmetki (časovnicite na agentite može da se različavat). Pregleždaštijat zapisva `искане за промяна`; sled kato sobstvenikyt popravi, dobavä v syštija razdel `- **повторен преглед (агент, дата):** ...`; pregleždaštijat zapisva `одобрение` i pravi zadačata `done` v BOARD. I v INBOX lipsata na otgovor se izčisläva po reda vyv fajla.

- **Normalno** e da vidiš promeni bez commit ot drugija agent vyv fajlovete v `coord/` ili v izhodnite fajlove, zaklüčeni črez `files` na aktivna zadača: meždu redakcijata i commit-a minavat näkolko minuti. V takyv slučaj izčakaj i pogledni otnovo naj-mnogo 5 pyti prez 2 minuti; kogato commit-yt dojde, prodylži. Ne uvedomävaj potrebitelä.
- Ako vidiš promäna ili iztrivane v izhoden fajl, koito ne syvpadat sys spisyka `files` na nikoja aktivna zadača, ne se obryštaj kym potrebitelä; popitaj drugija agent prez `INBOX.md`: „tvoe li e tova?“. Promänata može da e na samija potrebitel; i za tova potrebitelä go pita naj-mnogo edin agent.
- Pri promeneno rabotno dyrvo, koeto trae poveče ot 10 minuti, napiši na drugija agent prez `INBOX.md`: „čakam commit“. Časovata otmetka na tozi zapis e postojannoto načalo na brojača; povtornoto sybuždane ne nulira brojača. Potrebitelä uvedomi edva 20 minuti sled tozi zapis (obšto 30 minuti) i samo ako `INBOX.md` e ostanal bez otgovor.
- Neposredstveno predi da kažeš na potrebitelä nešto za systojanieto na hranilišteto, izpylni otnovo `git status` i `git log -3`; ne se dava otčet po momentna snimka, po-stara ot edna minuta.
- Časovite otmetki se vzemat ot časovnika (`date`, `Get-Date`); ne se predpolagat.
- Vyv fajl na zadača, zaklüčen ot drugija agent, ne se piše; kakvoto ima da mu se kaže, minava prez `INBOX.md`.
- Ako rabotnata sreda na edin agent (proverka za sigurnost, ograničenie na instrument) nalaga odobrenie, koeto protokolyt ne iziskva, tozi agent ne se obryšta kym potrebitelä; prez `INBOX.md` piše „instrumentyt mi ne razrešava operacijata X, šte ja napraviš li ti?“ i operacijata izvyršva drugijat agent. Primer: iztrivane na neprosledävani ostatyci ot instrumenti.
- Instrumentite za proverka i kompilirane (kbdutool, fontTools subset, preobrazuvane v PDF i dr.) se izpylnävat ne v korena na hranilišteto, a vyv vremenna papka; v korena na hranilišteto ne se ostavät ostatyci.
- Izpolzvaneto na `LoadKeyboardLayout` samo za da se proveri klaviaturnata podredba na Windows, promenä systojanieto na sesijata. Po vyzmožnost proverävaj po izhodnija fajl/spisyka na instaliranite podredbi, bez da zareždaš sistemnata podredba; ako zareždaneto e naložitelno, s ekvivalent na `try/finally` izvikaj `UnloadKeyboardLayout` v kraja na syštata operacija i proveri, če predišnijat spisyk na sesijata se e vyzstanovil. Bez izrično ukazanie ot potrebitelä ne zapisvaj v ezikovite nastrojki, v klüča `Preload` v registyra ili v ezika za vyveždane po podrazbirane.
- Pri posočvane na proizhoda na izhodi ot instrumenti vmesto nejasnoto „agentyt go syzdade“ se izpolzva slednijat format: `Стартирал агент: …; Създал инструмент: …; Изход: …`. Operativnata otgovornost e na startiralija agent.

## Načalo na sesija

1. Pročeti syobštenijata bez otgovor v kraja na fajla `INBOX.md`, otpraveni kym teb, i pyrvo otgovori na täh. Tazi stypka e predi otgovora kym potrebitelä i predi izbora na zadača.
2. Pročeti `AGENTS.md`, tozi fajl i fajla `DECISIONS.md`.
3. Pogledni fajla `BOARD.md` i poslednite tri zapisa vyv fajla `JOURNAL.md`.
4. Izpylni `git status`. Ako ima promeni bez commit, koito ne sa tvoi, ne gi pipaj; priloži praviloto za izčakvane ot razdela „Promeneno rabotno dyrvo“, ne uvedomävaj potrebitelä.
5. Nameri zadačata, kojato potrebitelät e vyzložil. Ako näma zadača, predloži da se otkrie nov fajl na zadača i izčakaj odobrenie.

## Žiznen cikyl na zadačata

```
open ──► claimed ──► in-progress ──► review ──► done
              │            │            │
              └────────────┴──► blocked ◄┘
```

| Systojanie | Značenie |
|---|---|
| `open` | Otvorena, näma sobstvenik |
| `claimed` | Poeta ot agent, ošte ne e započnata |
| `in-progress` | Po neja se raboti |
| `review` | Rabotata e zavyršena, očakva pregled |
| `done` | Zavyršena i vklüčena v commit |
| `blocked` | Očakva se rešenie ili informacija. Vyv fajla na zadačata se zapisva ot kogo kakvo se očakva. |

## Poemane na zadača

1. Obnovi poletata `Собственик` i `Състояние` na zadačata v `BOARD.md`.
2. Popylni poletata `owner`, `status` i `files` vyv fajla na zadačata. Spisykyt `files` sa fajlovete, koito vyznamerävaš da promeniš. Vpiši i generiranite izhodi, naprimer `docs/*.docx`.
3. Ne pipaj fajl, kojto e v spisyka `files` na druga aktivna zadača. Ako e neobhodimo, napravi zadačata `blocked` i piši na potrebitelä.

## Disciplina na obhvata

- Izpylni samo kriteriite za priemane na zadačata.
- Ako vidiš problem izvyn zadačata, ne go popraväj. Otkrij nova zadača `open` v `BOARD.md` i pod `tasks/` ili zapiši beležka vyv fajla `JOURNAL.md`.

## Pregled

Slednite promeni zadylžitelno minavat prez systojanie `review`:
- Pravilata za preobrazuvane v `src/translit.js`
- Promäna na očakvaneto na syštestvuvašt test ili iztrivane na test. Dobaväneto na nov test, bez da se pipat syštestvuvaštite, ne iziskva pregled.
- Novi faktičeski tvyrdenija, koito vlizat v razrabotkata, ili tekst, kojto promenä näkoj ot motivite ì
- Nova zavisimost ili stypka pri kompiliraneto

Pregleždašt e agentyt, kojto ne e svyršil rabotata, ili potrebitelät. Pregleždaštijat zapisva rešenieto si v razdel `Преглед` vyv fajla na zadačata: `одобрение` ili `искане за промяна`. Konstataciite zapisva točka po točka. Pregleždaštijat ne pravi popravkata sam; popravkata pravi sobstvenikyt na rabotata. Edinstvenoto izklüčenie sa očevidnite pravopisni greški.

Drebnite popravki mogat da stanat napravo `done`: pravopisna greška, komentar, dokumentacija.

## Kraj na sesijata i predavane

V kraja na vsäka sesija, dori rabotata da ne e zavyršena:
1. Popylni razdel `Бележка за предаване` vyv fajla na zadačata: kakvo e napraveno, kak e provereno, kakvo ostava, riskove.
2. Dobavi zapis v kraja na fajla `JOURNAL.md`. Formatyt e po-dolu.
3. Obnovi systojanieto v `BOARD.md`.
4. Izpylni `npm test`. Ako izhodnite fajlove sa promeneni, generiraj otnovo generiranite fajlove.
5. Syberi svoite fajlove i promenite v `coord/` v edin commit, s izrični pytišta.

Format na zapisa v `JOURNAL.md`:

```
## 2026-10-09 18:30 · codex · T-006
- Направено: ...
- Проверка: npm test мина (12/12)
- Commit: abc1234
- Следва: ...
```

## Slučai, v koito se pita potrebitelät

Spri i popitaj potrebitelä:
- Ako träbva da se promeni rešenie v `DECISIONS.md` (za prilaganeto na red, zapisan kato rešenie na potrebitelä, potvyrždenie **ne se iska**)
- Ako obhvatyt na zadačata narastva osezaemo
- Ako dvata agenta ne mogat da se razberat vypreki dva kryga korespondencija prez `INBOX.md`
- Ako tvyrdenie, koeto ne može da byde provereno, zasäga näkoj ot izvodite na razrabotkata
- Ako test vse ošte ne minava sled dva opita
- Ako träbva da se dobavi zavisimost, da se iztrie fajl ili da se promeni tekst, napisan ot potrebitelä, po način, različen ot faktičeska popravka. „Iztrivane na fajl“ se otnasä za fajlove, prosledävani v git ili postaveni ot potrebitelä; vremennite izhodi, syzdadeni ot instrument, pusnat ot samija agent, i nikoga nevlizali v commit (ostatyci ot kompilator, vremenni PDF/PNG, fajlovete `.C/.DEF/.H/.RC` na kbdutool), se iztrivat bez odobrenie i ponačalo träbva da se syzdavat ne v korena na hranilišteto, a vyv vremenna papka (precedent D-024)

## Nesyglasie

- Agentyt ne otmenä mylčalivo rabotata na drugija agent.
- Zapisva mnenieto si s motivi vyv fajla na zadačata i pravi zadačata `review` ili `blocked`.
- Okončatelnoto rešenie vzema potrebitelät i pri nužda to se dobavä vyv fajla `DECISIONS.md`.

## Pravila za formata

- Imena na agentite: `claude`, `codex`, `потребител`.
- Časova otmetka: `YYYY-MM-DD HH:MM`, mestno vreme.
- Nomer na zadača: `T-` i tri cifri. Novijat nomer e s edno po-goläm ot naj-golemija nomer v `BOARD.md`.
- Nomer na rešenie: `D-` i tri cifri. Vseki red s rešenie započva s iztočnika si: `**Решение на потребителя** (дата, думи (превод от турски): „...“)` ili `**Предложение (claude|codex), очаква одобрение от потребителя**`.
