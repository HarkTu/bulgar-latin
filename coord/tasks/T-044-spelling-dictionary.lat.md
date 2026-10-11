---
id: T-044
title: Pravopisen rečnik za Bulgar Latin (Hunspell)
status: done
owner: claude
suggested: claude
files: [gen_spell.js, package.json, data/bg_BG/bg_BG.aff, data/bg_Latn/hunspell/*, test/spell.test.js, README.md]
created: 2026-10-11
updated: 2026-10-11
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-044-spelling-dictionary.md; не редактирай на ръка: npm run build:lat -->

## Cel

Iskane na potrebitelä (2026-10-11, dumi (prevod ot turski): „generiraj i pravopisnija rečnik“; odobrenie za iztegläne, dumi (prevod ot turski): „da, iztegli go i generiraj rečnika“).

## Napraveno

- `data/bg_BG/bg_BG.aff` e izteglen (LibreOffice/dictionaries, syštijat fiksiran commit kato na rečnika; 58 189 bajta; SHA-256 e v beležkata za iztočnika).
- `gen_spell.js` + `npm run build:spell`: razgryštane na kirilskite formi → preobrazuvane → izveždane na latinskite pravila → proverka za ravenstvo na množestvata. Podrobnosti v `data/bg_Latn/SOURCE.md`.
- Rezultat: `data/bg_Latn/hunspell/bg_Latn.dic` (104 873 reda) i `bg_Latn.aff` (6 631 pravila; TRY, KEY, MAP, REP). Sled T-048 (popravkata na paradigmata na `изял` i na `наджасвам`): 103 874 reda i 6 636 pravila. Sled T-050 (grešnite syvpadenija na praviloto za granica veče ne razvalät afiksnite pravila): 79 482 reda i 6 626 pravila.
- `test/spell.test.js`: proverävašta programa, nezavisima ot generatora; primeren tekst, slovoformi, glavni bukvi, othvyrläne na grešni i stari izpisvanija. 30/30.

## Konstatacii

- Kogato se razgyrnat vsički slovoformi na rečnika, se polučavat 867 136 različni kirilski formi; 867 135 ot täh se zapazvat pri dvuposočnoto preobrazuvane, näma kolizii. Edinstvenata forma, kojato ne se vryšta, `хвърлейа`, e greška na izhodnija rečnik. Tova e dokazatelstvo za obratimost, deset pyti po-široko ot testa sys 78 238 osnovni formi; ošte ne e zapisano v razrabotkata.
- V izhodnija rečnik näma `ѝ`; v latinskija rečnik e dobaveno kato `ì`.

## Ostava otvoreno

- Izprobvane s dejstvitelnija mehanizym na Hunspell i v priloženie (iziskva instalirane na instrument; čaka odobrenie ot potrebitelä).
- Paket `.oxt` za LibreOffice ili `.xpi` za Firefox.
- Rezultatyt ot 867 135 formi da se otrazi v razrabotkata (§12) i v test.
- 2026-10-11 13:28: Iskane na potrebitelä (dumi (prevod ot turski): „da, otrazi go v razrabotkata i v testovija paket“). `gen_spell.js` veče zapisva `hunspell/stats.json`. Nov test: vsički slovoformi (867 136) se razgryštat nezavisimo, edinstvenata forma, kojato ne se vryšta, e `хвърлейа`, näma kolizii, шт e samo v `пустошта`; čislata se sravnävat sys stats.json. Razrabotkata, §12: abzac «Proverka vyrhu rečnika»; dve stari izrečenija ("pylnotata … ne e dokazana", "podleži na proverka") sa napisani nanovo spored proverenoto položenie; edno izrečenie v zaklüčenieto. Zamestiteli DICN, FORMS, FORMSOK. Beležka: zapisyt `хвърлей` e s grešen flag v iztočnika (generira i formi kato hvyrleji, hvyrlejyt); razrabotkata spomenava samo formata, kojato ne se vryšta, i ja opredelä ne kato «grešna», a črez načina, po kojto e polučena.
- 2026-10-11 14:00: Zabeležka ot potrebitelä: bäh posočil värnata forma «hvyrleja» po-rano, no tä se osnovavaše na sobstvenoto mi znanie, a ne na iztočnik. Provereno po iztočnik: rechnik.chitanka.info/w/хвърлей — nepylen člen i brojna forma «hvyrleja», mn.č. «hvyrlei», pylen člen «hvyrlejat» (dostyp 2026-10-11). Razrabotkata, §12, veče dava värnata forma s iztočnik; zaklüčitelnoto izrečenie syšto e syobrazeno s tova.
- 2026-10-11 14:09: Izprobvano s dejstvitelnija mehanizym na Hunspell. S odobrenieto na potrebitelä (dumi (prevod ot turski): „ti go iztegli i instaliraj“) beše izteglen DSpellCheck 1.5.0 x64 (GitHub Predelnik/DSpellCheck, 1 163 942 bajta; SHA-256 e906fdd4…bb9a26, syštijat kato heša v oficialnija spisyk s pristavki na Notepad++) i instaliran v papkata s pristavki na Notepad++; fajlovete na rečnika bäha kopirani v papkata Hunspell na pristavkata. Rezultat: v pravilnite izrečenija näma otbeläzvanija, vsičkite devet grešni/stari izpisvanija sa otbeläzani. Tova e instalacija na mašinata; v hranilišteto ne e vläzla pristavka ili zavisimost. Otvoreno: instalirane za brauzyrite Floorp i Zen (potrebitelät syobšti, če i dvata sa instalirani).
- 2026-10-11 14:56: Floorp i Zen (potrebitelät, dumi (prevod ot turski): „ti go izprobvaj, instaliraj go i za floorp i zen“). Izprobvaneto beše napraveno s vremenni profili (`-no-remote -profile C:\tmp\ffspell\...`), profilite na potrebitelä ne bäha otvaräni. 1) `dictionaries/` v instalacionnata papka → ne proraboti (izpolzvan beše en-US); tezi fajlove posle bäha premahnati. 2) Nastrojkata `spellchecker.dictionary_path` → proraboti; v Zen rečnikyt beše izbran ot samo sebe si s `lang="bg-Latn"`, bez da se nalaga ezik. Dejstvitelna instalacija: rečnikyt e v `C:\ProgramData\BulgarLatin\hunspell\`; v četiri profila (dva na Floorp, dva na Zen) beše zapisan `user.js`, sydyržašt samo tazi nastrojka (predi tova nämaše `user.js`). Ezikyt za proverka na pravopisa po podrazbirane ne e promenän. V sobstvenija profil na potrebitelä ne e izprobvano otdelno. Beležka: za ekrannata snimka prozorecyt ne beše izvaždan na preden plan (potrebitelät pišeše v tozi moment), a beše zasnet s PrintWindow.
- 2026-10-11 15:31: Potrebitelät izprobva na mostrenata stranica v sobstvenija si profil vyv Floorp: dumi (prevod ot turski): „napisah sofiä, podčerta se, raboti“.
- 2026-10-11 15:32: Potrebitelät izprobva i v Zen sys sobstvenija si profil: dumi (prevod ot turski): „izprobvah i v zen, raboti“. Proverkata v trite programi (Notepad++, Floorp, Zen) e zavyršena.
