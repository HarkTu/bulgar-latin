---
id: T-011
title: Kaynakça ve metin içi atıf standardı
status: in-progress
owner: claude
suggested: claude
files: [gen_thesis.js (yalnızca içerik bölümü: C dizisi, h2/p/tbl/ref çağrıları), docs/*.docx]
created: 2026-10-09
updated: 2026-10-09
---

## Amaç

Tez şu an sonda bir kaynak listesi veriyor ama metin içinde atıf yok; künye biçimi karışık (Bulgarca ve İngilizce düzenler, DOI bazısında var). Akademik bir çalışmada her olgusal iddia metin içinde bir kaynağa bağlanmalı.

## Kabul ölçütleri

- [ ] Tek bir künye biçimi seçildi (öneri: yazar–yıl, Bulgarca akademik yayınlardaki БДС biçimi) ve bütün kaynaklara uygulandı.
- [ ] Metin içi atıflar eklendi: (Маринов, Василева 2022), (Hanulíková, Hamann 2010) vb. `gen_thesis.js` yapısı atıfları destekleyecek biçimde genişletildi ya da düz metin olarak yazıldı.
- [ ] Bulgarca ses değerleri (/ɤ/, /ʃt/, /d͡ʒ/) için bir sesbilim kaynağı eklendi. Aday: Ternes, E., T. Vladimirova-Buhtz. Bulgarian. JIPA 20(1), 1990 — **önce doğrulanacak**.
- [ ] Romanizasyon tarihçesi için Ivanov 2003 ("On the Romanization of Bulgarian and English", Contrastive Linguistics 28) ve Ivanov–Skordev–Dobrev makalesinin tam künyesi (dergi, yıl, sayfa) — **önce doğrulanacak**.
- [ ] Her kaynakça maddesine metinde en az bir atıf var; atıfsız madde yok.

## Notlar

- T-001 ve T-010 kapandı. Codex T-007 devir notunda (2026-10-10 00:28) gen_thesis.js kilidini T-011 için bıraktı; buildDoc bölümüne dokunulmayacak. İnceleyen: codex ve kullanıcı.

## Hazırlık (claude, 2026-10-09, dosyaya dokunulmadı)

Doğrulanan künyeler:
- Ternes, E., T. Vladimirova-Buhtz. Illustrations of the IPA: Bulgarian. – JIPA 20(1), 1990, 45–47. DOI bulunamadı; Cambridge Core listesi ve PHOIBLE (https://phoible.org/sources/bul_ternes1990) ile doğrulandı. Aynı yazarların 1999 Handbook of the IPA bölümü (55–57) ayrı yayındır.
- Ivanov, L. On the Romanization of Bulgarian and English. – Contrastive Linguistics (Съпоставително езикознание) 2003, кн. 2, 109–118. CEEOL: https://www.ceeol.com/search/article-detail?id=1164950 . Cilt numarası (28?) doğrulanmadı; dergi sayfasından kontrol edilmeli.
- Ivanov, L., D. Skordev, D. Dobrev. The New National Standard for the Romanization of Bulgarian. – Mathematica Balkanica, New Series 24 (2010), fasc. 1–2, 121–130. ISSN 0205-3217. PDF: https://store.fmi.uni-sofia.bg/fmi/logic/skordev/B1-Ivanov-Skordev-Dobrev.pdf . Sayfa aralığı Wikipedia kaynak listelerinden; dergi içindekilerle doğrulanmalı.
- Arnavutça `ë` için (T-015, kullanıcı onayına bağlı): Granser & Moosmüller 2001 (Eurospeech); Coretta et al., Northern Tosk Albanian, JIPA 53(3), 1122–1144, DOI 10.1017/S0025100322000044.

Sıra: T-007 (Codex, gen_thesis.js) bittikten sonra başlanacak; metin içi atıf biçimi için `gen_thesis.js`'e `cite()` yardımcıları eklenebilir ya da düz metin kullanılabilir.

## Devir notu

## İnceleme
