---
id: T-036
title: Razrabotkata: latinizaciite na türkskite ezici (§2), izloženie za iztočnika na ä/ö/ü i ş (§7, §8)
status: done
owner: claude
suggested: claude
files: [gen_thesis.js, docs/*.docx, specimen.html]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-036-turkic-latin-alphabets.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä D-041. Provereni fakti (dostyp 2026-10-10): zakon za tatarskata latinica ot 15.09.1999 № 2352 (34 bukvi + apostrof; s Ə Ɵ Ꞑ); FZ ot 11.12.2002 <span lang="ru">№ 165-ФЗ</span>; KS na RF ot 16.11.2004 <span lang="ru">№ 16-П</span>; ot 22.01.2005 ne e oficialna; zakonyt na Tatarstan ot 12.01.2013 <span lang="ru">№ 1-ЗРТ</span> (priet na 24.12.2012) priznava 34-bukvenata latinska azbuka (s Ä Ñ Ö) za obryštenija na graždani; baškirskata latinica: utvyrdena na 6.07.1930, kirilica ot 1940, Ç e premahnata prez 1933, bukvi Ə Ɵ Ƣ Đ Ꞑ Ƶ; gagauzkata latinica: Parlamentyt na Moldova 1421/13.05.1993 i 816/24.04.1996, 31 bukvi (Ä Ö Ü Ê Ţ). Iztočnici: bibliografskite danni na zakonite + stranicite v Uikipedija na ru/en (pregledan 10.10.2026); PDF fajlyt na zakona ot 1999 g. (gossov.tatarstan.ru) ne beše dostypen.

Popravka: v razgovora bäh kazal za baškirskija „izpolzva ö, ü“; proverkata go oproverga (baškirskijat janalif izpolzva Ɵ i Y). V razrabotkata e samo proverenoto položenie.

## Kriterii za priemane

- [x] Nov abzac v §2; 8 novi zapisa v literaturata (<span lang="ru">Башкирская письменность</span> 2026, Zakon RT 1999, Zakon RT 2013, KS RF 2004, <span lang="ru">Татарская письменность</span> 2026, FZ 2002, Gagauz alphabet 2026, Parlamentul Republicii Moldova 1993). Nomerata na zakonite ostavat na kirilica v latinskata versija črez ⟦⟧.
- [x] §7: primer za ä/ö/ü sa gagauzkata i tatarskata latinica; turskata azbuka ima samo ö/ü i e s po-nisyk prioritet; razlikata v zvukovata stojnost e izrična.
- [x] §8: kym uvodnoto izrečenie — rumynskijat primer + turskoto kodirane sys sedila (šriftova poddryžka).
- [x] Kolonata za iztočnik v tablicata na specimen.html e syglasuvana; docx fajlovete sa generirani otnovo; `npm test` 21/21.
- 2026-10-10 21:43: Po iskane na potrebitelä kym §6 e dobaven abzac za alternativata ç: azbukite, v koito ç se izpolzva za /t͡ʃ/ (albanski, turski, azerbajďanski, tatarski, gagauzki; naličnite iztočnici), i obosnovkata za izbora na č (celost na semejstvoto na hačeka, slavänski prioritet); protivopostaväne s ş. Docx fajlovete sa generirani otnovo.
- 2026-10-10 21:46: Otčetyt za pokritieto na šriftovete e obnoven s aktualnite šriftove (246 načertanija / 432 načertanija / 395 fajla): ş 245, ș 191, ţ 245, ț 183. Čislata v §8 sa aktualizirani, dobaveno e sravnenieto ţ/ț, obosnovka (2) e obvyrzana s primera na vsički türkski latinici. Docx fajlovete sa generirani otnovo.
- 2026-10-10 21:48: Kym §9 — šriftova poddryžka za ď: v 421 načertanija s osnovna latinica ď 248 (58,9 %), ť 246 (ima ď, näma ť: 2), č 256, ş 253, đ 263, ǆ 60 (14,3 %). Kriterijat za izvadkata e različen ot tozi v §8 (kriterijat e osnovnata latinica, zaštoto ď opredelä izvadkata), posočeno e v teksta.
- 2026-10-10 21:50: V othvyrlenite alternativi v §8 e razšireno ţ/ț: v azbukite, v koito se izpolzva, označava /ts/ (rumynski, moldovski, gagauzki), za rumynskija čitatel naväva asociacija s ц, otkysvane ot semejstvoto na š, ravna šriftova poddryžka (245/245).
- 2026-10-10 21:54: Po iskane na potrebitelä izrazite „turska bukva“ za ş sa premahnati: tablicata v §4, §8 (uvod, Iztočnik i kodirane), zaklüčenieto v §14; README i specimen. Izloženie za iztočnika: rumynskijat primer ⟦ș⟧, formata sys sedila — tatarskata (Zakon RT 2013) i gagauzkata (Moldova 1993) latinica; i v rumynskija pečat formata sys sedila e izpolzvana do pojavata na kodovite pozicii sys zapetaja (Unicode 2013).
- 2026-10-10 21:55: Korekcija ot potrebitelä: iztočnikyt na bukvata ş sa samo tatarskata i gagauzkata latinica (sys sedila); rumynskoto ⟦ș⟧ e otdelna bukva, samo zvukov precedent. §4, §8, §14, README, specimen.
- 2026-10-10 22:00: Popraveni sa propusnatite redove v tablicata v §4 (я, ю, ьо): tatarskata i gagauzkata latinica (2, 4); za я ostana beležkata za slovaškija etimologičen paralel.
