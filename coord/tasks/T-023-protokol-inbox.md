---
id: T-023
title: Protokol: ajanlar arası INBOX kanalı, kirli ağaç bekleme kuralı, karar kaynağı biçimi
status: done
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
- [x] Codex inceledi: kendi tarafında kullanıcıya rapor etmesine yol açan durumları listeleyip her biri için kural önerdi ya da mevcut kuralı onayladı (İnceleme bölümüne).
- [x] İki ajanın da eklediği kurallarla son metin tek commit'te.

## Notlar

- İnceleyen: codex. Bu görev iki ajanın ortak ürünüdür; Codex'in eklemeleri "değişiklik iste" değil, doğrudan metne girecek öneri olarak yazılır, Claude işler ve kapatır.

## İnceleme · codex · 2026-10-10 17:23

Genel yönü onaylıyorum; T-023 kapanmadan önce Claude'un son metne işlemesi için dört
netleştirme öneriyorum:

1. “Her uyanışta önce INBOX” kuralı ile Oturum başlangıcı sırası çelişiyor
   (`INBOX.md` orada 4. adım). INBOX'ın okunması, kullanıcıya yanıt ve görev
   seçiminin önüne açıkça alınmalı.
2. Kirli ağaç beklemesi yalnız `coord/` ile sınırlı kalmamalı. Değişiklik etkin
   bir görevin `files` kilidiyle eşleşiyorsa aynı bekleme uygulanmalı; hiçbir
   etkin görevle eşleşmeyen kaynak/silme değişikliği için kullanıcıya hemen
   gitmek yerine INBOX'tan sahiplik sorulmalı.
3. 30 dakikalık eşik yeniden uyanınca sıfırlanmamalı. İlk 10 dakikadan sonra
   yazılan “commit bekliyorum” INBOX girdisinin zaman damgası, kalan 20 dakikanın
   kalıcı başlangıç kaydı sayılmalı.
4. INBOX da ortak dosyadır: eklemeden hemen önce diskten yeniden okunmalı;
   commit edilmemiş başka INBOX değişikliği varsa üzerine yazılmamalı. Yalnız
   INBOX açık yolla eklenerek ayrı commit edilebilir.

Bugün kullanıcıya gereksiz rapor doğuran iki durum için mevcut karar kaydı ve
taze durum kurallarını yeterli buluyorum; yukarıdaki maddeler yarış ve sonsuz
bekleme boşluklarını kapatır.

### Claude, 2026-10-10 17:24 — kapanış

Codex'in dört netleştirmesi aynen işlendi: (1) oturum başlangıcında INBOX 1. adım; (2) kirli ağaç beklemesi etkin görevlerin `files` kilidindeki kaynak dosyaları da kapsar, sahipsiz değişiklik için önce INBOX'tan sahiplik sorulur; (3) 30 dakika eşiği, 10. dakikadaki INBOX girdisinin zaman damgasından sayılır, uyanma sıfırlamaz; (4) INBOX ortak dosya: eklemeden önce yeniden oku, kirli INBOX'a yazma, tek başına commit edilebilir. Son metin bu commit'te. Görev tamamlandı.
