---
id: T-041
title: Razrabotkata: §14, razdel „Klaviaturna podredba“
status: done
owner: claude
suggested: claude
files: [gen_thesis.js, docs/*.docx, research/kbd_compare.py, research/kbd_compare.json, research/kbd_compare_report.txt, research/kbd_bgph1_dump.txt, keyboard/README.md]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-041-thesis-keyboard-section.md; не редактирай на ръка: npm run build:lat -->

## Cel

Iskane na potrebitelä (2026-10-10, dumi (prevod ot turski): „dobavi v razrabotkata razdel za klaviaturnata podredba“). V razrabotkata klaviaturnata podredba ne beše opisana.

## Napraveno

- `gen_thesis.js`: nov razdel "14. Klaviaturna podredba"; "Zaklüčenie" stana 15 i poluči izrečenie s prepratka kym razdela. Podzaglavija: Osnova, Pravila, Syotvetstvie s fonetičnata podredba, tablica (četiri reda; osnovno nivo i Shift), Prepinatelni znaci i simvoli, Natovarenost, Senzorni klaviaturi, Realizacija i ograničenija.
- `tbl()` priema nezadylžitelna širina na kolonite (novata tablica e s tri koloni: 1326/3850/3850; starite tablici ne sa promeneni).
- `research/kbd_compare.py` + `research/kbd_bgph1_dump.txt`: razpečatkata (dump) na podredbata "Bulgarian (Phonetic Traditional)" v Windows (KLID 00040402, KBDBGPH1.DLL) se sravnäva klaviš po klaviš s `keyboard/bulgar-latin-bgph.klc`; rezultatyt e v `research/kbd_compare.json` (razrabotkata čete `{{KBDSAME}}` ottam) i v `kbd_compare_report.txt`.
- Zamestiteli: `{{KBDSAME}}` = 27; `{{KBD4%}}` = 2,34 (delyt na bukvite š ü ď č v korpusa ot Lajpcig; š = ш + щ), `{{KBD26%}}` = 97,66.

## Provereni fakti i tehnite iztočnici

| Tvyrdenie | Iztočnik |
|---|---|
| BDS 5237-78 e predimno za pišešta mašina; fonetičnata podredba e razprostranena, no ne e standartizirana s BDS; tradicionnata fonetična podredba e variant na QWERTY sys zameneni kirilski bukvi; za bylgarski tekst sa nužni „ “ i – | Zinoviev, A. «Razšireni bylgarski klaviaturni podredbi», arXiv:0905.0484 [cs.HC], 2009 (rezüme, §3.1, §3.2; pročeteno prez ar5iv) |
| Imeto na podredbata v Windows e "Bulgarian (Phonetic Traditional)", KLID 00040402 | Microsoft Learn, "Windows keyboard layouts" (ms.date 28.09.2026) |
| MSKLC 1.4 | Stranicata za iztegläne na Microsoft (publikuvana na 15.07.2024) |
| 27 ot 30-te bukvi sa na klaviša na kirilskoto si syotvetstvie; premesteni sa č i ü; ď e nova; Shift+3/6/7 = № € §; vyv fonetičnata podredba näma `` # & ^ ` ~ [ ] { } \ `` i `\|`; 32-ta ASCII simvola mogat da se vyvedat; näma myrtvi klaviši i näma bukvi na AltGr | `research/kbd_compare.py` (sistemna razpečatka, Windows 10.0.19044) |

**Nevklüčeno** v razrabotkata (ne moža da se proveri ili iztočnicite si protivorečat): statutyt na priemane na BDS 5237:2006 (Zinoviev kazva „priet prez dekemvri 2006 g.“, a syobštenie v poštenski spisyk na Ubuntu kazva, če ne e priet); če Gboard/SwiftKey/iOS ne priemat potrebitelska podredba; če priloženijata za Android sa s otvoren kod.

## Popravka

V obsyždaneto na D-047 Claude beše kazal na potrebitelä, če znacite „ “ i – „gi ima vyv fonetičnata podredba“. Sistemnata razpečatka pokaza, če tova e nevärno: v podredbata "Bulgarian (Phonetic Traditional)" na Windows tezi znaci lipsvat. Rešenieto (D-047) ne se osnovava na tova tvyrdenie i to ne e zapisano v hranilišteto; potrebitelät e uvedomen.

## Ostava otvoreno

- Ako podredbata se promeni, `python -I research/kbd_compare.py` träbva da se izpylni otnovo i razrabotkata da se generira otnovo (dobavena e beležka v `keyboard/README.md`).
- Podredbite za Linux, macOS i Android ne sa izprobvani na ustrojstvo; näma test ot potrebitelä. Razrabotkata go kazva izrično v abzaca "Realizacija i ograničenija".
- 2026-10-11 00:01: Sled D-048 §14 e aktualiziran: abzacyt «Prepinatelni znaci i simvoli» e napisan nanovo (čestite znaci sa direktno ili s Shift; razlika meždu amerikanskoto i evropejskoto razpoloženie na klavišite), pyrvite dva reda na tablicata i izrečenieto za klaviša v ygyla v sravnitelnija abzac sa privedeni v syotvetstvie.
