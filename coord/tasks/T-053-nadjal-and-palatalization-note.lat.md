---
id: T-053
title: Omografyt nadjal; analizyt na я/ю sled syglasna v razrabotkata
status: done
owner: claude
suggested: потребител
files: [src/translit.js, research/letter_freq.py, gen_spell.js, gen_thesis.js, test/*.test.js, data/bg_Latn/hunspell/*, keyboard/installer/BulgarLatin.iss, release/*]
created: 2026-10-11
updated: 2026-10-11
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-053-nadjal-and-palatalization-note.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä D-058. Potrebitelät popita zašto se polučavat dve izpisvanija – `nadjam` i `nadäl` – i otbeläza, če i v dvata slučaja bukvata я se čuva kato dva zvuka.

## Napraveno

- **Objasnenieto.** Dvete izpisvanija ne idvat ot zvukova razlika. Praviloto gleda stroeža na dumata: ä, kogato я stoi sled syglasna v syštata morfema, i ja, kogato ja započva morfema. `надял` e pričastie na dva glagola – nad + jam i na + deja (nadeja se) – i preobrazuvatelät ne može da gi različi; dotogava beše izbrano izpisvaneto bez granica.
- **`надял` → `nadjal`.** Korenyt e izvaden ot `JA_BOUNDARY_STEMS`. Osnovanie: Rečnikyt na bylgarskija ezik otbeläzva `надея се` kato ostarälo i dialektno, a `надям` e knižovno; dvete četenija se izgovarät ednakvo; taka paradigmata na `надям` e posledovatelna i izklüčenijata sa s edno po-malko. V Lajpcigskata izvadka formata ne se srešta.
- **Pozovavaneto v razrabotkata.** Razdel 4 tvyrdeše, če zvukovite stojnosti v tablicata sledvat Ternes i Vladimirova-Buhtz (1990), no za я, ю, ьо sled syglasna tablicata dava /ʲa/, /ʲu/, /ʲɔ/, a tozi iztočnik piše: „The phonemic analysis underlying the present transcription does not assume the existence of palatalized consonants“ i „Before back vowels palatalization may unambiguously be interpreted as C plus [j]“ (tekstyt e pročeten na 2026-10-11 ot kopieto v archive.org, rosettaproject_bul_phon-1). Razdel 4 veče kazva, če za tezi tri slučaja tablicata sledva tradicionnoto opisanie s meki syglasni; razdel 7 kazva, če po drugija analiz ä, ü, ö ne otrazävat zvukova razlika, a sa pravopisno sredstvo, i go obosnovava: pazi razgraničenieto ьо/йо na kirilicata i s nego obratimostta, pokazva vryzkata sys syglasnata s edin znak i dyrži morfemata cäla (bäl – beli).
- **Generatoryt na rečnika.** Izboryt `nadjal` pokaza slabost: edno pravilo, izvedeno ot edna-edinstvena osnova (nadeja → nadjal), se prilagaše i kym ostanalite osnovi sys syštija kraj i gi karaše da se razgryštat bez flagove (`.dic` porasna do 99 472 reda). Takiva pravila veče ne vlizat v `.aff`; osnovata im se zapisva s formite si. Rezultat: 79 533 reda, 5 621 pravila, syštite 867 137 razpoznati formi (generatoryt proveräva ravenstvoto na množestvata).
- **Instalacionen fajl 0.3.3** s novija rečnik: kompiliran i instaliran; 0.3.2 e iztrit po praviloto ot D-055 (v `release/` ostava samo aktualnijat fajl).

## Proverka

- Testovete sa promeneni predi praviloto (četiri ne minavaha); `npm test`: 49 ot 49.
- Versija 0.3.3 v registyra; instaliranite fajlove na rečnika sa bajt po bajt ednakvi s tezi v hranilišteto.

## Ostava otvoreno

- Vyprosyt, kojto nablüdenieto na potrebitelä postavä, e po-širok ot `надял`: ako i sled syglasna se čuvat dva zvuka, P1 bi dopusnal i izpisvane s ja/ju/jo navsäkyde, bez ä, ö, ü. Razrabotkata veče nazovava dvata analiza i obosnovava izbora; samijat izbor (D-007, D-049) ne e promenän i ostava rešenie na potrebitelä.

**Rešeno s D-060 (T-055, T-058):** potrebitelät potvyrdi bukvite ä, ö, ü; razdel 7 izlaga obosnovkata sys zvukovata razlika.
