---
id: T-001
title: Tezde doğrulanamayan iddiaları kontrol et
status: review
owner: claude
suggested: claude
files: [gen_thesis.js, docs/*.docx, research/font_coverage.py]
created: 2026-10-09
updated: 2026-10-09
---

## Amaç

Önceki oturumlarda teze giren bazı iddialar kaynakla doğrulanamadı. D-011 gereği bunlar ya doğrulanmalı ya da tezde açıkça nitelenmeli.

## Kabul ölçütleri

- [x] Aşağıdaki her madde için ya bir kaynak ya da "doğrulanamadı" notu var.
- [x] Yanlış çıkan iddialar `gen_thesis.js` içinde düzeltildi ve belgeler yeniden üretildi.
- [x] Kullanıcının yazdığı 1945 paragrafındaki değişiklikler kullanıcıya ayrıca bildirildi (devir notu ve sohbet).
- [x] Görev `review` durumuna alındı. İnceleyen kullanıcıdır.

## Bulgular

| No | İddia | Sonuç | Kaynak | Tezde yapılan |
|---|---|---|---|---|
| 1 | 78 238 birimlik korpus, 333 `ь` | **Doğrulanamadı.** Web'de böyle bir sayı yok; kullanıcının kendi sayımı olmalı. | — | Metin değişmedi. Kaynak kullanıcıdan bekleniyor (T-012). |
| 2 | 1945 reformu, 27 Şubat, наредба-закон | **Düzeltildi.** Kararname Bakanlar Kurulu'nca 12 Şubat 1945'te kabul edildi, ДВ бр. 47'de 27 Şubat 1945'te yayımlandı. | BTA takvimi; Маринов & Василева 2022, БЕЛ 64(5), DOI 10.53656/bel2022-5-1VK | İki tarih ve gazete sayısı yazıldı. Girişimci Vladimir Georgiev eklendi (BTA). |
| 3 | "Sovyet dil politikasının güçlü etkisiyle" | **Kaynak bulunamadı.** Hiçbir akademik kaynak bu ifadeyi desteklemiyor. Doğrulanabilen olgular: Vatan Cephesi hükûmeti, Georgiev'in girişimi, Omarçevski reformunun (1921–23) geri getirilmesi, Rus 1917–18 reformuyla paralellik (ят ve son ъ). | BTA; bg Wikipedia (Омарчевски); en Wikipedia (Reforms of Bulgarian orthography) | Olgular yazıldı; "Sovyet baskısı" iddiası tartışmalı ve tezin kapsamı dışı diye nitelendi. **Kullanıcı onayı bekliyor.** |
| 4 | Закон за транслитерацията, ДВ бр. 19, 13.03.2009 | **Doğrulandı.** | bg Wikipedia (Обтекаема система), kaynak 16 | "задължителна" ifadesi "официална и задължителна за държавните органи" olarak daraltıldı. |
| 5 | Banat `ъ` yazımı: `a` mı `â` mı? | **Netleştirildi.** Modern normda `a` = /ɤ/ (`Baštá náš` = `Бъшта наш`), `á` = vurgulu tam /a/. Rill'in 1866 başlığında `â` var; modern yazım `Balgarskutu pravupisanji`. | en Wikipedia (Lord's Prayer örneği), bg Wikipedia (alfabe tablosu) | "граматиката" → "правописното ръководство"; tablo notu ve 5(a) düzeltildi; modern başlık eklendi. Birincil kaynak için T-010. |
| 6 | Daničić 1878, Broz 1892 | **Büyük ölçüde doğrulandı.** `đ` Daničić'e ait, Hırvat okullarında 1892'de resmî; `ģ ļ ń` önerisi Gaj alfabesi makalesinde. Yıl kaynaklarda 1878 (Đ maddesi) ile 1880 (Rječnik 1. cilt) arasında değişiyor. | en Wikipedia (Đ; Gaj's Latin alphabet) | Metinde 1878 kaldı. Kaynakçadaki uydurma biçimli madde, gerçek eser künyesiyle değiştirildi: Rječnik I, JAZU 1880–1882; Broz 1892. |
| 7 | Hanulíková & Hamann 2010, JIPA 40(3), 373–378 | **Doğrulandı.** | Cambridge; PHOIBLE | DOI eklendi: 10.1017/S0025100310000162 |

## Ek bulgular (görev sırasında)

- **`павильон` Bulgarca değil.** Bulgarcası `павилион`. Bu örneği önceki oturumda ben eklemiştim. `батальон` ile değiştirildi; `бульон`, `медальон`, `батальон` Bulgarca sözlükte doğrulandı (rechnik.chitanka.info). "Rusça aracılığıyla girdi" iddiası sözlükte etimolojiyle desteklenmediği için "runça yazım modelini izliyor, Rus aracılığına işaret ediyor" diye yumuşatıldı.
- **Codex denetimi, madde 1 ve 2 (18:38 günlük girdisi):** "Биективна" ifadesi "обратима" ile değiştirildi; geri çevrilebilirliğin doğru yazılmış Latin metin için geçerli olduğu ve tamamı büyük harfli iki harfli sözcüklerde (`ДЖ`, `ЬО`) harf büyüklüğünün korunamadığı tezin 12. bölümüne yazıldı.
- **Codex madde 9:** Font ölçümü yeniden üretilebilir hâle getirildi: `research/font_coverage.py`. Tezdeki "стандартна инсталация" ifadesi "Windows 10 + Office kurulu tek makine" olarak düzeltildi.
- **"Единствената системна непоследователност"** abartılıydı (`дз` digrafı da var); "най-забележимата" yapıldı.

## Devir notu

- Değişen dosyalar: `gen_thesis.js` (12 düzeltme), `docs/*.docx` (yeniden üretildi), `research/font_coverage.py` (yeni).
- Doğrulama: `npm test` 11/11. Codex'in gidiş-dönüş testi ilk denemede `ДЖ`/`ЬО` örneklerini yakaladı; tez cümlesi çıplak örnek içermeyecek biçimde yeniden yazıldı.
- **Kullanıcının karar vermesi gerekenler** (T-012): korpus kaynağı; Sovyet etkisi cümlesinin yumuşatılmış hâli; Banat bölümünün Wikipedia'ya dayanması (T-010 ile giderilecek).
- Riskler: Daničić yılı (1878/1880) kaynaklar arasında farklı; Banat bölümü hâlâ ansiklopedik kaynaklara dayanıyor.

## İnceleme

İnceleyen: kullanıcı. Özellikle 1. bölümdeki 1945 paragrafının yeni hâli ve 12. bölümdeki geri çevrilebilirlik ifadesi onaylanmalı.
