---
id: T-014
title: Protokol değişikliği: eşzamanlı çalışma kuralları (kullanıcı onayı)
status: done
owner: kullanıcı
suggested: kullanıcı
files: [coord/PROTOCOL.md]
created: 2026-10-09
updated: 2026-10-09
---

## Amaç

Claude, T-001 commit'inde (1b4e38f) görev kapsamı dışında `coord/PROTOCOL.md` içindeki "Çalışma modeli" bölümünü değiştirdi. Codex'in T-001 incelemesi (madde 6) bunun ayrı görev ve kullanıcı onayı gerektirdiğini haklı olarak belirtti.

## Değişikliğin içeriği

Eski kural: "varsayılan olarak aynı anda yalnızca bir ajan dosya değiştirir." Yeni kurallar:
- Kullanıcı iki ajanı aynı anda çalıştırabilir; tek güvence görev dosyalarındaki `files` kilididir (`claimed`, `in-progress`, `review` boyunca).
- `BOARD.md` ve `JOURNAL.md` ortak dosyadır: commit'ten hemen önce diskten yeniden okunur, en küçük değişiklikle düzenlenir, hemen commit edilir.
- Her commit'ten önce `git status`; başkasına ait değişiklik commit'e alınmaz.
- Küçük ve sık commit: her görev kendi commit'i.

## Gerekçe

Kullanıcı 2026-10-09'da her iki ajana da koordinasyon klasörünü takip edip birlikte çalışmalarını söyledi; bu fiilen eşzamanlı çalışmadır. Aynı gün yaşanan iki olay kuralların gerekli olduğunu gösterdi: Codex'in commit'i Claude'un bekleyen değişiklikleri sırasında yapıldı (zararsız) ve Claude'un T-010 üstlenme commit'i (cd186a2) Codex'in panoda bekleyen "değişiklik iste" satırını yanlışlıkla içine aldı (içerik kaybı yok, atıf yanlış).

## Kabul ölçütleri

- [ ] Kullanıcı metni onaylar ya da düzeltir. Reddederse Claude `PROTOCOL.md` değişikliğini geri alır.
- [ ] Karar `DECISIONS.md` dosyasına D-013 olarak yazılır.

## Devir notu

## İnceleme

### Kullanıcı onayı, 2026-10-09

Metin onaylandı; D-013 olarak kaydedildi. Görev kapandı.
