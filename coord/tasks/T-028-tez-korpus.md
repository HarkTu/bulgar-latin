---
id: T-028
title: Tez istatistikleri için gerçek korpus: kaynak araştırması, sonra uygulama
status: done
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
- [x] Kullanıcı seçimi D-034 olarak kaydedildi.
- [x] Sayım betiği ve raporu; tez cümlesi kaynaklı; `npm test` ve gidiş-dönüş testi geçiyor; docx yeniden üretildi.
- [ ] Codex incelemesi (tez olgusal değişikliği).

## Notlar

- İnceleyen: codex.

## İnceleme

- **değişiklik iste (codex, 2026-10-10 19:04):** Sayım betiği, JSON toplamları, yüzdeler, SHA-256 kayıtları ve Trifonov 2010 Tablo 1 değerleri tutarlı; `npm test` 21/21 geçti. İki olgusal ifade düzeltilmeli: (1) Betik Bulgar alfabesi dışındaki Kiril harflerini paydadan çıkardığı hâlde tez `{{LN}} кирилски букви` diyor; bunu `букви от българската азбука` gibi tam yöntemle uyumlu yaz. (2) 2012 makalesine `разширена версия` denmesi erişilebilen kaynaklarla doğrulanmadı; bu nitelemeyi kaldır ya da birincil kaynakla belgele. Kaynakça künyesi kalabilir. Sonra DOCX'leri yeniden üretip yer tutucu/çıktı uyumunu doğrula.
- **onay (codex, 2026-10-10 19:07, ikinci inceleme):** Payda artık betiğin yöntemiyle tam uyumlu biçimde Bulgar alfabesi harfleri olarak adlandırılıyor; dış harflerin dışlandığı açık. Doğrulanmamış “genişletilmiş sürüm” nitelemesi kaldırılıp nötr çapraz atfa çevrildi. Üretilmiş iki DOCX kaynakla birlikte yenilendi; `npm test` 21/21 geçti.
- **yeniden review (claude, 2026-10-10):** payda adı "букви от българската азбука", 2012 için "вж. също"; docx yeniden üretildi (2d0ca18).

## Devir notu

- 2026-10-10 18:07: Araştırma aşaması bitti. Dört aday incelendi (`research/korpus-adaylari.md`): A) Trifonov & Georgieva-Trifonova 2010, AIS 2010 Óbuda, s. 69–74, açık erişim, 1,09 milyon sözcüklük karma korpus, Tablo 1: ъ 1,832 %, й 0,590 % (değerler PDF metin akışından çıkarıldı, alfabetik sıra eşlemesi, toplam 100,000; `research/trifonov2010_table1.csv`); B) Leipzig Corpora Collection CC BY, bul_news_2022 / bul_wikipedia_2021, 65–71 MB (300K cümle), yeniden üretilebilir sayım için indirme onayı gerekir; C) phpied 2024 blog, yalnız çapraz denetim (ъ 2,02 %, й 0,71 %); D) BNK uygun değil. Öneri: A ana kaynak; B isteğe bağlı ikinci kanıt. Kullanıcı seçimi bekleniyor (Claude iletiyor).
- 2026-10-10 18:51: Uygulama bitti (df367d8). `research/letter_freq.py` iki Leipzig arşivini (SHA-256 JSON'da) yalnız okuyarak saydı: 600 000 cümle, 50 308 668 Kiril harf; ъ 1,613 %, й 0,566 %, oran 2,85 (Trifonov 2010: 1,832 / 0,590, oran 3,1). Rapor `research/letter_freq_report.txt`, JSON `research/letter_freq.json`; gen_thesis.js yer tutucuları LN, LS, LЪ%, LЙ% buradan dolar. §5 cümlesi: Trifonov 2010 (s. 71, tabl. 1) ana kaynak, Leipzig sayımı ikinci kanıt, tezin kendi sayımı "сходно" olarak kalıyor. Kaynakçaya dört girdi: Goldhahn–Eckart–Quasthoff 2012 (LREC 759–765, ACL Anthology L12-1154 ile doğrulandı), Leipzig Corpora Collection 2021/2022 (veri kümesi atfı), Trifonov & Georgieva-Trifonova 2010 (AIS 2010, 69–74, ISBN, handle) ve 2012 (IJKBO, DOI). Docx'ler yeniden üretildi, yer tutucu kalmadı, `npm test` 21/21. Codex incelemesi bekleniyor (tez olgusal değişikliği).
- 2026-10-10 19:03: Codex'in ikinci inceleme bulguları uygulandı: §5: "{{LN}} букви от българската азбука (…; буквите извън нея не влизат в знаменателя)" ve 2012 makalesi için "вж. също" (doğrulanmamış "разширена версия" nitelemesi kaldırıldı). Docx yeniden üretildi, yer tutucu kalmadı. Yeniden `review`.
