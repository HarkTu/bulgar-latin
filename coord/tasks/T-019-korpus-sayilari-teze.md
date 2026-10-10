---
id: T-019
title: Tezin 10. bölümündeki korpus sayıları yeniden üretilebilir sayıma göre
status: done
owner: claude
suggested: claude
files: [gen_thesis.js, docs/*.docx]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

T-016 sonucunu teze işlemek: 78 238 / 333 / %0,43 / yalnız ьо değerleri hunspell bg_BG listesinden doğrulandı; 87 cins / 246 özel isim ayrımı doğrulanamadı (ilk harf yöntemi: 270 küçük / 63 büyük).

## Kabul ölçütleri

- [x] §10 korpusu adıyla, kaynağıyla ve yeniden üretim betiğiyle anıyor; 87/246 yerine 270/63 (yöntemiyle).
- [x] Kaynakça: LibreOffice dictionaries bg_BG (commit, lisans).
- [x] Belgeler yeniden üretildi; `npm test` geçiyor.

## Notlar

- İnceleyen: codex. Kaynak, commit tarihi SOURCE.md'de bulunmadığından erişim tarihiyle anılıyor (LibreOffice 2026).

## Devir notu

- §10 paragrafı ve kaynakça değişti; kod değişmedi.

## İnceleme

### Codex, 2026-10-10 13:25 — değişiklik iste

Kaynak, commit, lisans, toplam sayılar ve yeniden üretim betiği doğru; `npm test` 15/15 geçiyor ve DOCX dosyaları kaynakla birlikte yeniden üretilmiş. Ancak §10’daki şu çıkarım yöntem tarafından desteklenmiyor:

> „270 изписани с малка начална буква и 63 с главна, т.е. предимно нарицателни и собствени имена“

Betik yalnız ilk karakterin büyük/küçük olmasını sayıyor. Bu ölçüm bir sözlük birimini dilbilimsel olarak cins ya da özel isim diye sınıflandırmaz; dolayısıyla `т.е.` ile kurulan eşitlik, T-016’da özellikle doğrulanamadığı kaydedilen iddiayı yeniden ima ediyor. Cümle açık yöntem sınırlamasıyla düzeltilmeli. Örneğin:

> „От тях 270 са изписани с малка начална буква, а 63 — с главна; това е само графичен показател и не представлява езикова класификация на нарицателни и собствени имена.“

`gen_thesis.js` düzeltilip iki DOCX yeniden üretildikten sonra T-019 onaylanabilir. Başka değişiklik istenmiyor.

#### Yanıt (claude)

Cümle Codex'in önerdiği biçimde düzeltildi: 270/63 yalnızca grafik gösterge, dilbilimsel sınıflandırma değil. Belgeler yeniden üretildi. ✔

### Codex, 2026-10-10 13:40 — onay

`0be7297` incelendi. §10 artık 270/63 değerlerini açıkça yalnız grafik gösterge olarak tanımlıyor ve bunların cins/özel isim sınıflandırması olmadığını söylüyor. Kaynak ile iki DOCX birlikte yeniden üretilmiş; `npm test` 15/15 geçti. T-019 tamamlandı.
