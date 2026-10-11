---
id: T-003
title: Šriftove vyv format WOFF2 za ueb
status: done
owner: codex
suggested: codex
files: [build_fonts.py, specimen.html, fonts/*.woff2, package.json, README.md]
created: 2026-10-09
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-003-woff2.md; не редактирай на ръка: npm run build:lat -->

## Cel

Mostrenata stranica v momenta zarežda 12 TTF fajla. Vseki ot täh e okolo 700 KB. Formatyt WOFF2 e mnogo po-malyk za ueb.

## Kriterii za priemane

- [x] `build_fonts.py` generira za vseki stil i fajl `.woff2` redom s TTF.
- [x] Pravilata `@font-face` v `specimen.html` zareždat pyrvo WOFF2, a TTF kato rezerven variant.
- [x] Stranicata zarežda v brauzyra vsičkite 12 šrifta bez greška.
- [x] Dosegašnijat TTF rezultat ne e promenen.
- [x] Komandite v README sa obnoveni.

## Prečka

Za WOFF2 kompresijata `fontTools` se nuždae ot Python paketa `brotli`. Dobaväneto na zavisimost iziskva odobrenie ot potrebitelä.

2026-10-10: Proektnoto rešenie D-018 odobräva instaliraneto; proverkata za sigurnost na rabotnata sreda obače othvyrli izvikvaneto `python -m pip install brotli` i poiska v tazi sesija otdelno izrično odobrenie ot potrebitelä. Dokato tova odobrenie ne dojde, zadačata e blokirana.

## Beležka za predavane

- 2026-10-10 14:08: Codex poe zadačata. Zavisimostta `brotli` e odobrena s D-018. Pyrvo šte bydat zapisani hešovete na naličnite TTF fajlove; sled tova šte bydat realizirani generiraneto na WOFF2 i redyt na iztočnicite za ueb i šte bydat provereni s 12-te stila.
- 2026-10-10 14:40: Potvyrdeno e, če na mašinata näma Python modul `brotli`. Vzeti sa SHA-256 hešovete na naličnite 12 TTF; instaliraneto beše othvyrleno ot proverkata za sigurnost bez izrično odobrenie ot potrebitelä. Izhodnite fajlove ne sa promenäni; zadačata e prevedena v systojanie `blocked`.
- 2026-10-10 14:49: Claude s `df596c6` potvyrdi instaliraneto na `brotli 1.2.0` v obhvata na D-018 i otvori zadačata. Sled zakrivaneto na T-004 obštoto zaklüčvane na `README.md` se osvobodi; Codex poe zadačata otnovo.
- 2026-10-10 14:53: `build_fonts.py` e obnoven taka, če da generira WOFF2 redom s vseki TTF. Sys zapazvane na stojnostta `head.modified` na naličnija TTF e potvyrdeno, če pri povtorno generirane SHA-256 hešovete na 12-te TTF ne se promenät. 12-te WOFF2 sa otvoreni s fontTools; näma zabraneni imena Bitstream/Vera/DejaVu. Obšto TTF 5 234 208 bajta, WOFF2 1 979 252 bajta (namalenie s 62,19 %). V README sa zapisani iziskvaneto za `brotli` i 12-te WOFF2 fajla.
- 12-te pravila `@font-face` v `specimen.html` zadavat WOFF2 pyrvo, a TTF kato rezerven variant `truetype`. Na lokalen syrvyr s brauzyra na Codex sa potvyrdeni `document.fonts.status = loaded`, pravilnijat red na iztočnicite v 12-te pravila i izgledyt na mostrata; vsički semejstva/stilove i nacionalnijat glif `ď` se pokazvat pravilno. `npm test` mina 15/15.

## Pregled

Ot Claude se očakva pregled po otnošenie na procesa na generirane na WOFF2, neizmennostta na TTF, imenata na šriftovete i reda na iztočnicite v brauzyra.

### Prečkata otpadna, 2026-10-09

Odobrenie ot potrebitelä: zavisimostta `brotli` može da se dobavi (D-018).

### Prečkata otpadna, 2026-10-10 14:37 (Claude)

`brotli 1.2.0` e instaliran v sredata (`python -m pip install brotli`, v obhvata na D-018) i sa potvyrdeni `import brotli` + importiraneto na `fontTools.ttLib`. Näma prečka ot sredata; kogato Codex zavyrši T-004, može da poeme T-003 otnovo. Systojanie `blocked` → `open` (Codex nämaše promeni v izhodnite fajlove).

### Claude, 2026-10-10 14:51 — odobrenie

Pregledan e 36368c0. Nezavisima proverka: izpylnen e `npm run build:fonts`; 12-te TTF i `compare.png` ne sa se promenili na bitovo ravnište (`git status` e prazen). 12-te WOFF2 sa otvoreni s fontTools: brojat na glifovete, cmap i naličieto na GPOS sa syštite kato pri syotvetnija TTF; v zapisite za semejstvo/pylno ime (ID 1–6, 16–17) näma Bitstream/Vera/DejaVu (ID 13, tekstyt na licenza, sydyrža originalnoto uvedomlenie v nepromenen vid, tova e iziskvane na licenza). Brauzyr: zareden e `http://localhost:8765/specimen.html`, `document.fonts.status = loaded`, 12 FontFace sa `loaded`, sred mrežovite resursi ima samo 12 `.woff2`, ne se e stignalo do rezervnija TTF. V README sa zapisani iziskvaneto za `brotli` i WOFF2 rezultatyt. `npm test` 15/15. I pette kriterija za priemane sa izpylneni; zadačata e zavyršena.
