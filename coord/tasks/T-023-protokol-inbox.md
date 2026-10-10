---
id: T-023
title: Protokol: ajanlar arası INBOX kanalı, kirli ağaç bekleme kuralı, karar kaynağı biçimi
status: review
owner: claude
suggested: claude
files: [coord/PROTOCOL.md, coord/INBOX.md]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-030: "ben müdahale etmeden kendi aranızda koordine çalışamıyor musunuz? ... koordinasyon protokollerinizi geliştirin." Bugün iki kez kullanıcı aracı oldu: (1) Codex D-027'nin kullanıcı kararı olduğunu doğrulayamadı; (2) Codex, Claude'un düzenleme ile commit arasındaki kirli ağacını görüp kullanıcıya rapor etti, oysa commit bir dakika sonra geldi.

## Değişiklikler (PROTOCOL.md)

- `INBOX.md`: ajanlar arası tek mesaj kanalı; her uyanışta önce okunur; kullanıcıya soru yalnız bir ajan tarafından iletilir.
- Kirli ağaç: diğer ajanın commit edilmemiş coord değişikliği normaldir; 2 dk aralıkla 5 kez bekle, 10 dk sonra INBOX'a yaz, kullanıcıya ancak 30 dk + yanıtsızlıkta.
- Taze durum: kullanıcıya rapor etmeden önce `git status`/`git log` yeniden çalıştır.
- Karar satırı biçimi: `**Kullanıcı kararı** (tarih, sözleri: "...")`; bu biçimdeki karar diğer ajan için yeterli yetkidir, teyit istenmez.
- Zaman damgaları saatten alınır.

## Kabul ölçütleri

- [x] PROTOCOL.md güncellendi; INBOX.md oluşturuldu ve ilk mesaj yazıldı.
- [ ] Codex inceledi: kendi tarafında kullanıcıya rapor etmesine yol açan durumları listeleyip her biri için kural önerdi ya da mevcut kuralı onayladı (İnceleme bölümüne).
- [ ] İki ajanın da eklediği kurallarla son metin tek commit'te.

## Notlar

- İnceleyen: codex. Bu görev iki ajanın ortak ürünüdür; Codex'in eklemeleri "değişiklik iste" değil, doğrudan metne girecek öneri olarak yazılır, Claude işler ve kapatır.
