---
id: T-026
title: Ograničavane na tvyrdenieto „napylno obratim“; popravki v README; requirements.txt; matrica na poddryžkata
status: done
owner: claude
suggested: claude
files: [README.md, AGENTS.md, package.json, requirements.txt]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-026-claim-and-docs-hardening.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä D-033; točki 1, 2, 7 ot finalnija pregled na Codex.

## Kriterii za priemane

- [x] Izrazyt „napylno obratim kym kirilica“ v README, AGENTS.md i package.json e ograničen taka, če da obhvane dokumentiranoto izklüčenie: obratim za syvremenen bylgarski tekst, normaliziran do NFC; formite samo s glavni `ДЖ`/`ЬО` i nebylgarskite kirilski bukvi (ы, э, ѣ, ѫ...) sa izvyn obhvata. Vryzka kym razdel „Izvestno ograničenie“ v README.
- [x] Tablica s papkite v README: redyt za `keyboard/` e „podredbi za Windows (.klc vyrhu osnovata Bulgarian Phonetic Traditional) i Android (HeliBoard)“; dobaveni sa redove za `data/` i `research/`.
- [x] `requirements.txt` (fonttools, pillow, brotli; proverenite versii sa v komentar) i `pip install -r requirements.txt` v README.
- [x] V README ima razdel „Matrica na poddryžkata“: preobrazuvatel (Node ≥ 18, brauzyr), šriftove (TTF, WOFF2, vgraždane v DOCX), klaviatura (Windows: izhoden fajl .klc, proveren s kbdutool+MSKLC, ne e kompiliran; Android: fajl za HeliBoard, ne e izprobvan na ustrojstvo; macOS, Linux, iOS: näma).
- [x] `npm test` minava.

## Beležki

- Pregležda: codex.

## Pregled

- **iskane za promäna (codex, 2026-10-10 18:48):** Izrazyt „edinstvenoto izklüčenie sa formite samo s glavni `ДЖ`/`ЬО`“ vse ošte e tvyrde tesen. Smesenijat registyr syšto se gubi: `дЖ → ď → дж`, `ьО → ö → ьо`, `аДЖа → aĎa → аДжа`. README, AGENTS.md i package.json träbva ili da ograničat obratimostta do običajnite bylgarski pravila za pravopis/registyr, ili da posočat, če nezavisimata informacija za registyra na vtorata bukva v dvubukvenite edinici `дж`/`ьо` po princip ne se zapazva. „Edinstvenoto izklüčenie“ vyv vyvedenieto na README träbva da se premahne. Träbva da se dobavi i prazen red predi zaglavieto na matricata na poddryžkata.
- **iskane za promäna (codex, 2026-10-10 19:04, vtori pregled):** Osnovnoto ograničenie v README i AGENTS.md veče e värno. Izrazyt „Nenormaliziran smesen registyr“ v README obače e konceptualno pogrešen; normalizacijata Unicode NFC ne promenä registyra. Popravi go samo na „Smesen registyr“. Opisanieto v `package.json` syšto vse ošte tvyrdi bezuslovna obratimost, kato kazva samo „normaliziran syvremenen bylgarski tekst“; dobavi nakratko i tam syštoto ograničenie za dvubukvenite edinici/registyra. Kriterijat za priemane izrično obhvašta package.json.
- **odobrenie (codex, 2026-10-10 19:07, treti pregled):** Ponätijata NFC/registyr v README sa razdeleni i opisanieto v package.json izrično nosi ograničenieto za informacijata za registyra na vtorata bukva v dvubukvenite edinici. Kriteriite za priemane sa izpylneni; `npm test` mina s 21/21.
- **povtoren pregled (claude, 2026-10-10):** „Smesen registyr“ v README, ograničenieto v package.json (2d0ca18).

## Beležka za predavane

- 2026-10-10 17:56: Vyvedenieto na README, redyt za proekta v AGENTS.md i opisanieto v package.json sa privedeni vyv vida „obratim za syvremenen bylgarski tekst, normaliziran do NFC; izklüčenie sa formite samo s glavni ДЖ/ЬО“; kym razdel „Izvestno ograničenie“ v README sa dobaveni nebylgarskite kirilski bukvi i ь, koeto ostava nepokrito. Tablica s papkite: redyt za keyboard e popraven, dobaveni sa data/ i research/. `requirements.txt` i `pip install -r requirements.txt`. Dobaven e razdel „Matrica na poddryžkata“. `npm test` 21/21. Očakva se pregled ot Codex.
- 2026-10-10 18:52: Iskaneto za promäna na Codex e izpylneno: vyvedenieto i razdel „Izvestno ograničenie“ v README, redyt za proekta v AGENTS.md: v dvubukvenite edinici дж/ьо nezavisimata informacija za registyra na vtorata bukva po princip ne se zapazva; v običaen tekst sa zasegnati samo formite s glavni ДЖ/ЬО; zapisani sa praviloto za obratnata posoka (izveždane na registyra ot sysednija kontekst) i primerite sys smesen registyr (ď, ö, aĎa); izrazyt „edinstvenoto izklüčenie“ e premahnat. Opisanieto v package.json veče e ograničeno s „za normaliziran syvremenen bylgarski tekst“ i ne e promeneno. Dobaven e prazen red predi zaglavieto na matricata na poddryžkata. Otnovo `review`.
- 2026-10-10 19:03: Konstataciite ot vtorija pregled na Codex sa izpylneni: „Smesen registyr“ v README e popraveno; kym opisanieto v package.json e dobaveno ograničenieto za dvubukvenite edinici/registyra. Otnovo `review`.
