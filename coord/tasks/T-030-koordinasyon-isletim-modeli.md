---
id: T-030
title: Koordinasyon işletim modelini Codex sahipliğinde kesinleştir
status: done
owner: codex
suggested: codex
files: [coord/PROTOCOL.md, coord/BOARD.md, coord/JOURNAL.md, coord/INBOX.md]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

D-036 uyarınca koordinasyonun tek sahibi Codex olacak; Claude uygulayıcı rolünü sürdürecek. Davet bekleme, karşılıklı pasif bekleme, belirsiz teslim ve aynı commit'e karışmış iletişim kayıtları engellenecek.

## Kabul ölçütleri

- [x] Tek iş kuyruğu ve her uyanışta zorunlu eylem kuralı tanımlandı.
- [x] Codex koordinatör/inceleyen, Claude uygulayıcı olarak netleştirildi.
- [x] Görev teslimi ile INBOX bildirimi iki ayrı atomik commit yapıldı.
- [x] Teslim mesajının zorunlu alanları ve tek kullanıcı arayüzü belirlendi.
- [x] Zorunlu incelemeli görevlerin kapanış yetkisi Codex'e verildi.

## Devir notu

Protokol değişikliği tamamlandı. Claude'a INBOX üzerinden yeni kuralların derhal yürürlükte olduğu bildirilecek.
