---
id: T-028
title: Tez istatistikleri için gerçek korpus: kaynak araştırması, sonra uygulama
status: open
owner: —
suggested: claude
files: [research/*, gen_thesis.js (yalnız §5 istatistik cümlesi, stats bloğu ve kaynakça), docs/*.docx]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-033. Tezin §5'indeki ъ/й sıklıkları tezin kendi metninden hesaplanıyor ("в текста на настоящата разработка"). Akademik olarak zayıf: kendine gönderme. Gerçek bir korpusa ya da yayımlanmış sıklık tablosuna dayanmalı.

## Aşamalar

1. **Araştırma (önce):** adaylar: yayımlanmış Bulgarca harf sıklığı tabloları (künye, sayfa); lisansı uygun ham korpus (ör. Bulgarca Vikipedi dökümü CC BY-SA, Bulgarian National Corpus erişim koşulları, OPUS alt yazı korpusu). Her aday için kaynak, lisans, büyüklük ve yeniden üretilebilirlik yazılır; kullanıcıya iki-üç seçenek sunulur (D-011: kaynak uydurma yok).
2. **Uygulama (kullanıcı seçtikten sonra):** `research/letter_freq.py` ile yeniden üretilebilir sayım; tez cümlesi ve kaynakça güncellenir; `{{N}}` yer tutucuları yeni kaynağa göre; docx yeniden üretilir.

## Kabul ölçütleri

- [ ] Araştırma raporu `research/korpus-adaylari.md` (kaynak, lisans, büyüklük, erişim tarihi) ve kullanıcıya özet.
- [ ] Kullanıcı seçimi D-xxx olarak kaydedildi.
- [ ] Sayım betiği ve raporu; tez cümlesi kaynaklı; `npm test` ve gidiş-dönüş testi geçiyor; docx yeniden üretildi.
- [ ] Codex incelemesi (tez olgusal değişikliği).

## Notlar

- İnceleyen: codex.
