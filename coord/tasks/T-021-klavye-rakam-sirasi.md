---
id: T-021
title: Klavye: rakam sırasından harfi kaldır, č → AltGr+C
status: review
owner: codex
suggested: codex
files: [keyboard/bulgar-latin-bgph.klc, README.md]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı (D-026): rakam sırasında harf istenmiyor. `bulgar-latin-bgph.klc` içinde `29 OEM_3` tuşu şu an `č/Č` (fonetik düzendeki ч konumu). Bu tuş ABD düzenindeki gibi `` ` `` ve `~` olacak; `č/Č`, `ц`'nin tuşu olan C'nin AltGr katmanına taşınacak: `AltGr+C → č`, `AltGr+Shift+C → Č`.

## Kabul ölçütleri

- [x] `29 OEM_3`: taban `0060`, Shift `007e`; AltGr sütunları `-1`.
- [x] `2e C`: taban `c/C`, AltGr `010d/010c`.
- [ ] Başka tuş değişmedi; `kbdutool -v -u -s` hatasız; MSKLC arayüzü dosyayı açıyor (Claude doğrular).
- [x] README tuş tablosu ve gerekçe güncellendi (`č`: `AltGr+C`, ц ile aynı tuş ailesi).

## Notlar

- İnceleyen: claude. Türkçe Q alternatif dosyasına dokunulmaz (orada rakam sırasında harf yok).

## Devir notu

D-026 uygulandı: `OEM_3` yeniden `` ` / ~ ``; `č/Č` artık `AltGr+C / AltGr+Shift+C`. Diğer KLC satırları ve Türkçe Q alternatifi değiştirilmedi. `kbdutool` yalnız önceki beklenen ď yinelenme uyarılarını verdi; `npm test` 15/15. MSKLC arayüz doğrulaması Claude'a kaldı.
