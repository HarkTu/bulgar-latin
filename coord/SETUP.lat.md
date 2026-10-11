<!-- Генерирано копие на латиница (Bulgar Latin) от SETUP.md; не редактирай на ръка: npm run build:lat -->

# Syvmestna rabota s Codex: instalirane i proekt na rešenieto

> **Arhiv (D-039, 2026-10-10).** Dokumentyt opisva rabotata s dva agenta. Codex e otteglen ot proekta i opisanite stypki veče ne se prilagat; pazi se kato zapis.

Tozi dokument e napisan za teb. Agentite četat fajlovete `AGENTS.md` i `PROTOCOL.md` pri vsäka sesija. Ne e nužno da četat tozi dokument.

## 1. Obobštenie

V tova hranilište rabotät dva agenta: Claude Code i Codex. Rešenijata vzemaš ti. Agentite ne razgovarät präko pomeždu si. Obštuvat črez fajlovete v papkata `coord/` i črez istorijata na git.

Syštinskata polza ot syvmestnoto izpolzvane na dve različni semejstva modeli e vzaimnijat kontrol. V tozi proekt naj-skypata greška e v razrabotkata da vleze neprovereno tvyrdenie. Tova, koeto edinijat model propusne, drugijat može da ulovi.

Trite riska, kym koito e nasočena sistemata:
- Dvata agenta da pišat ednovremenno v edin i syšt fajl
- Okončatelnite rešenija da se obsyždat otnovo
- V razrabotkata da vläzat neprovereni tvyrdenija

## 2. Predložen ekip

| Rolä | Koj | Zašto ja ima |
|---|---|---|
| Vzemašt rešenijata | Ti | Rešenija, prioriteti, odobrenija i razrešavane na sporovete |
| Izsledovatel i redaktor | Claude Code | Proučvane v mrežata, bylgarskijat tekst na razrabotkata, ezikovedska proverka, pregled |
| Izpylnitel | Codex | Kod, testove, kompilirane i rabota po instrumentite |

Ne dobavih treti agent. Proektyt e malyk, a vseki nov agent uveličava težestta na koordinacijata. Rolite sa samo po podrazbirane; možeš da dadeš vsäka zadača na kojto agent poiskaš.

## 3. Planove za agentite

### Claude Code

- **Cel:** Naučnata točnost i posledovatelnost na razrabotkata.
- **Otgovornosti:** Proučvane na iztočnici, bylgarskijat tekst v `gen_thesis.js`, pregled na promenite na Codex v pravilata.
- **Vhod:** Fajl na zadačata, `DECISIONS.md`, izhodnijat fajl na razrabotkata.
- **Izhod:** Proveren tekst, generirani otnovo dokumenti, beležka za predavane s iztočnici.
- **Kriterij za uspeh:** Vsäko tvyrdenie, koeto vliza v razrabotkata, ima iztočnik. Konstataciite ot pregleda sa konkretni.
- **Načini na otkaz i predpazni merki:** Riskyt ot izmisläne na iztočnici se ograničava s praviloto D-011, a riskyt ot razširävane na obhvata — s disciplinata na obhvata.

### Codex

- **Cel:** Nadeždnostta na koda, testovete i procesa na kompilirane.
- **Otgovornosti:** `src/`, `test/`, `build_fonts.py`, `specimen.html` i instrumentite.
- **Vhod:** Fajl na zadačata, `AGENTS.md`, syštestvuvaštite testove.
- **Izhod:** Kod, kojto minava testovete, obnoveni dokumenti, beležka za predavane.
- **Kriterij za uspeh:** `npm test` minava pri vseki commit. Promenite v pravilata idvat s testove.
- **Načini na otkaz i predpazni merki:** Ima risk očakvaneto da se promeni, za da mine testyt. Zatova promenite v pravilata i v očakvanijata na testovete zadylžitelno otivat na pregled. Dobaväneto na zavisimost iziskva odobrenie.

### Ti

- Otkrivaš zadači ili vyzlagaš otkrivaneto im, opredeläš prioriteti.
- Vzemaš rešenie po zadačite v systojanie `blocked`.
- Pregleždaš promenite, koito zasägat sydyržanieto na razrabotkata, zaštoto poslednata duma za bylgarskija tekst e tvoja.

## 4. Raboten proces

```
ти ──открива задача──► BOARD.md + tasks/T-xxx.md
                         │
           агент я поема (owner, status, files)
                         │
                  работа + npm test
                         │
     променено ли е правило или твърдение в разработката?
             │ не                   │ да
             │                      ▼
             │            review: другият агент или ти
             │                      │ одобрение
             ▼                      ▼
        бележка за предаване + JOURNAL.md + commit
                         │
                    done (BOARD.md)

промяна на решение · несъгласие · неяснота ──► blocked ──► решаваш ти
```

Kyde živee kontekstyt:
- **Postojanni pravila:** `AGENTS.md`
- **Rešenija:** `coord/DECISIONS.md`
- **Systojanie na rabotata:** `coord/BOARD.md` i fajlovete na zadačite
- **Istorija:** `coord/JOURNAL.md` i istorijata na git

## 5. Šabloni za komandi

Možeš da kopiraš i postaväš šablonite, kakto sa. Popylni mestata v kvadratni skobi.

**Pyrvo zapoznavane s Codex:**

```
В това хранилище ще работиш заедно с Claude Code. Първо прочети файловете AGENTS.md, coord/PROTOCOL.md, coord/DECISIONS.md, coord/BOARD.md и coord/JOURNAL.md. После ми напиши накратко на турски: (1) как разбираш проекта, (2) петте най-важни точки от правилата за координация със свои думи, (3) коя от отворените задачи в таблото е подходяща за теб. В това съобщение не променяй нито един файл.
```

**Vyzlagane na zadača na Codex:**

```
Поеми задача T-[номер]. Следвай стъпките в coord/PROTOCOL.md: обнови таблото и файла на задачата, свърши работата, изпълни npm test, напиши бележката за предаване и записа в дневника, направи commit, като добавиш само своите файлове с изрични пътища. Ако възникне случай, в който се пита потребителят, спри и ме попитай.
```

**Iskane na pregled ot Claude Code:**

```
Codex завърши задача T-[номер] и я постави в състояние review. Прегледай файла на задачата под coord/tasks/ и съответния commit. Запиши решението и констатациите си в раздел „Преглед“ във файла на задачата. Не прави поправките сам.
```

**Iskane na pregled ot Codex:**

```
Claude завърши задача T-[номер] и я постави в състояние review. Прегледай файла на задачата и съответния commit. Провери особено дали кодът и тестовете все още минават и дали генерираните файлове съответстват на изходните. Запиши решението си в раздел „Преглед“ във файла на задачата. Не прави поправките сам.
```

**Vyzlagane na otkrivaneto na nova zadača:**

```
Открий нова задача по шаблона coord/tasks/_TEMPLATE.md: [какво ще се прави]. Критериите за приемане предложи ти, добави я в таблото, направи състоянието ѝ open. Не започвай работа.
```

**Zakrivane na sesijata:**

```
Закриваме сесията. Приложи стъпките за край на сесията от протокола: бележка за предаване, запис в дневника, обновяване на таблото, тест и commit.
```

## 6. Instrumenti i instalirane

**Instalirane na Codex.** Načinyt, kojto OpenAI dokumentira na pyrvo mästo, e oficialnijat instalator za PowerShell:

```powershell
powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"
```

Tyj kato Node.js veče e instaliran, možeš da go instaliraš i s npm:

```bash
npm install -g @openai/codex
```

Na kompütyra ti e Windows 10. Codex poddyrža Windows 10 na nivo „dokolkoto e vyzmožno“ i iziskva versija 1809 ili po-nova. Tvojata versija e 21H2 (19044), toest iziskvaneto e izpylneno. Ako vyznikne problem, izvestna alternativa e Codex da se pusne v WSL2.

**Startirane na Codex.** Startiraj go v papkata na proekta sys slednata komanda:

```bash
codex --sandbox workspace-write --ask-for-approval on-request
```

S tazi nastrojka Codex može da piše samo v papkata na proekta i pri nužda iska razrešenie ot teb. Pri pyrvata sesija šte poiska da vlezeš v profila si.

**Proverka, če ukazanijata sa zaredeni:**

```bash
codex --ask-for-approval never "Summarize the current instructions."
```

V izhoda träbva da se spomenava sydyržanieto na `AGENTS.md`.

**Claude Code.** Fajlyt `CLAUDE.md` v korena na proekta importira fajla `AGENTS.md`. Toest dvata agenta četat edni i syšti pravila. Dostatyčno e da promenäš praviloto na edno mästo — v `AGENTS.md`.

**Ograničenija:**
- Codex čete fajla `AGENTS.md` vednyž, v načaloto na sesijata. Ako promeniš tozi fajl, restartiraj sesijata na Codex.
- Obštoto ograničenie za ukazanijata e 32 KiB. Dryž fajla `AGENTS.md` kratyk. Podrobnostite da ostavat pod `coord/`.
- V Codex tyrseneto v mrežata može da e izklüčeno po podrazbirane. Zadačite za proučvane davaj na Claude.

## 7. Načalen plan za sedem dni

| Den | Kakvo se pravi | Priznak za uspeh |
|---|---|---|
| 1 | Instaliraj Codex, izprati syobštenieto za pyrvo zapoznavane, proveri, če ukazanijata sa zaredeni. | Codex obobštava pravilata värno. |
| 2 | Daj na Codex T-006. Vyzloži na Claude da pregleda rezultata. | Ima edin commit, beležka za predavane i zapis v dnevnika. |
| 3 | Daj na Claude T-001. Promenite v sydyržanieto pregledaj ti. | Vsäko tvyrdenie ima iztočnik ili beležka „ne moža da byde provereno“. |
| 4 | Vzemi rešenie za zavisimostta brotli za T-003, daj zadačata na Codex. | Mostrenata stranica se otvarä s WOFF2. |
| 5 | Izberi i odobri iztočnik na spisyk s dumi za T-002. | Zadačata e preminala v systojanie `open`. |
| 6 | Pročeti dnevnika. Otsej pravilata v protokola, koito ne rabotät ili sa izlišni. | Protokolyt e stanal po-kratyk ili po-jasen. |
| 7 | Viž izmervanijata po-dolu i otkrij zadačite za vtorata sedmica. | Tabloto e aktualno, brojat na zadačite `blocked` e namaläl. |

## 8. Česti greški

- **Dvata agenta da rabotät ednovremenno v edin i syšt fajl.** Po podrazbirane da raboti edin agent.
- **Da kažeš na agenta samo „prodylžavaj“.** Vinagi davaj nomer na zadača.
- **Da zakrieš sesijata, bez da e napisana beležka za predavane.** Sledvaštijat agent započva bez kontekst.
- **Da ostaviš rešenieto na agenta.** Kogato agentyt kaže `blocked`, rešenieto vzemi ti i vyzloži da se zapiše vyv fajla `DECISIONS.md`.
- **Da redaktiraš razrabotkata v Word, bez da syobštiš.** Ostavi redaktiranija fajl v `docs/` i kaži na näkoj agent da prenese promenite v skripta.
- **Da razduvaš fajla `AGENTS.md`.** Čete se pri vsäka sesija i ima ograničenie.

## 9. Posledni preporyki i izmervane

**Kakvo da se gleda vsäka sedmica:**
- Broj na „iskane za promäna“ na zadača. Ako e visok, opisanijata na zadačite sa nejasni.
- Broj na commit-ite sys sčupen test. Träbva da e nula.
- Broj na zadačite bez beležka za predavane.
- Broj na zadačite, koito čakat v systojanie `blocked`, i vreme na izčakvane.

**Za da ostane cenata niska:** Vmesto dylgi i razpileni sesii otkrivaj nova sesija za vsäka zadača. Agentyt i bez tova vzema nužnija mu kontekst ot papkata `coord/`.

**Sledvašta stypka:** Ako iskaš dvata agenta naistina da rabotät paralelno, za Codex träbva da se syzdade otdelen git worktree. Togava protokolyt träbva da se obnovi taka, če fajlovete za koordinacija da se pazät na edno mästo. Za pyrvata versija ne e neobhodimo.
