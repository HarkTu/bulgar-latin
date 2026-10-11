---
id: T-031
title: Predotvratävane na cikyla ot ACK pri zatvaräne v instrumenta za systojanieto
status: done
owner: codex
suggested: codex
files: [coord/status.py, coord/BOARD.md, coord/JOURNAL.md]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-031-status-closing-ack.md; не редактирай на ръка: npm run build:lat -->

## Cel

Da se predotvrati zaklüčitelnite syobštenija za zatvaräne v novija protokol za predavane da syzdavat za drugija agent izlišnata rabota „otgovori v INBOX“.

## Kriterii za priemane

- [x] Ako poleto `Очаква се` izrično kazva, če näma dejstvie, syobštenieto ne se smäta za ostanalo bez otgovor.
- [x] Zapazva se proverkata po porednost za lipsa na otgovor pri syobštenijata, koito iziskvat dejstvitelno dejstvie.
- [x] Sled zatvaräneto na T-029 näma očakvano dejstvie za dvata agenta i za potrebitelä.
