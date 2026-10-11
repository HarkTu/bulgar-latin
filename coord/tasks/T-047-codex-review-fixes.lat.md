---
id: T-047
title: Popravki sled pregleda na Codex ot 2026-10-11
status: done
owner: claude
suggested: claude
files: [coord/PROTOCOL.md, AGENTS.md, test/spell.test.js, coord/INBOX.md, coord/tasks/T-029-diacritic-load.md, research/*_report.txt, research/letter_freq.py, research/font_coverage.py]
created: 2026-10-11
updated: 2026-10-11
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-047-codex-review-fixes.md; не редактирай на ръка: npm run build:lat -->

## Cel

Potrebitelät predade doklad ot pregled na proekta, napraven ot Codex. Pregledyt e izvynreden: Codex e otteglen ot proekta (D-039), a potrebitelät predade doklada mu po svoe želanie. Dokladyt odobräva funkcionalnoto jadro i posočva tri zabeležki; trite sa provereni v hranilišteto i sa potvyrdeni.

## Napraveno

- **Protokolyt protivorečeše na D-039.** `coord/PROTOCOL.md` ošte sočeše Codex za sobstvenik i iziskvaše rabota na dva agenta, a `AGENTS.md` nareždaše protokolyt da se prilaga. V načaloto na protokola e zapisano systojanieto „režim s edin agent“: koi pravila sa arhiv i koi ostavat v sila. Pyrvata stypka v `AGENTS.md` e utočnena.
- **Ostaräl komentar.** `test/spell.test.js` tvyrdeše, če rečnikyt ne e izprobvan s istinskija Hunspell. Komentaryt veče kazva, če e izprobvan (Notepad++ s DSpellCheck, Floorp, Zen) i če testyt ne startira Hunspell, za da ne dobavä zavisimost.
- **Formatirane.** Premahnati sa izlišnite prazni redove v kraja na dva Markdown fajla i intervalite v kraja na redovete v otčetite v `research/`; dvata generatora na otčeti veče ne pišat takiva intervali.

## Proverka

- `npm test`: 31 ot 31.
- `git diff --check` za sobstvenite fajlove na proekta ne syobštava ništo.
- Kontrolnata suma na `BulgarLatin-Setup-0.3.exe` v doklada syvpada s `release/SHA256SUMS.txt`.

## Ostava otvoreno

- Codex ne e mogyl da porodi otnovo kopijata na latinica, zaštoto generatoryt izvikva `git`, a sredata mu go zabranäva. Generatoryt e izpylnen tuk sled popravkite i kopijata sa vklüčeni v syštija commit.
- Dokladyt na Codex beše na turski; tuk e zapisano samo sydyržanieto mu, na bylgarski.
- 2026-10-11 18:04: Po iskane na potrebitelä i ostanalite četiri generatora na otčeti (`font_coverage.py`, `font_coverage_dj.py`, `kbd_compare.py`, `corpus_yo.py`) veče premahvat intervalite v kraja na reda; otčetite sa porodeni otnovo i `git diff --check` ostava čist. Greška pri izpylnenieto: pyrvijat opit sprä na proverka, no verigata ot komandi prodylži i napravi commit `16ecb30`, kojto sydyrža samo vremennija skript `coord/fix2_tmp.py` i čieto syobštenie opisva nesvyršena rabota. Istorijata ne e prenapisvana; sledvaštijat commit premahva vremennija fajl i sydyrža dejstvitelnata popravka.
