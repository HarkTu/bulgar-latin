<!-- Генерирано копие на латиница (Bulgar Latin) от AGENTS.md; не редактирай на ръка: npm run build:lat -->

# Bulgar Latin: ukazanija za agentite

Tozi fajl e za vseki agent s izkustven intelekt, kojto raboti v tova hranilište: Codex, Claude Code i drugi. Claude Code importira tozi fajl črez `CLAUDE.md`. Meždu 2026-10-10 i 2026-10-12 v hranilišteto raboteše samo Claude Code (D-039); ot 2026-10-12 Codex e otnovo v proekta (D-059) i pravilata za koordinacija v `coord/PROTOCOL.md` sa v sila.

## V načaloto na vsäka sesija

1. Pročeti fajla `coord/PROTOCOL.md` i go prilagaj; beležkata v načaloto mu kazva koj režim e v sila.
2. Rešenijata vyv fajla `coord/DECISIONS.md` sa okončatelni. Za da promeniš rešenie, popitaj potrebitelä.
3. Pregledaj fajla `coord/BOARD.md` i poslednite zapisi vyv fajla `coord/JOURNAL.md`.

## Proekt

Predloženie za latinska azbuka za bylgarskija ezik s 30 bukvi, bez digrafi za edinična fonema (s edno izklüčenie: rädkoto /d͡z/ ostava `dz`) i obratima kym kirilicata; `щ` ne e otdelna bukva, piše se `št` (D-042). Obratimostta važi za syvremenen bylgarski tekst, normaliziran do NFC; pri dvubukvenite edinici `дж`/`ьо` nezavisimijat registyr na vtorata bukva ne se zapazva (v običaen tekst sa zasegnati samo samostojatelnite `ДЖ`/`ЬО`).

| Pyt | Sydyržanie |
|---|---|
| `src/translit.js` | Dvuposočen preobrazuvatel. Vyv format UMD, raboti v Node i v brauzyr. |
| `src/cli.js` | Instrument za komandnija red |
| `test/` | Testove s vgradenija izpylnitel na testove na Node |
| `gen_thesis.js` | Generira bylgarskata razrabotka na kirilica i na latinica v `docs/` |
| `gen_latin_keep.js` | Vpisva v preobrazuvatelä spisyka na latinskite dumi, koito se pazät pri vryštane (`research/latin_keep.json`) |
| `gen_spell.js`, `gen_wordlist.js` | Generirat pravopisnija rečnik (Hunspell) i spisyka s dumi v `data/bg_Latn/` |
| `gen_latn_docs.js` | Generira kopijata na latinica na dokumentite (`*.lat.md`, `specimen.lat.html`) |
| `build_fonts.py` | Generira ot izhodnite fajlove na DejaVu semejstvoto „Bulgar Latin“ s 12 stila v `fonts/` |
| `render_compare.py` | Sravnäva stilovete v izobraženieto `compare.png` |
| `specimen.html` | Mostrena stranica i preobrazuvatel na živo |
| `research/` | Skriptove, otčeti, izobraženija i beležki v podkrepa na rešenijata |
| `data/` | Rečnikyt `bg_BG` (iztočnik, GPL v2) i latinskite mu proizvodni |
| `keyboard/` | Klaviaturni podredbi za vsički platformi; generator `gen_layouts.py`; skript na instalacionnija fajl |
| `release/` | Edinnijat instalacionen fajl za Windows i kontrolnite mu sumi |
| `coord/` | Koordinacija meždu agentite: zadači, rešenija, dnevnik, INBOX |

## Komandi

- Test: `npm test`
- Generirane na razrabotkata: `npm run build:docs` (nužni sa i Python i `fonttools`: podmnožestvo na šrifta se vgražda v DOCX)
- Generirane na šriftovete: `npm run build:fonts` (nužni sa Python, `fonttools`, `pillow`, `brotli`)
- Kopija na latinica na dokumentite: `npm run build:lat`
- Pravopisen rečnik i spisyk s dumi: `npm run build:spell`, `npm run build:wordlist`
- Mostrena stranica: `python -m http.server 8765`, sled tova `http://localhost:8765/specimen.html`

## Neizmenni pravila

- Govori s potrebitelä na turski i izpisvaj turskite bukvi pravilno.
- Cäloto sydyržanie na hranilišteto (dokumenti, zapisi, komentari, syobštenija, commit syobštenija) se piše na bylgarski na kirilica. Kopijata na latinica se generirat sys skript i nikoga ne se redaktirat na ryka.
- Turski ezik ne se izpolzva nikyde v proekta osven v razgovora s potrebitelä i ne se vodät zapisi na turski (D-052). Tova važi i za beležkite v pametta na agenta, za vremennite fajlove i za citatite: dumite na potrebitelä se zapisvat samo v prevod na bylgarski, s označenieto „prevod ot turski“.
- Generirani fajlove: `docs/*.docx`, `fonts/*.ttf`, `fonts/*.woff2`, `compare.png`, `*.lat.md`, `specimen.lat.html`, `data/bg_Latn/` (bez `SOURCE.md`, kojto se piše na ryka), otčetite, JSON fajlovete i izobraženijata `handwriting-*.png` v `research/`, podredbite v `keyboard/linux/`, `keyboard/macos/` i `keyboard/android/` (osven `heliboard/`, kojto e napisan na ryka). Ne gi redaktiraj na ryka. Promeni izhodnija fajl, generiraj otnovo i napravi commit zaedno s izhodnija fajl.
- Tekstyt na razrabotkata v `gen_thesis.js` e na bylgarski. Tekstyt meždu `⟦...⟧` ostava na kirilica i vyv versijata na latinica. Zamestiteli kato `{{N}}` se izčislävat v momenta na generiraneto; ne piši čisla na ryka na tähno mästo.
- Ako potrebitelät ostavi v `docs/` ryčno redaktiran docx, ne iztrivaj fajla. Izvleči razlikite na nivo abzac, vnesi gi vyv fajla `gen_thesis.js` i syobšti na potrebitelä kakvo si promenil.
- Proverävaj s iztočnik vsäko novo faktičesko tvyrdenie, koeto vliza v razrabotkata: data, bibliografsko opisanie, etimologija, zvukova stojnost. Koeto ne možeš da proveriš, zapiši izrično. Ne izmisläj iztočnici.
- Ako šte promenäš pravilo na preobrazuvatelä, pyrvo napiši ili obnovi testa. Ne pravi commit, predi `npm test` da mine.
- Imenata na proizvodnite šriftove ne mogat da sydyržat „Bitstream“ ili „Vera“. Tova e uslovie na licenza na DejaVu i `build_fonts.py` go proveräva.
- Pri commit dobaväj samo sobstvenite si fajlove s izričen pyt: `git add <път>`. Ne izpolzvaj `git add -A`, `git add .` i `git commit -a`, zaštoto v commit-a može da vleze i nedovyršenata rabota na drugija agent.
- Format na commit syobštenieto: `[codex] T-003: кратко описание` ili `[claude] T-001: кратко описание`.
- Bez odobrenie ot potrebitelä ne pravi slednoto: dobaväne na zavisimost, iztrivane na fajl, promäna na rešenie v `coord/DECISIONS.md`, prenapisvane na istorijata na git, push kym otdalečenoto hranilište, smäna na klon.
