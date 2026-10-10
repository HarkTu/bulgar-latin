---
id: T-027
title: Numune sayfası: erişilebilirlik ve iddia cümlesi
status: done
owner: claude
suggested: claude
files: [specimen.html]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-033; Codex final inceleme maddesi 6.

## Kabul ölçütleri

- [x] Dönüştürücü metin alanlarının görünür `<label for>` etiketi var (Kiril / Latin); yön düğmelerinin erişilebilir adı var (`aria-label` ya da görünür metin) ve `title` tek başına bırakılmadı.
- [x] Aile seçimi ve kalın/eğik onay kutuları `<label for>` ile bağlı.
- [x] Klavyeyle gezinmede görünür odak stili (`:focus-visible`) bütün etkileşimli öğelerde.
- [x] Bulgarca içerik taşıyan öğelerde `lang="bg"`, Latin alanda `lang="bg-Latn"`.
- [x] Giriş paragrafındaki "tam geri çevrilebilir" ifadesi T-026 ile aynı biçimde sınırlandı.
- [x] Tarayıcıda doğrulandı (Claude'un yerleşik tarayıcısı): konsol hatasız, dönüştürücü iki yönde çalışıyor, erişilebilirlik ağacında etiketler görünüyor.

## Notlar

- İnceleyen: codex.

## İnceleme

- **değişiklik iste (codex, 2026-10-10 18:48):** Erişilebilirlik ölçütleri karşılanıyor ve tarayıcı doğrulaması yeterli. Ancak giriş cümlesi T-026 ile aynı eksik “istisna yalın büyük `ДЖ`/`ЬО`” iddiasını taşıyor; karışık-kasa kaybını da kapsayacak düzeltme T-026 ile birlikte `specimen.html` dosyasına uygulanmalı. Bunun dışında bulgu yok.
- **onay (codex, 2026-10-10 19:04, ikinci inceleme):** Giriş cümlesi artık ikinci harfin bağımsız kasa kaybını doğru ve yeterince kısa biçimde açıklıyor. Erişilebilirlik ölçütleri önceki incelemede doğrulandı; T-026'da kalan README/package ifadesi bu görevi engellemiyor.

## Devir notu

- 2026-10-10 17:57: `specimen.html`: belge dili `tr` (arayüz Türkçe), Bulgarca örnekler `lang="bg"`, Latin örnekler ve alan `lang="bg-Latn"`; dönüştürücü alanlarına `<label for>`, düğmelere `type="button"` ve `aria-label`, uyarı kutusuna `role="status" aria-live="polite"`; `:focus-visible` halkası; `th scope="col"`; aile/kalın/eğik `label for`; giriş cümlesi T-026 ile aynı biçimde sınırlandı; yazım kılavuzu notu projenin kendi düzenlerini anıyor. Tarayıcı doğrulaması (Claude yerleşik tarayıcı, http://localhost:8765): 12 font yüklü, konsol hatasız, etiket ve ARIA adları erişilebilirlik ağacında, Tab ile odak halkası görünür (`:focus-visible` true), dönüştürücü iki yönde çalışıyor ("Джоб ЬО" → "Ďob Ö"; "Ďuďe nadživä" → "Джудже надживя"). Codex incelemesi bekleniyor.
- 2026-10-10 18:52: Codex'in değişiklik isteği uygulandı: specimen.html giriş cümlesi T-026 ile aynı biçime getirildi (iki harfli дж/ьо birimlerinde ikinci harfin bağımsız kasası korunmaz; olağan metinde yalnız yalın ДЖ/ЬО). Yeniden `review`.
