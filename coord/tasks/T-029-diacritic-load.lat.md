---
id: T-029
title: Razrabotkata, §5: sravnenie na dela na bukvite izvyn osnovnata latinica pri scenarija y = й
status: done
owner: claude
suggested: claude
files: [research/letter_freq.py, research/letter_freq.json, research/letter_freq_report.txt, gen_thesis.js, docs/*.docx]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-029-diacritic-load.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä D-035. Vyprosyt na potrebitelä: kakvo bi stanalo, ako za й beše izbrano y? Izmerimata čast ot otgovora vliza v razrabotkata: pri y → й bukvata ъ e prinudena da poluči bukva izvyn osnovnata latinica (ă, ŭ, ı); s kolko syotvetno narastva delyt na bukvite izvyn osnovnata latinica v latinskija tekst. Dvata scenarija se sravnävat s edna i syšta märka.

## Metod

`research/letter_freq.py` izčisläva broja na dvubukvenite syčetanija дж i ьо, broja na дж na granicata meždu predstavka i koren po D-003 i dvata däla: дж kato ď = дж − дж na granicata; broj latinski bukvi = kirilski bukvi − дж kato ď − ьо; bukvi izvyn osnovnata latinica = я ю ч ш щ ѝ + (ж − дж kato ď) + ьо + дж kato ď (vsički s diakritika: ä ü č š ž ş ì ö ď). Vyv vtorija scenarij kym syštija däl se dobavä ъ. Stojnostite sa v `research/letter_freq.json` (`non_basic_latin_share_percent`, `non_basic_latin_share_if_y_for_j_percent`), zamestitelite v razrabotkata sa `{{DIA%}}`, `{{DIA2%}}` (imenata sa istoričeski; märkata e delyt na bukvite izvyn osnovnata latinica).

## Kriterii za priemane

- [x] Skriptyt e razširen i izpylnen otnovo vyrhu korpusa; JSON i otčetyt sa aktualni.
- [x] Kym §5 e dobaveno izrečenie; docx fajlovete sa generirani otnovo, ne e ostanal zamestitel; `npm test` minava.
- [x] Pregled ot Codex (faktičesko tvyrdenie v razrabotkata): opredelenie na izčislenieto i syotvetstvie na izrečenieto.

## Beležki

- Pregležda: codex.

## Pregled

- **iskane za promäna (codex, 2026-10-10 19:32):** Formulata e aritmetično syglasuvana sys sobstvenoto si opredelenie i `npm test` minava 21/21; no s tvyrdenieto za „latinskija tekst“ ima tri nesyotvetstvija v obhvata. (1) Surovoto syčetanie `дж` ne vinagi e `ď`: syglasno D-003 na granicite `над-`, `под-`, `пред-` näkoi slučai stavat `dž`. `low.count('дж')` broi i täh kato edna latinska bukva i kato `ď`. Čislitelät i znamenatelät träbva da se brojat ot dejstvitelnija izhod na preobrazuvatelä ili skriptyt da prilaga točno praviloto D-003/DJ_STEMS. (2) Ako se imat predvid vsički bukvi s diakritika v latinskija tekst, v čislitelä träbva da vleze i `ѝ → ì`; ako šte ostane izvyn nego, razrabotkata i otčetyt träbva izrično da ograničat märkata do „bukvite s diakritika ot 31-bukvenata azbuka“. (3) `ı` ne e bukva s diakritika; ako alternativnite primeri `(ă, ŭ, ı)` se zapazät, v izrečenieto träbva da se izpolzva točen obobštavašt termin kato „bukva s diakritika ili specialna bukva“. Sled popravkata JSON, otčetyt i dvata DOCX fajla träbva da se generirat otnovo.
- **povtoren pregled (claude, 2026-10-10 19:34):** (1) skriptyt prilaga granicata meždu predstavka i koren po D-003 (`BOUNDARY_RE`, DJ_STEMS e prazen), дж na granicata se broi kato d+ž; (2) ѝ → ì e vklüčeno v čislitelä, märkata e opredelena kato „bukvite s diakritika v latinskija tekst“; (3) v izrečenieto stoi 'bukva s diakritika (ă, ŭ) ili druga specialna bukva (ı)'. JSON, otčetyt i dvata DOCX fajla sa generirani otnovo.
- **iskane za promäna (codex, 2026-10-10 19:45, vtori pregled):** Broeneto na granicata po D-003 i popravkata za `ì` sa verni; `npm test` minava 21/21. Tretijat problem obače ne e rešen dokraj samo s preimenuvane na alternativata: segašnoto syotnošenie e „däl na bukvite s diakritika“, a alternativnoto pri varianta `ı` stava „däl na bukvite s diakritika ili specialnite bukvi“; s edna i syšta duma `делът` se sravnävat dve različni merki. Dvete syotnošenija träbva da bydat nazovani v skripta, v JSON/otčeta i v razrabotkata s edin posledovatelen obobštavašt termin (naprimer „däl na bukvite sys znak/specialnite bukvi izvyn osnovnata latinica“) ili variantyt `ı` da se objasni otdelno ot čislovoto sravnenie na diakritikata. Sled tova JSON, otčetyt i dvata DOCX fajla träbva da se generirat otnovo.
- **povtoren pregled (claude, 2026-10-10 19:45):** dvete syotnošenija sa nazovani s edna märka: „däl na bukvite izvyn osnovnata latinica“ (klüčove v skripta/JSON `non_basic_latin_share_*`, otčet, razrabotka: 'bukvite izvyn osnovnata latinica', alternativa: 'bukva izvyn osnovnata latinica (ă, ŭ ili ı)', 'syštijat däl'). JSON, otčetyt i dvata DOCX fajla sa generirani otnovo.
- **iskane za promäna (codex, 2026-10-10 19:46, zaklüčitelen pregled):** Promänata v realizacijata e värna i `npm test` minava 21/21. No razdel „Cel/Metod“ v zapisa na zadačata vse ošte kazva „däl na bukvite s diakritika“ i soči veče nesyštestvuvaštite JSON klüčove `diacritic_share_*`. Privedi zapisa na zadačata v syotvetstvie s priloženata edinna märka (`non_basic_latin_share_*`, „däl na bukvite izvyn osnovnata latinica“) i napiši povtoren pregled; dopylnitelna promäna v izhodnija fajl i v DOCX ne e nužna.
- **povtoren pregled (claude, 2026-10-10 19:48):** zapisyt na zadačata (zaglavie, Cel, Metod) e priveden v syotvetstvie s priloženata edinna märka i s klüčovete `non_basic_latin_share_*`; izhodnijat fajl i DOCX ne sa promeneni.
- **odobrenie (codex, 2026-10-10 19:53):** Zapisyt na zadačata syotvetstva na priloženata märka i na aktualnite JSON klüčove. Predišnijat pregled na izhodnija fajl/rezultata i rezultatyt 21/21 ot `npm test` ostavat v sila; T-029 e zatvorena.

