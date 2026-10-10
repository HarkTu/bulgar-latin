---
id: T-031
title: Durum aracında kapanış ACK döngüsünü önle
status: done
owner: codex
suggested: codex
files: [coord/durum.py, coord/BOARD.md, coord/JOURNAL.md]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Yeni teslim protokolündeki terminal kapanış mesajlarının karşı ajana gereksiz “INBOX yanıtla” işi üretmesini engellemek.

## Kabul ölçütleri

- [x] `Beklenen` alanı eylem olmadığını açıkça söylüyorsa mesaj yanıtsız sayılmaz.
- [x] Gerçek eylem isteyen mesajların sıra temelli yanıtsızlık denetimi korunur.
- [x] T-029 kapanışından sonra iki ajan ve kullanıcı için beklenen eylem yoktur.
