---
id: T-042
title: я i ю spored pozicijata: ja/ju i ä/ü (preobrazuvatel, testove, korpus, razrabotka, dokumenti)
status: done
owner: claude
suggested: claude
files: [src/translit.js, test/*.js, research/letter_freq.*, gen_thesis.js, docs/*.docx, README.md, specimen.html]
created: 2026-10-11
updated: 2026-10-11
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-042-ja-ju-position-rule.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä D-049. Obosnovkata na rešenieto щ = št („dva zvuka, dve bukvi“) se prilaga posledovatelno i za я i ю.

## Izmervane (2026-10-11)

| Poredica | Rečnik (78 238) | Korpus (50,3 mln. bukvi) |
|---|---|---|
| шт | 0 | 74 |
| тс | 629 | 17 791 |
| иа | 448 | 39 724 |
| йа | 0 | 53 |
| йу | 0 | 59 |

V korpusa я: v načaloto na dumata 24 832, sled glasna 493 211, sled syglasna 369 332. ю: 17 036 / 5 462 / 51 638.

## Pravilo

- Kirilica → latinica: я/ю, ako predhodnata bukva e syglasna (б в г д ж з к л м н п р с т ф х ц ч ш щ), se pišat `ä`/`ü`; v ostanalite slučai `ja`/`ju`. Glavna bukva: `Ja`, v kontekst samo s glavni bukvi `JA`.
- Latinica → kirilica: `j` + `a`/`u` → я/ю; `ä`/`ü` → я/ю (vyv vsäka pozicija). S `opts.jaStems` mogat da se zapazät osnovite s dejstvitelno й+a.
- Izvestni ograničenija: йа/йу v čuždi imena (Kajafa, Skajuokyr); samostojatelni glavni Я/Ю (`JA` → Я → `Ja`); я sled syglasna na granicata meždu predstavka i koren (objava) po pravilo se piše `ä`, makar če zvukovo e /ja/.

## Beležka za predavane

- 2026-10-11 10:29: Zavyršeno.
- **Preobrazuvatel i testove** (df01f66): pyrvo testovete; 24/24. Rečnikyt 78 238 × 3 registyra — nula greški, näma kolizii.
- **Korpus:** `research/letter_freq.py` — broene na я/ю po pozicija i na йа/йу; delyt na bukvite izvyn osnovnata latinica 4,77 → 3,66 %, broj latinski bukvi 51 102 510 (+1,07 %).
- **Razrabotkata:** rezümeto, tablicata po ISO 9, tablicata v §4 (redovete za я, ю), §5 (izrečenieto za P4), §7 (praviloto e opredeleno nanovo: umlaut = samo mekost; nov abzac «Dvete stojnosti na ⟦я⟧ i ⟦ю⟧»; abzacyt za češkoto ě e priveden v syotvetstvie), §10, §12 (nov abzac «Syčetanijata ja i ju»; kontraprimeryt ц/тс), primernoto izrečenie, zaklüčenieto. Zamestiteli: JA2%, JU2%, JALEN%, DIAOLD%, LJA, LJU; KBD4% veče broi samo ю sled syglasna.
- **Ime na dokumenta:** latinskijat fajl na razrabotkata po praviloto stana `Latinska azbuka za bylgarskija ezik (nova latinica).docx` (git mv; staroto ime e `…bylgarskiä…`).
- **Dokumenti:** README, specimen.html, render_compare.py i compare.png.
- **Nevklüčeno v razrabotkata** (iztočnikyt ne e proveren): tvyrdenijata «okončanieto -ija syvpada s izpisvaneto v drugite slavänski latinski azbuki» i «v objava я se čete /ja/»; razrabotkata kazva samo, če praviloto se osnovava na pravopisa.
- **Otvoreno:** я sled syglasna na granicata meždu predstavka i koren (objava, izjava) po pravilo se piše ä; ne e dobaveno granično pravilo, kakvoto ima za дж. Potrebitelät e uvedomen.
- 2026-10-11 10:52: Dobavena e **granicata meždu predstavka i koren po D-050**. Pyrvo testovete (17 primera za granica, 7 kontraprimera, osnova izklüčenie; momentna snimka na rečnika sys 113 dumi), posle `JA_BOUNDARY_RE` i razdeläne v `toLatin`. 26/26 testa. Korpus: na granicata sa 13 563 sreštanija na я i 6 na ю; delyt na bukvite izvyn osnovnata latinica 3,66 → 3,64 %, udylžavaneto na teksta 1,07 → 1,10 %. Razrabotkata: poslednoto izrečenie na §7 i nov abzac v §12; zamestiteli JBDICT (ot rečnika po vreme na generiraneto), JBCORP. README e aktualiziran.
- Tyrsene na iztočnik: ne beše nameren iztočnik, kojto izrično da kazva, če sled predstavka я se čete /j/ + glasna (tyrsene na 2026-10-11; naj-blizkijat: Najdenov 2024, «Bylgarski ezik» — /j/ i mekostta ne se sreštat v edna i syšta pozicija v ramkite na edna morfema). Zatova razrabotkata ne pravi zvukovo tvyrdenie.
- 2026-10-11 11:07: Iskane na potrebitelä (dumi (prevod ot turski): „dobavi tozi primeren tekst v razrabotkata“): kym §12 e dobaveno «Svyrzan tekst» (primer ot pet izrečenija, na kirilica i na latinica). Latinskijat tekst i primerite za pravilata ne sa napisani na ryka v `gen_thesis.js`, a minavat prez preobrazuvatelä po vreme na generiraneto; dvuposočnoto preobrazuvane se proveräva pri generiraneto.
- 2026-10-11 11:08: Iskane na potrebitelä (dumi (prevod ot turski): „dobavi tozi primeren tekst i na mostrenata stranica“): v specimen.html e dobaven razdel «Primeren tekst»; latinskata forma se generira ot kirilskija tekst pri otvaräne na stranicata.
