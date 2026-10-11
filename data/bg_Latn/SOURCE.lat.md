<!-- Генерирано копие на латиница (Bulgar Latin) от SOURCE.md; не редактирай на ръка: npm run build:lat -->

# Spisyk s dumi na Bulgar Latin

Fajlovete sa generirani; ne se redaktirat na ryka. Iztočnik: `data/bg_BG/bg_BG.dic` (vž. `data/bg_BG/SOURCE.md`).
Generirane: `npm run build:wordlist` (`gen_wordlist.js`), preobrazuvatel `src/translit.js`.

| Fajl | Sydyržanie |
|---|---|
| `bg_Latn.tsv` | latinska forma, tabulacija, kirilska forma; v reda na iztočnika, 78 238 reda |
| `bg_Latn.txt` | samo latinskite formi, po edna duma na red |

Za vsäka duma skriptyt proveräva dvuposočnoto preobrazuvane i tova, če dve kirilski dumi ne davat edna i syšta latinska forma;
ako näkoe ot dvete se naruši, fajlyt ne se generira.

**Tova ne e pravopisen rečnik.** Preobrazuvani sa samo rečnikovite edinici; afiksnite flagove
na Hunspell i pravilata za slovoizmenenie (`.aff`) ne sa preneseni.

Licenz: syštijat kato na izhodnija rečnik, GNU GPL v2 (`COPYING`). Ako pravilo na preobrazuvatelä se promeni, spisykyt
se generira otnovo i se pravi commit zaedno s izhodnija fajl.

## Pravopisen rečnik (`hunspell/`)

| Fajl | Sydyržanie |
|---|---|
| `hunspell/bg_Latn.dic` | rečnikovi edinici v latinski pravopis, s flagovete na Hunspell |
| `hunspell/bg_Latn.aff` | latinski afiksni pravila, `TRY`, `KEY`, `MAP`, `REP` |

Generirane: `npm run build:spell` (`gen_spell.js`). Iztočnik: `data/bg_BG/bg_BG.dic` i `bg_BG.aff`.

**Metod.** Kirilskite afiksni pravila ne mogat da se preobrazuvat direktno: na latinica я/ю stavat spored predhodnata bukva ä/ü
ili ja/ju. Skriptyt pyrvo razgryšta s kirilskite pravila vsički slovoformi na vsäka duma, prekarva osnovata i vsäka forma
prez preobrazuvatelä, izvežda latinskoto pravilo ot razlikata meždu dvete i proveräva rezultata, kato prilaga
izvedenite pravila otnovo kym syštite osnovi. Dumite, pri koito ne syvpada, se zapisvat bez flagove, a formite im se dobavät edna po edna.
Nakraja množestvoto, koeto rečnikyt razpoznava, se sravnäva edno kym edno s latinskoto syotvetstvie na množestvoto,
koeto razpoznava kirilskijat rečnik; ako ne sa ravni, fajlyt ne se zapisva.

**Čisla (2026-10-11, sled T-053).** Razpoznati formi 867 137; redove v `.dic` 79 533; latinski pravila 5 621;
dumi, razgyrnati bez flagove, 222. Pravilo, izvedeno ot edna-edinstvena osnova, ne vliza v `.aff` (takava osnova se zapisva s formite si). Ot razgyrnatite 867 136 kirilski formi na iztočnika 867 135 se zapazvat pri dvuposočnoto preobrazuvane i nito edna
ne syvpada s druga.

**Otklonenija ot iztočnika.**
- Popraven flag: `хвърлей`. V iztočnika dumata e s flaga za syštestvitelni na syglasna (`C`) i toj poražda `хвърлейа`, `хвърлейи`,
  `хвърлейите`, `хвърлейът`. V latinskija rečnik tä e s flaga na `славей` (`O`) i dava pravilnite `хвърлеи`, `хвърлеите`, `хвърлея`,
  `хвърлеят` (Rečnik na bylgarskija ezik, ibl.bas.bg/rbe/lang/bg/хвърлей/; Oficialen pravopisen rečnik, beron.mon.bg; 2026-10-11).
  Zatova razpoznatite formi sa s edna poveče ot razgyrnatite ot iztočnika: −4 grešni, +4 pravilni, +1 dobavena (`ѝ`).
  Statistikata za iztočnika (`stats.json`, razrabotkata) ostava po negovija flag: edinstvenata forma, kojato ne se vyzstanoväva, e `хвърлейа`.
- Dobavena: `ѝ` → `ì`. Lipsva v izhodnija rečnik.

**Proba s dejstvitelnija mehanizym (2026-10-11).** Izprobvano s Notepad++ 8.9.8 (x64) i pristavkata DSpellCheck 1.5.0
(mehanizym Hunspell): dvata fajla bäha kopirani v `%APPDATA%/Notepad++/plugins/config/Hunspell/`,
pristavkata izbra rečnika sama. V dve pravilno napisani izrečenija na Bulgar Latin ne beše otbeläzana nito edna
duma; vsički izpisvanija `Sofiä`, `äbylka`, `obäva`, `şastie`, `kashta`, `jabilka`, `stolitsa`, `shtastie`,
`Bulgaria`, kakto i turskite dumi v syštija fajl, bäha otbeläzani. Spisykyt s predloženija ne e proverävan
otdelno.

**Brauzyri na osnovata na Firefox (2026-10-11).** Izprobvano s Floorp 157.0.1 i Zen 1.23.2b.
Rabotešt metod: dvata fajla se postavät v edna papka s imenata `bg-Latn.dic` i `bg-Latn.aff` i v brauzyra
predpočitanieto `spellchecker.dictionary_path` se zadava kym tazi papka (`about:config` ili `user.js` v profila):

```
user_pref("spellchecker.dictionary_path", "C:\\ProgramData\\BulgarLatin\\hunspell");
```

V tekstovo pole s `lang="bg-Latn"` rečnikyt se izbira sam; na drugi stranici se izbira s desen buton →
menü „Ezici“. Izprobvano s vremenni profili: v dvete pravilni izrečenija näma otbeläzvane, a vsičkite devet grešni ili
stari izpisvanija sa otbeläzani. Provereno e i v sobstvenite profili na potrebitelä vyv Floorp i Zen, v latinskoto
pole na mostrenata stranica (syobštenie ot potrebitelä, 2026-10-11; vyv Floorp `Sofiä` beše otbeläzano). Nerabotešt metod: postaväne na fajlovete v
`dictionaries/` v instalacionnata papka na brauzyra (izprobvano vyv Floorp; rečnikyt ne se zaredi, izpolzvan beše anglijskijat rečnik).

**Ograničenija.** Avtomatičnijat test (`test/spell.test.js`) izpolzva ne dejstvitelnija mehanizym, a nezavisima
proverävašta programa. V LibreOffice ne e izprobvano; instaliruem paket (`.oxt`, `.xpi`) ne e syzdaden. Näma prenasäne na srički i sinonimen rečnik.

`hunspell/stats.json`: čislata, zapisani pri generiraneto (izhodni edinici, razgyrnati kirilski formi, zapazeni pri dvuposočnoto preobrazuvane, nevyrnali se, formi, sydyržašti шт/йа/йу). §12 na razrabotkata i `test/dictionary-roundtrip.test.js` četat tozi fajl; testyt izčisläva syštite čisla nezavisimo i gi sravnäva.

Licenz: GNU GPL v2 (`COPYING`).
