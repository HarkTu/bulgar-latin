---
id: T-014
title: Promäna v protokola: pravila za ednovremenna rabota (odobrenie ot potrebitelä)
status: done
owner: потребител
suggested: потребител
files: [coord/PROTOCOL.md]
created: 2026-10-09
updated: 2026-10-09
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-014-protocol-concurrency-approval.md; не редактирай на ръка: npm run build:lat -->

## Cel

V commit-a na T-001 (b29dca2) Claude promeni razdela „Raboten model“ v `coord/PROTOCOL.md` izvyn obhvata na zadačata. Pregledyt na T-001 ot Codex (točka 6) osnovatelno posoči, če tova iziskva otdelna zadača i odobrenie ot potrebitelä.

## Sydyržanie na promänata

Staro pravilo: „po podrazbirane v daden moment samo edin agent promenä fajlove.“ Novi pravila:
- Potrebitelät može da pusne dvata agenta ednovremenno; edinstvenata garancija e zaklüčvaneto `files` vyv fajlovete na zadačite (dokato trae `claimed`, `in-progress`, `review`).
- `BOARD.md` i `JOURNAL.md` sa obšti fajlove: neposredstveno predi commit se pročitat otnovo ot diska, redaktirat se s vyzmožno naj-malkata promäna i vednaga se pravi commit.
- Predi vseki commit – `git status`; čužda promäna ne vliza v commit-a.
- Malki i česti commit-i: vsäka zadača ima svoj commit.

## Obosnovka

Na 2026-10-09 potrebitelät kaza i na dvata agenta da sledät papkata za koordinacija i da rabotät zaedno; na praktika tova e ednovremenna rabota. Dva slučaja ot syštija den pokazaha, če pravilata sa neobhodimi: commit-yt na Codex beše napraven, dokato Claude imaše čakašti promeni (bez vreda), a commit-yt na Claude za poemaneto na T-010 (568d04b) po pogreška vklüči čakaštija na tabloto red na Codex „iskane za promäna“ (näma zaguba na sydyržanie, avtorstvoto e pripisano grešno).

## Kriterii za priemane

- [x] Potrebitelät odobräva ili popravä teksta. Ako go othvyrli, Claude vryšta promänata v `PROTOCOL.md`.
- [x] Rešenieto se zapisva vyv fajla `DECISIONS.md` kato D-013.

## Beležka za predavane

Zadačata e izpylnena i zapisana v razdel „Pregled“ (2026-10-09). Otmetkite na kriteriite sa postaveni pri pregleda za finalna versija (T-058, 2026-10-12).

## Pregled

### Odobrenie ot potrebitelä, 2026-10-09

Tekstyt e odobren; zapisan e kato D-013. Zadačata e zakrita.
