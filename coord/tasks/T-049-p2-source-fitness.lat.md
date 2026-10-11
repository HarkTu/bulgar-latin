---
id: T-049
title: P2 – prigodnost na iztočnika vmesto jerarhija
status: done
owner: claude
suggested: потребител
files: [gen_thesis.js, docs/*.docx, coord/DECISIONS.md]
created: 2026-10-11
updated: 2026-10-11
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-049-p2-source-fitness.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä D-054: princip P2 na razrabotkata se preformulira ot geografska jerarhija na iztočnicite (slavänski → balkanski → Turcija → evropejski → vsički) v kriterij za prigodnost na iztočnika. Azbukata ne se promenä; promenä se obosnovkata na zaemkite, taka če hačekovite i umlautnite bukvi da stypvat na edna i syšta logika.

## Kriterii za priemane

- [x] Nov tekst na P2 v razdel 3: tri kriterija po važnost i blizost pri ravna prigodnost.
- [x] Vsički pozovavanija na „prioritet N“ i „jerarhija“ v razrabotkata sa preraboteni (rezüme, razdeli 4, 5, 6, 7, 8, 9, zaklüčenie).
- [x] Faktičeskoto utočnenie za ä, ö, ü e v razdel 7.
- [x] `npm test` minava; dokumentite sa porodeni otnovo.

## Napraveno

- Razdel 3: P2 „Prigodnost na iztočnika“ – (a) pylen i edinen nabor ot znaci pod edno pravilo (vž. P4), (b) nepodveždašta stojnost, (v) tehničeska poddryžka; kriteriite sa po važnost v tozi red; pri ravna prigodnost – slavänskite, posle balkanskite latinici.
- Razdel 4: kolonata „Iztočnik i prioritet“ e „Iztočnik i osnovanie“; nomerata na prioritetite sa premahnati; umlautnite bukvi sa „ot trojkata ä, ö, ü na türkskite latinici v Evropa“.
- Razdel 5: dovodite za j i y se pozovavat na P2b; alternativite za ъ sa bez nomera na prioriteti.
- Razdel 6: hačekovijat nabor idva ot „edinstvenata živa latinica, v kojato edin znak beleži cälata postalveolarna redica po edno pravilo“; othvyrläneto na ç se obosnovava sys sistemnostta i prigodnostta (P2), ne s rang.
- Razdel 7: obrazecyt za ä, ö, ü e pylnata trojka kato edin klas s edna funkcija (gagauzka, tatarska); nemskijat i estonskijat pravopis imat syštata trojka (za estonskija: Asu, Teras 2009); turskata i slovaškata azbuka ne pokrivat nuždata. Premahnati sa „prioriteti 2 i 4“.
- Razdeli 8 i 9: rumynskijat obrazec – „balkanska latinica, v kojato ⟦șt⟧ ima syštata stojnost (P2b)“; ď – bez „prioritet 1“, s „P2a“.
- Zaklüčenie: „Vsički zaemki sledvat edin kriterij – prigodnostta na iztočnika“.

## Proverka

- `npm test` 39/39; v `gen_thesis.js` ne ostava „prioritet“ ili „jerarhija“; dvata docx fajla sa porodeni otnovo.

## Beležki

Dumite na potrebitelä sa zapisani v D-054 (prevod ot turski). Tvyrdenieto „tatarskata e edinstvenata azbuka s vsičkite tri bukvi“ ne e värno (gagauzkata, turkmenskata, nemskata i estonskata syšto gi imat) i ne e vneseno v razrabotkata; potrebitelät prie utočnenieto.
