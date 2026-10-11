---
id: T-037
title: щ otpada: preobrazuvatel щ ↔ št, registyr, izklüčenija, testove
status: done
owner: claude
suggested: claude
files: [src/translit.js, test/*.js, README.md]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-037-sht-converter.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä D-042. Preobrazuvatel: щ → št (Щ → Št ili ŠT spored konteksta); v obratnata posoka št → щ, Št/ŠT → Щ. Izklüčenie: slučaite, v koito ш+т naistina sa dve bukvi (syštestvitelno ot ženski rod, zavyršvašto na ш, + ta: pustošta; spisykyt ST_STEMS), i čuždite imena (izvestno ograničenie). Konstantata na azbukata e s 30 bukvi. Izmervane (2026-10-10): v rečnika dumite, sydyržašti шт, sa 0; v korpusa ot Lajpcig щ — 288 918, шт — 74 (počti vsički sa čuždi imena; edinstvenoto bylgarsko pravilo e pustoš+ta).

## Kriterii za priemane

- [x] Pyrvo se aktualizirat testovete: щ→št, Щ→Št/ŠT, št→щ, izklüčenieto pustošta; syštestvuvaštite testove za dvuposočno preobrazuvane (razrabotkata, rečnikyt 78 238 × 3 registyra) minavat.
- [x] `ALPHABET` e s 30 bukvi; ş vse taka se priema na vhoda (ş → щ, za stari tekstove), no ne se generira.
- [x] README: red za azbukata, izvestno ograničenie (шт v čuždi imena).

## Beležka za predavane

- 2026-10-10 22:23: Pyrvo bäha aktualizirani testovete (щ→št, Щ→Št/ŠT, št→щ, izklüčenieto pustošta, ograničenieto Kšištof, opts.stStems, starijat vhod ş/ș), posle kodyt: CYR2LAT щ→"št", kontekst na registyra; toCyrillic raboti duma po duma, ST_STEMS. 22/22 testa; rečnikyt 78 238 × 3 registyra — nula greški. README — azbuka i opisanie; izrazite s 31 v AGENTS/package sa v T-040.
