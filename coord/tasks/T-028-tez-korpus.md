---
id: T-028
title: Tez istatistikleri için gerçek korpus: kaynak araştırması, sonra uygulama
status: in-progress
owner: claude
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

- [x] Araştırma raporu `research/korpus-adaylari.md` (kaynak, lisans, büyüklük, erişim tarihi) ve kullanıcıya özet.
- [ ] Kullanıcı seçimi D-xxx olarak kaydedildi.
- [ ] Sayım betiği ve raporu; tez cümlesi kaynaklı; `npm test` ve gidiş-dönüş testi geçiyor; docx yeniden üretildi.
- [ ] Codex incelemesi (tez olgusal değişikliği).

## Notlar

- İnceleyen: codex.

## Devir notu

- 2026-10-10 18:07: Araştırma aşaması bitti. Dört aday incelendi (`research/korpus-adaylari.md`): A) Trifonov & Georgieva-Trifonova 2010, AIS 2010 Óbuda, s. 69–74, açık erişim, 1,09 milyon sözcüklük karma korpus, Tablo 1: ъ 1,832 %, й 0,590 % (değerler PDF metin akışından çıkarıldı, alfabetik sıra eşlemesi, toplam 100,000; `research/trifonov2010_table1.csv`); B) Leipzig Corpora Collection CC BY, bul_news_2022 / bul_wikipedia_2021, 65–71 MB (300K cümle), yeniden üretilebilir sayım için indirme onayı gerekir; C) phpied 2024 blog, yalnız çapraz denetim (ъ 2,02 %, й 0,71 %); D) BNK uygun değil. Öneri: A ana kaynak; B isteğe bağlı ikinci kanıt. Kullanıcı seçimi bekleniyor (Claude iletiyor).
