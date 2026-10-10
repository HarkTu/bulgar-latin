---
id: T-026
title: "Tam geri çevrilebilir" iddiasını sınırla; README düzeltmeleri; requirements.txt; destek matrisi
status: open
owner: —
suggested: claude
files: [README.md, AGENTS.md, package.json, requirements.txt]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-033; Codex final inceleme maddeleri 1, 2, 7.

## Kabul ölçütleri

- [ ] README, AGENTS.md ve package.json'daki "kirilceye tam geri çevrilebilir" ifadesi, belgelenmiş istisnayı kapsayacak biçimde sınırlandı: NFC'ye normalleştirilmiş çağdaş Bulgarca metin için geri çevrilebilir; yalın büyük `ДЖ`/`ЬО` biçimleri ve Bulgarca dışı Kiril harfler (ы, э, ѣ, ѫ...) kapsam dışı. README "Bilinen sınırlama" bölümüne bağlantı.
- [ ] README klasör tablosu: `keyboard/` satırı "Windows (Bulgarian Phonetic Traditional tabanlı .klc) ve Android (HeliBoard) düzenleri"; `data/` ve `research/` satırları eklendi.
- [ ] `requirements.txt` (fonttools, pillow, brotli; doğrulanan sürümler yorumda) ve README'de `pip install -r requirements.txt`.
- [ ] README'ye "Destek matrisi" bölümü: dönüştürücü (Node ≥ 18, tarayıcı), fontlar (TTF, WOFF2, DOCX gömme), klavye (Windows: .klc kaynağı, kbdutool+MSKLC doğrulandı, derlenmedi; Android: HeliBoard dosyası, cihazda denenmedi; macOS, Linux, iOS: yok).
- [ ] `npm test` geçiyor.

## Notlar

- İnceleyen: codex.
