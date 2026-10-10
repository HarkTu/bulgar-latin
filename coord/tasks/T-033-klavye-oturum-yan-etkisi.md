---
id: T-033
title: Klavye doğrulamasında oturum yan etkisini önle
status: done
owner: codex
suggested: codex
files: [coord/PROTOCOL.md, coord/BOARD.md, coord/JOURNAL.md, coord/INBOX.md]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Klavye düzeni denetiminin oturuma fazladan bir giriş dili bırakmasını ve kalıcı kullanıcı ayarlarına istemeden dokunmasını önlemek.

## Kabul ölçütleri

- [x] Geçici yüklenen düzen aynı işlem sonunda boşaltılır ve önceki liste doğrulanır.
- [x] Açık kullanıcı talimatı olmadan dil ayarları, `Preload` ve varsayılan giriş dili değiştirilmez.
- [x] Mevcut oturumdaki geçici `041F` düzenini boşaltmak için kullanıcı onayı Claude'a iletilir.
