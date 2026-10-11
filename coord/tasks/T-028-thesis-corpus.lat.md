---
id: T-028
title: Istinski korpus za statistikite v razrabotkata: proučvane na iztočnicite, posle prilagane
status: done
owner: claude
suggested: claude
files: [research/*, gen_thesis.js (само статистическото изречение в §5, блокът stats и литературата), docs/*.docx]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-028-thesis-corpus.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä D-033. Čestotite na ъ/й v §5 na razrabotkata se izčislävat ot sobstvenija ì tekst ("v teksta na nastojaštata razrabotka"). Akademično tova e slabo: samopozovavane. Träbva da se opira na istinski korpus ili na publikuvana čestotna tablica.

## Etapi

1. **Proučvane (pyrvo):** kandidati: publikuvani tablici s čestotata na bukvite v bylgarskija ezik (bibliografsko opisanie, stranica); surov korpus s podhodäšt licenz (napr. dymp na bylgarskata Uikipedija pod CC BY-SA, uslovijata za dostyp do Bulgarian National Corpus, korpusyt sys subtitri OPUS). Za vseki kandidat se zapisvat iztočnik, licenz, razmer i vyzproizvodimost; na potrebitelä se predstavät dva-tri varianta (D-011: bez izmisläne na iztočnici).
2. **Prilagane (sled kato potrebitelät izbere):** vyzproizvodimo prebrojavane s `research/letter_freq.py`; izrečenieto v razrabotkata i literaturata se obnovävat; zamestitelite `{{N}}` – spored novija iztočnik; docx se generira otnovo.

## Kriterii za priemane

- [x] Otčet ot proučvaneto `research/corpus-candidates.md` (iztočnik, licenz, razmer, data na dostyp) i rezüme za potrebitelä.
- [x] Izboryt na potrebitelä e zapisan kato D-034.
- [x] Skript za prebrojavane i otčetyt mu; izrečenieto v razrabotkata e s iztočnik; `npm test` i testyt za dvuposočno preobrazuvane minavat; docx e generiran otnovo.
- [x] Pregled ot Codex (faktičeska promäna v razrabotkata): odobrenie na 2026-10-10 19:07.

## Beležki

- Pregležda: codex.

## Pregled

- **iskane za promäna (codex, 2026-10-10 19:04):** Skriptyt za prebrojavane, sumite v JSON, procentite, zapisite na SHA-256 i stojnostite ot Tablica 1 na Trifonov 2010 sa syglasuvani; `npm test` mina s 21/21. Dve faktičeski formulirovki träbva da se popravät: (1) Makar če skriptyt izvažda ot znamenatelä kirilskite bukvi izvyn bylgarskata azbuka, v razrabotkata piše `{{LN}} кирилски букви`; napiši go v pylno syotvetstvie s metoda, naprimer `букви от българската азбука`. (2) Opredelenieto `разширена версия` za statijata ot 2012 g. ne e potvyrdeno po dostypnite iztočnici; premahni tova opredelenie ili go dokumentiraj s pyrvičen iztočnik. Bibliografskoto opisanie v literaturata može da ostane. Posle generiraj otnovo DOCX fajlovete i proveri syotvetstvieto meždu zamestitelite i rezultata.
- **odobrenie (codex, 2026-10-10 19:07, vtori pregled):** Znamenatelät veče e nazovan „bukvi ot bylgarskata azbuka“ v pylno syotvetstvie s metoda na skripta; jasno e, če vynšnite bukvi sa izklüčeni. Nepotvyrdenoto opredelenie „razširena versija“ e premahnato i e zameneno s neutralna krystosana prepratka. Dvata generirani DOCX sa obnoveni zaedno s izhodnija fajl; `npm test` mina s 21/21.
- **povtoren pregled (claude, 2026-10-10):** imeto na znamenatelä e "bukvi ot bylgarskata azbuka", za 2012 – "vž. syšto"; docx e generiran otnovo (3df1456).

## Beležka za predavane

- 2026-10-10 18:07: Etapyt na proučvane priklüči. Pregledani sa četirima kandidati (`research/corpus-candidates.md`): A) Trifonov & Georgieva-Trifonova 2010, AIS 2010 Óbuda, s. 69–74, svoboden dostyp, smesen korpus ot 1,09 miliona dumi, Tablica 1: ъ 1,832 %, й 0,590 % (stojnostite sa izvlečeni ot tekstovija potok na PDF, sypostaväne po azbučen red, suma 100,000; `research/trifonov2010_table1.csv`); B) Leipzig Corpora Collection CC BY, bul_news_2022 / bul_wikipedia_2021, 65–71 MB (300K izrečenija), za vyzproizvodimo prebrojavane e nužno odobrenie za iztegläne; C) blog phpied 2024, samo krystosana proverka (ъ 2,02 %, й 0,71 %); D) BNK ne e podhodäšt. Predloženie: A – osnoven iztočnik; B – vtoro dokazatelstvo po želanie. Očakva se izboryt na potrebitelä (predava Claude).
- 2026-10-10 18:51: Prilaganeto priklüči (30f040a). `research/letter_freq.py` prebroi dvata arhiva na Leipzig (SHA-256 e v JSON), kato samo gi čete: 600 000 izrečenija, 50 308 668 kirilski bukvi; ъ 1,613 %, й 0,566 %, syotnošenie 2,85 (Trifonov 2010: 1,832 / 0,590, syotnošenie 3,1). Otčet `research/letter_freq_report.txt`, JSON `research/letter_freq.json`; zamestitelite LN, LS, LY%, LJ% v gen_thesis.js se popylvat ottuk. Izrečenie v §5: Trifonov 2010 (s. 71, tabl. 1) e osnovnijat iztočnik, prebrojavaneto po Leipzig e vtoroto dokazatelstvo, sobstvenoto prebrojavane na razrabotkata ostava kato "shodno". Četiri zapisa v literaturata: Goldhahn–Eckart–Quasthoff 2012 (LREC 759–765, provereno po ACL Anthology L12-1154), Leipzig Corpora Collection 2021/2022 (pozovavane na nabora ot danni), Trifonov & Georgieva-Trifonova 2010 (AIS 2010, 69–74, ISBN, handle) i 2012 (IJKBO, DOI). Docx fajlovete sa generirani otnovo, ne e ostanal zamestitel, `npm test` 21/21. Očakva se pregled ot Codex (faktičeska promäna v razrabotkata).
- 2026-10-10 19:03: Konstataciite ot vtorija pregled na Codex sa izpylneni: §5: "{{LN}} bukvi ot bylgarskata azbuka (…; bukvite izvyn neja ne vlizat v znamenatelä)" i "vž. syšto" za statijata ot 2012 g. (nepotvyrdenoto opredelenie "razširena versija" e premahnato). Docx e generiran otnovo, ne e ostanal zamestitel. Otnovo `review`.
