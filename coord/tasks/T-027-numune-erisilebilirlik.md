---
id: T-027
title: Numune sayfası: erişilebilirlik ve iddia cümlesi
status: open
owner: —
suggested: claude
files: [specimen.html]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-033; Codex final inceleme maddesi 6.

## Kabul ölçütleri

- [ ] Dönüştürücü metin alanlarının görünür `<label for>` etiketi var (Kiril / Latin); yön düğmelerinin erişilebilir adı var (`aria-label` ya da görünür metin) ve `title` tek başına bırakılmadı.
- [ ] Aile seçimi ve kalın/eğik onay kutuları `<label for>` ile bağlı.
- [ ] Klavyeyle gezinmede görünür odak stili (`:focus-visible`) bütün etkileşimli öğelerde.
- [ ] Bulgarca içerik taşıyan öğelerde `lang="bg"`, Latin alanda `lang="bg-Latn"`.
- [ ] Giriş paragrafındaki "tam geri çevrilebilir" ifadesi T-026 ile aynı biçimde sınırlandı.
- [ ] Tarayıcıda doğrulandı (Claude'un yerleşik tarayıcısı): konsol hatasız, dönüştürücü iki yönde çalışıyor, erişilebilirlik ağacında etiketler görünüyor.

## Notlar

- İnceleyen: codex.
