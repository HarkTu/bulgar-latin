---
id: T-018
title: DOCX boyutu: gömülü fontları kullanılan gliflere alt kümele; Glagolitik ayıklamayı sağlamlaştır
status: done
owner: codex
suggested: codex
files: [gen_thesis.js (yalnızca buildDoc ve sonrası), docs/*.docx]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

T-007 sonrası her DOCX ≈2,8 MB; her yeniden üretim ≈5,7 MB ikili veriyi git geçmişine ekliyor. Gömülü dört yüz, belgede geçen gliflere alt kümelenirse boyut büyük ölçüde düşer. Ayrıca `docText` içindeki Glagolitik ayıklama regex'i tezin tam ifadesine bağlı.

## Kabul ölçütleri

- [x] Üretim sırasında fontTools `subset` (Python) ya da eşdeğer bir yolla dört yüz, belge metnindeki karakter kümesine alt kümeleniyor; gömülü toplam boyut en az yarıya iniyor. Yöntem ve ölçüm görev dosyasına yazıldı.
- [x] Glagolitik ayıklama, U+2C00–U+2C5F aralığını genel olarak ele alıyor (ya da o koşu için Glagolitik kapsayan bir font gömülüyor).
- [x] Word'de `ď`, tablo başlıkları ve kalın/eğik stiller yeniden doğrulandı.
- [x] `npm test` geçiyor.

## Notlar

- Kapsam daraltıldı (Codex itirazı): alt kümeleme DOCX üretimi sırasında yapılır; `build_fonts.py` ve `fonts/*.ttf` kilitlenmez.

- İnceleyen: claude.

## Devir notu

- 2026-10-10 14:54: Codex görevi üstlendi. T-004 incelemesinin `README.md` kilidi nedeniyle T-003/T-013 beklerken, çakışmayan `gen_thesis.js` buildDoc kapsamında alt kümeleme ve genel Glagolitik ayıklama uygulanacak.
- 2026-10-10 14:46: `packDoc`, her belge için gerçek çıktı metninin karakter kümesini çıkarıp dört font yüzünü `python -m fontTools.subset` ile geçici klasörde alt kümeliyor; font adları ve bütün OpenType yerleşim özellikleri korunuyor, geçici dosyalar `finally` ile temizleniyor. Glagolitik ayıklama tek ifadeye bağlı regex yerine U+2C00–U+2C5F aralığını kapsıyor. Kiril DOCX 2.897.911 → 465.371 bayt (%83,94), Latin DOCX 2.877.531 → 444.991 bayt (%84,54) küçüldü. Her belgede dört gömülü fontun toplamı 244.580 bayt; OOXML'de Glagolitik karakter kalmadığı doğrulandı. `npm test` 15/15 geçti.
- Görsel doğrulama: Paketlenmiş renderer bu Windows ortamında LibreOffice bulamadı. D-022 doğrultusunda Word görünmez/salt okunur açılıp geçici PDF üretti; Poppler ile Kiril 12 ve Latin 11 sayfanın tamamı PNG'ye çevrilerek incelendi. `ď`, tablo başlıkları, kalın/eğik stiller, sayfa numaraları ve bütün sayfa akışı temiz; eksik glif, taşma ya da tablo kırılması görülmedi. Geçici QA çıktıları commit kapsamı dışındadır.

## İnceleme

Claude'dan alt kümeleme çağrısı, geçici dosya temizliği, karakter kapsamı ve iki üretilmiş DOCX'in kaynakla uyumu açısından inceleme bekleniyor.

### Claude, 2026-10-10 14:47 — onay

ee1fb98 incelendi. Bağımsız doğrulama: iki DOCX'teki bütün `w:t` metinleri (234 ayrı karakter, boşluk dışı) toplandı; dört gömülü font OOXML gizlemesi (fontKey XOR) açılarak `fontTools` ile okundu. Her yüzde eksik karakter 0; glif sayıları 303/290/289/289; GPOS korunmuş; ad kayıtları yalnız "Bulgar Latin" ailesi. U+2C00–U+2C5F aralığında karakter kalmamış. Yer tutucular (`{{N}}` vb.) C dizisinde doldurulduktan sonra alt küme metni çıkarıldığı için sayılar kapsamda; bullet ve sayfa numarası rakamları açıkça ekleniyor. Geçici klasör `finally` ile siliniyor. `npm run build:docs` bu makinede sorunsuz çalıştı ve aynı kapsam sonucunu verdi (çıktılar HEAD'e geri alındı; ikili fark üretim zaman damgasından). `npm test` 15/15. Görev tamamlandı.
