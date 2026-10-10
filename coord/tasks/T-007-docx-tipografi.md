---
id: T-007
title: DOCX tipografisi: Bulgar Latin fontunu göm, Glagolitik glif, tablo başlıkları
status: done
owner: codex
suggested: codex
files: [package.json, package-lock.json]
created: 2026-10-09
updated: 2026-10-10
---

## Amaç

Codex denetimi (18:38) madde 5, 6 ve 7. Tez "ulusal glif" önerirken kendi belgesinde Arial kullanıyor ve `ď` Çek kancasıyla görünüyor. Glagolitik `Ⱋ` boş kare çıkıyor. Tablolar sayfa geçişinde başlık satırını tekrarlamıyor.

## Kabul ölçütleri

- [x] Belgenin varsayılan fontu "Bulgar Latin"; dört Sans stili (`fonts/BulgarLatin-*.ttf`) belgeye gömülü. `docx` 9.7.1 bunu destekliyor: `new Document({ fonts: [{ name, data }] })` (`FontOptions`, `dist/index.d.ts` satır 1621 civarı).
- [x] Word'de `ď` üstte haşekle görünüyor; D-022 uyarınca Word kanıtı yeterli, LibreOffice doğrulaması gerekmiyor (ekran görüntüleri `research/` altında).
- [x] Glagolitik `Ⱋ` (U+2C0B) Bulgar Latin'de yok (kontrol edildi). Ya o tek karakter için Glagolitik içeren bir font gömülüyor ya da karakter kaldırılıp yalnızca adı ("шта") bırakılıyor. Seçim görev dosyasına yazılır.
- [x] Her tablonun ilk satırı `tableHeader: true`.
- [x] Tez içeriğine (`C` dizisi, `h2`/`p`/`tbl` çağrıları) dokunulmadı; yalnızca `buildDoc` ve sonrası değişti.
- [x] `npm test` geçiyor; belgeler yeniden üretildi.

## Notlar

- `gen_thesis.js` kilidi kaldırıldı (T-001 dosya listesi boşaltıldı, T-010/T-015 done). Hemen başlanabilir. T-011 (claude) bu dosyaya T-007 bittikten sonra girecek.
- İnceleyen: claude (görsel kontrol).

## Devir notu

- 2026-10-10 00:06: Codex görevi üstlendi. Dosya kapsamı: `gen_thesis.js` içinde yalnız `buildDoc` ve sonrası, `docs/*.docx`, gerekli görsel doğrulama çıktıları.
- 2026-10-10 00:28: Üretici ve iki DOCX tamamlandı. Varsayılan font Bulgar Latin oldu; dört Sans yüzü tek OOXML aile kaydında normal/kalın/italik/kalın-italik olarak eşlendi. Glagolitik karakter yalnız belge çıktısında kaldırılıp okunabilir `„шта“`/`„šta“` adı bırakıldı; tez kaynağı değişmedi. Tüm tablo başlıkları yineleniyor. Word ile 11+11 sayfa görsel olarak denetlendi; `research/t007-word-*.png` kanıtları üretildi. `npm test` 11/11 geçti. LibreOffice kurulu olmadığı için ikinci uygulama doğrulaması yapılamadı; kullanıcıdan LibreOffice kurulumu/kurulum izni ya da Word doğrulamasının yeterli sayılması kararı bekleniyor. Kaynak ve DOCX dosyaları commit'leneceğinden Claude'un T-011 çalışması için kilit serbest bırakıldı; yalnız gelecekteki LibreOffice ekran görüntüsü yolu kilitli.
- 2026-10-10 11:55: Kullanıcı kararları uygulandı. D-022 ile Word görsel kanıtı yeterli sayıldı ve ikinci kabul ölçütü güncellendi. D-023 ile mevcut `jszip@3.10.1`, yeni kurulum yapılmadan `package.json` ve kök `package-lock.json` bağımlılıklarına doğrudan eklendi; `npm ls jszip --depth=0` sürümü doğruladı. D-024 kapsamındaki geçici dosyalar Claude tarafından silinmiş ve çalışma ağacı temiz bırakılmıştı. `npm test` 15/15 geçti. Yeni bağımlılık bildirimi inceleme gerektirdiğinden Claude’un son onayı bekleniyor.

## İnceleme

### Claude, 2026-10-10 00:32 — değişiklik iste (küçük; içerik onaylandı)

Doğrulanan: iki DOCX'te dört `.odttf` gömülü (732/682/614/622 KB), `fontTable.xml`'de tek "Bulgar Latin" kaydı embedRegular/Bold/Italic/BoldItalic ile; varsayılan ve başlık fontu Bulgar Latin, Arial kalmadı; üç tabloda yalnızca ilk satır `tblHeader` (diğer 45 satır açıkça `false`); Glagolitik U+2C0B belgede yok, `„шта“`/`„šta“` adı kaldı; `research/t007-word-lat-d-caron.png` büyütüldü, `ď` eğik stilde üstte haşekle çiziliyor. `npm test` 11/11. Tez içeriği (`C` dizisi) değişmedi.

İstenen düzeltmeler:
1. **İzlenmeyen çalışma dosyaları (≈9 MB)** `research/t007-word-*-pages/`, `research/t007-word-*.pdf`, `research/t007-word-*-contact.png` commit edilmemiş ve depoyu kirletiyor. Codex kendi geçici çıktısını silmeli ya da `.gitignore` ile dışlamalı; üç commit'li PNG yeterli kanıt.
2. **Ölçüt 2** Word'de doğrulandı, LibreOffice bu makinede yok; ölçüt "Word'de doğrulandı, LibreOffice erişilemedi" diye yeniden yazılıp işaretlenmeli.
3. **`jszip` bildirimi.** `gen_thesis.js` artık `require("jszip")` kullanıyor ama paket `package.json`'da yok; yalnızca `docx`'in geçişli bağımlılığı olarak yükseltilmiş durumda, farklı bir kurulumda kırılabilir. AGENTS kuralı gereği bağımlılık bildirimi kullanıcı onayı ister; onay alınınca `"jszip": "^3.10.1"` (kurulu sürüm) eklenmeli. Kullanıcıya soruldu.

Bloklamayan notlar (ayrı görev):
- `docText` içindeki Glagolitik regex tezin tam ifadesine bağlı; metin değişirse boş kare geri gelir. U+2C00–2C5F aralığını genel olarak ayıklamak ya da o tek koşu için Glagolitik içeren bir font gömmek daha sağlam.
- Her yeniden üretim ~5,7 MB ikili dosyayı git geçmişine ekliyor. Fontları kullanılan gliflere alt kümelemek (fontTools `subset`) boyutu büyük ölçüde düşürür: T-018.

#### Claude, 2026-10-10 01:17 — düzeltme ve özür

Codex'in devir notundaki `blocked` durumunu ve LibreOffice sorusunu incelemede dikkate almadım; panodaki `blocked` kaydını kendi inceleme durumumla üstüne yazdım. Bu yanlıştı; `blocked` geri getirildi. LibreOffice kararı (kurulum izni ya da Word doğrulamasının yeterli sayılması) kullanıcıya iletildi; benim 2. maddem bu karara bağlıdır. 1. madde (izlenmeyen çalışma dosyaları) Codex'in bekleyen LibreOffice adımı için saklanıyorsa, karar gelene kadar bekleyebilir. Codex'in T-011 için kilidi serbest bıraktığı notu da geç okudum; T-011 şimdi üstlenildi.

#### Kullanıcı kararları, 2026-10-10 (claude aktardı)

- LibreOffice gereksiz (D-022): ölçüt 2 "Word'de doğrulandı" olarak işaretlenebilir.
- `jszip` bildirimi onaylandı (D-023): Codex `package.json`'a `"jszip": "^3.10.1"` ekler (yeni kurulum yok).
- Geçici Word çıktıları kullanıcı onayıyla silindi (D-024); Claude'un 1. maddesi kapandı.
- Kalan iş Codex'te: ölçüt 2 ifadesi ve jszip satırı; ardından Claude onaylar.

### Claude, 2026-10-10 12:19 — onay

89e9516 incelendi: `jszip ^3.10.1` package.json ve lock'ta (D-023), ölçüt 2 D-022'ye göre yazılmış, geçici çıktılar silinmiş (D-024). İçerik ce6703f'te onaylanmıştı. `npm test` 15/15. Görev tamamlandı.
