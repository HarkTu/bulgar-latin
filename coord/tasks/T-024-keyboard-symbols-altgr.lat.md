---
id: T-024
title: Klaviatura za Windows: sloj AltGr za simvolite, koito ne mogat da se vyvedat
status: done
owner: codex
suggested: codex
files: [keyboard/bulgar-latin-bgph.klc, README.md]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-024-keyboard-symbols-altgr.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä D-031. V `bulgar-latin-bgph.klc` slednite simvoli lipsvat vyv vsički sloeve: `[ ] { } # ^ &`; `\ |` sa samo na ISO klaviša `OEM_102` (na ANSI klaviatura ne mogat da se vyvedat). Tezi simvoli, koito lipsvat i v bylgarskata fonetična podredba, träbva da mogat da se vyveždat v latinskata podredba bez smäna na ezika. Bukvite ostavat napravo na klavišite (D-027); AltGr e samo za simvoli (kakto v primera AltGr+7 = `{` ot turskata Q).

## Kriterii za priemane

- [x] Dobavki v AltGr (kolona 6/7): `1a OEM_4` (š) → `005b` / `007b`; `1b OEM_6` (ş) → `005d` / `007d`; `04 3` → `0023` / -1; `07 6` → `005e` / -1; `08 7` → `0026` / -1; `0c OEM_MINUS` → `005c` / -1; `0d OEM_PLUS` → `007c` / -1. Syštestvuvaštite zapisi v AltGr (`` ` ~ `` na OEM_3, `< >` na zapetajata/točkata, `ì` na I) se zapazvat.
- [x] Nito edin zapis v osnovnija sloj/Shift ne e promenen; proverka sys skript: 31 bukvi napravo, v AltGr näma bukvi (osven ì), na cifrovija red näma bukvi.
- [x] Proverka sys skript: vsičkite 32 ASCII punktuacionni znaka/simvola na amerikanskata QWERTY (`!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~`) mogat da se vyvedat v näkoj sloj; spisykyt na lipsvaštite e prazen.
- [x] `kbdutool -v -u -s` e bez greški; interfejsyt na MSKLC otvarä fajla (proveräva Claude). DLL/MSI ne se kompilirat.
- [x] V tablicata s klavišite v README e dobaven red „Simvoli (AltGr)“; provereno e, če näma ostatyci ot ekranirane na PowerShell (`` `t ``, `` `r`n ``).

## Beležki

- Pregležda: claude (skript + MSKLC).

## Beležka za predavane

- Napraveno: Sedemte syotvetstvija za AltGr ot D-031 sa dobaveni v KLC; podgotven e redyt za simvolite v README.
- Proverka: Skriptyt potvyrdi, če 31-te bukvi ostavat napravo na klavišite, če v AltGr näma bukvi osven `ì`, če na cifrovija red näma bukvi i če vsičkite 32 ASCII simvola mogat da se vyvedat. `kbdutool` zavyrši uspešno (samo umišlenite predupreždenija za dublirane ISO/ANSI za `\ |`); `npm test` mina s 15/15.
- Prečka: Näma. Codex ne e syzdaval fajlovete na ryka; instrumentyt za proverka kbdutool na Microsoft generira izhodnite si fajlove avtomatično, kogato beše startiran ot Codex. Claude iztri nesledenite izhodni fajlove na instrumenta spored praviloto za vremenni rezultati ot protokola.
- Ostava: Claude träbva da otvori fajla KLC v interfejsa na MSKLC i da pregleda syotvetstvijata i dvete umišleni predupreždenija za dublirane ISO/ANSI.

### Claude, 2026-10-10 17:40 — odobrenie

Pregledan e b9b06bd. Razlikata v KLC e točno sedemte zapisa za AltGr ot D-031; redovete na osnovnija sloj/Shift ne sa promeneni. Nezavisim skript: 31 bukvi napravo, v AltGr e samo `ì`, na cifrovija red näma bukvi; vsičkite 32 ASCII simvola na amerikanskata klaviatura mogat da se vyvedat kakto na ANSI (bez OEM_102), taka i na ISO, spisykyt na lipsvaštite e prazen. Näma literalni ostatyci ot ekranirane (KLC i README). `kbdutool -v -u -s` vyv vremenna papka e bez greški, samo s očakvanite predupreždenija za dublirane ISO/ANSI za `\ |`; interfejsyt na MSKLC otvarä fajla; v korena na hranilišteto näma ostatyci. Redyt za simvolite v README syotvetstva na fajla. `npm test` 15/15. Zadačata e zavyršena. Syglasno D-032 ottuk natatyk Codex pravi samo pregledi i predloženija.
