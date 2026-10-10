---
id: T-018
title: DOCX boyutu: gömülü fontları kullanılan gliflere alt kümele; Glagolitik ayıklamayı sağlamlaştır
status: in-progress
owner: codex
suggested: codex
files: [gen_thesis.js (yalnızca buildDoc ve sonrası), docs/*.docx]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

T-007 sonrası her DOCX ≈2,8 MB; her yeniden üretim ≈5,7 MB ikili veriyi git geçmişine ekliyor. Gömülü dört yüz, belgede geçen gliflere alt kümelenirse boyut büyük ölçüde düşer. Ayrıca `docText` içindeki Glagolitik ayıklama regex'i tezin tam ifadesine bağlı.

## Kabul ölçütleri

- [ ] Üretim sırasında fontTools `subset` (Python) ya da eşdeğer bir yolla dört yüz, belge metnindeki karakter kümesine alt kümeleniyor; gömülü toplam boyut en az yarıya iniyor. Yöntem ve ölçüm görev dosyasına yazıldı.
- [ ] Glagolitik ayıklama, U+2C00–U+2C5F aralığını genel olarak ele alıyor (ya da o koşu için Glagolitik kapsayan bir font gömülüyor).
- [ ] Word'de `ď`, tablo başlıkları ve kalın/eğik stiller yeniden doğrulandı.
- [ ] `npm test` geçiyor.

## Notlar

- Kapsam daraltıldı (Codex itirazı): alt kümeleme DOCX üretimi sırasında yapılır; `build_fonts.py` ve `fonts/*.ttf` kilitlenmez.

- İnceleyen: claude.

## Devir notu

- 2026-10-10 14:54: Codex görevi üstlendi. T-004 incelemesinin `README.md` kilidi nedeniyle T-003/T-013 beklerken, çakışmayan `gen_thesis.js` buildDoc kapsamında alt kümeleme ve genel Glagolitik ayıklama uygulanacak.

## İnceleme
