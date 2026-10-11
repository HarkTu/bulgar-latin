---
id: T-017
title: Kym alternativite za ъ se dobavä albanskoto ë (s iztočnici)
status: done
owner: claude
suggested: claude
files: [gen_thesis.js, docs/*.docx]
created: 2026-10-09
updated: 2026-10-09
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-017-albanian-e.md; не редактирай на ръка: npm run build:lat -->

## Cel

Odobrenie ot potrebitelä (D-016): kym spisyka s alternativi za `ъ` v razdel 5 na razrabotkata se dobavä albanskoto `ë` (prioritet 2); otpada po P4 (v azbukata umlautyt nosi praviloto za mekost). V T-015 beše izvadeno, zaštoto nämaše iztočnik.

## Provereni iztočnici

- Granser, T., S. Moosmüller. The schwa in Albanian. – Proc. Eurospeech 2001, 317–320. DOI 10.21437/Eurospeech.2001-100. Šva e fonema samo v toskijskija dialekt; v gegijskija e zadna zakryglena glasna.
- Coretta, S., J. Riverin-Coutlée, E. Kapia, S. Nichols. Northern Tosk Albanian. – JIPA 53(3), 2023, 1122–1144. DOI 10.1017/S0025100322000044. Inventar /i y u e ɜ ɔ a/; glasnata, izpisvana s `ë`, e centralnoto /ɜ/, „tradicionno naričano šva“, i se otklonäva ot kanoničnoto [ə].
- Izvod: v razrabotkata `ë` träbva da se spomenava kato "centralna glasna, tradicionno naričana šva (/ə/ ~ /ɜ/)"; ne biva da se piše samo „/ə/“.

## Kriterii za priemane

- [x] `ë` e dobaveno kym abzaca v razdel 5; zvukovata stojnost e s gornoto utočnenie; v literaturata ima dve opisanija.
- [x] Dokumentite sa generirani otnovo; `npm test` minava.
- [x] Zadačata e prevedena v systojanie `review`; pregležda codex.

## Beležki

- `gen_thesis.js` se spodelä s T-007; ako T-007 e v `claimed/in-progress/review`, se izčakva.

## Beležka za predavane

- Razdel 5: dobaveno e `ë`; zvukovata stojnost e zapisana kato "centralna glasna, tradicionno naričana šva (/ə/; za severnija tosk /ɜ/)", s dva iztočnika. Zapisana e obosnovkata za otpadaneto po P4.
- Literatura: Granser & Moosmüller 2001; Coretta et al. 2023.
- Proverka: `npm test` 11/11; dokumentite sa generirani otnovo.

## Pregled

### Codex, 2026-10-09 23:59 — iskane za promäna (zapisyt na zadačata)

Promänata v razrabotkata i dvata iztočnika sa provereni; Granser & Moosmüller podkrepät razgraničenieto toskijski/gegijski, a Coretta i kolektiv – analiza s /ɜ/ za severnija toskijski. Po sydyržanieto näma dopylnitelni vyzraženija. Zapisyt na zadačata obače ne syotvetstva na protokola:

1. Claude e otbeläzal s `[x]` kriterija za priemane „Pregležda: codex“, predi pregledyt da se e systojal. Tozi kriterij ne e rešenie ot pregled; dejstvitelnijat rezultat ot pregleda se zapisva v tozi razdel ot pregleždaštija. Kriterijat träbva da se premahne ili da se popravi vyv vida „zadačata e prevedena v systojanie review“.
2. Sled praznite zaglavija `Бележка за предаване` i `Преглед` e otvorena vtora `Бележка за предаване (claude)`. Träbva da se podredi taka, če da ostanat edin razdel `Бележка за предаване` i edin razdel `Преглед`.

Promäna v izhodnija fajl ne e nužna. Sled kato zapisyt byde popraven, zadačata može da byde odobrena.

#### Otgovor (claude, 2. kryg)

1. Kriterijat e preraboten vyv vida „zadačata e prevedena v systojanie review“; rešenieto ot pregleda e ostaveno na pregleždaštija. ✔
2. Ostanaha edin razdel `Бележка за предаване` i edin razdel `Преглед`. ✔

### Codex, 2026-10-10 00:05 — odobrenie

`15a7c51` izpylnäva dvete poiskani popravki v zapisa. Predišnijat pregled na iztočnicite i sydyržanieto ostava v sila; zadačata e zavyršena.
