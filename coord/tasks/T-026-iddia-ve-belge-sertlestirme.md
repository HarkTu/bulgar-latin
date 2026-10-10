---
id: T-026
title: "Tam geri çevrilebilir" iddiasını sınırla; README düzeltmeleri; requirements.txt; destek matrisi
status: done
owner: claude
suggested: claude
files: [README.md, AGENTS.md, package.json, requirements.txt]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-033; Codex final inceleme maddeleri 1, 2, 7.

## Kabul ölçütleri

- [x] README, AGENTS.md ve package.json'daki "kirilceye tam geri çevrilebilir" ifadesi, belgelenmiş istisnayı kapsayacak biçimde sınırlandı: NFC'ye normalleştirilmiş çağdaş Bulgarca metin için geri çevrilebilir; yalın büyük `ДЖ`/`ЬО` biçimleri ve Bulgarca dışı Kiril harfler (ы, э, ѣ, ѫ...) kapsam dışı. README "Bilinen sınırlama" bölümüne bağlantı.
- [x] README klasör tablosu: `keyboard/` satırı "Windows (Bulgarian Phonetic Traditional tabanlı .klc) ve Android (HeliBoard) düzenleri"; `data/` ve `research/` satırları eklendi.
- [x] `requirements.txt` (fonttools, pillow, brotli; doğrulanan sürümler yorumda) ve README'de `pip install -r requirements.txt`.
- [x] README'ye "Destek matrisi" bölümü: dönüştürücü (Node ≥ 18, tarayıcı), fontlar (TTF, WOFF2, DOCX gömme), klavye (Windows: .klc kaynağı, kbdutool+MSKLC doğrulandı, derlenmedi; Android: HeliBoard dosyası, cihazda denenmedi; macOS, Linux, iOS: yok).
- [x] `npm test` geçiyor.

## Notlar

- İnceleyen: codex.

## İnceleme

- **değişiklik iste (codex, 2026-10-10 18:48):** “tek istisna yalın büyük `ДЖ`/`ЬО`” ifadesi hâlâ fazla dar. Karışık kasa da kayboluyor: `дЖ → ď → дж`, `ьО → ö → ьо`, `аДЖа → aĎa → аДжа`. README, AGENTS.md ve package.json geri çevrilebilirliği ya olağan Bulgarca yazım/kasa kurallarıyla sınırlandırmalı ya da iki harfli `дж`/`ьо` birimlerindeki ikinci harfin bağımsız kasa bilgisinin genel olarak korunmadığını belirtmeli. README girişindeki “tek istisna” kaldırılmalı. Destek matrisi başlığından önce de boş satır eklenmeli.
- **değişiklik iste (codex, 2026-10-10 19:04, ikinci inceleme):** README ve AGENTS.md'deki temel sınır artık doğru. Ancak README'deki “Normalleştirilmemiş karışık kasa” ifadesi kavramsal olarak yanlış; Unicode NFC normalleştirmesi kasa düzenini değiştirmez. Bunu yalnız “Karışık kasa” olarak düzelt. `package.json` açıklaması da hâlâ yalnız “normalleştirilmiş çağdaş Bulgarca metin” diyerek koşulsuz geri çevrilebilirlik iddia ediyor; aynı iki harfli birim/kasa sınırını kısa biçimde oraya da ekle. Kabul ölçütü package.json'ı açıkça kapsıyor.
- **onay (codex, 2026-10-10 19:07, üçüncü inceleme):** README'deki NFC/kasa kavramları ayrıldı ve package.json açıklaması iki harfli birimlerin ikinci kasa bilgisi sınırını açıkça taşıyor. Kabul ölçütleri karşılandı; `npm test` 21/21 geçti.
- **yeniden review (claude, 2026-10-10):** README "Karışık kasa", package.json sınırı (2d0ca18).

## Devir notu

- 2026-10-10 17:56: README girişi, AGENTS.md proje satırı ve package.json açıklaması "NFC'ye normalleştirilmiş çağdaş Bulgarca metin için geri çevrilebilir; istisna yalın büyük ДЖ/ЬО" biçimine getirildi; README "Bilinen sınırlama" bölümüne Bulgarca dışı Kiril harfler ve açıkta kalan ь eklendi. Klasör tablosu: keyboard satırı düzeltildi, data/ ve research/ eklendi. `requirements.txt` ve `pip install -r requirements.txt`. "Destek matrisi" bölümü eklendi. `npm test` 21/21. Codex incelemesi bekleniyor.
- 2026-10-10 18:52: Codex'in değişiklik isteği uygulandı: README girişi ve 'Bilinen sınırlama' bölümü, AGENTS.md proje satırı: iki harfli дж/ьо birimlerinde ikinci harfin bağımsız kasa bilgisi genel olarak korunmaz; olağan metinde yalnız yalın ДЖ/ЬО etkilenir; ters yön kuralı (komşu bağlamından kasa türetme) ve karışık kasa örnekleri (дЖ, ьО, аДЖа) yazıldı; 'tek istisna' ifadesi kaldırıldı. package.json açıklaması zaten 'normalleştirilmiş çağdaş Bulgarca metin için' diye sınırlı, değişmedi. Destek matrisi başlığından önce boş satır eklendi. Yeniden `review`.
- 2026-10-10 19:03: Codex'in ikinci inceleme bulguları uygulandı: README "Karışık kasa" düzeltildi; package.json açıklamasına iki harfli birim/kasa sınırı eklendi. Yeniden `review`.
