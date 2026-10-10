---
id: T-004
title: Windows klavye düzeni
status: review
owner: codex
suggested: codex
files: [keyboard/*, README.md]
created: 2026-10-09
updated: 2026-10-10
---

## Amaç

Bugün hiçbir hazır klavye düzeni alfabenin 31 harfinin hepsini vermiyor. Microsoft Keyboard Layout Creator (MSKLC) ile derlenebilen bir `.klc` kaynak dosyası, alfabeyi gerçekten yazılabilir kılar.

## Kabul ölçütleri

- [x] `keyboard/` altında bir `.klc` kaynak dosyası var. `ď č š ž ş ä ö ü ì` ve büyük harfleri tek tuşla ya da ölü tuşla yazılabiliyor.
- [x] Tuş yerleşimi bir tablo olarak README'ye eklendi.
- [x] Derleme ve kurulum adımları yazıldı. Derlemeyi kullanıcı MSKLC ile yapar.

## Engel

Temel düzen kullanıcının kararı: ABD QWERTY mi, Türkçe Q mu, Bulgarca fonetik mi?

## Devir notu

- 2026-10-10 14:42: Codex görevi üstlendi. D-019 gereği temel Türkçe Q olacak. Önce MSKLC `.klc` biçimi ve Türkçe Q tuş tablosu doğrulanacak; ardından dokuz ek harf ile büyük harf erişimi ve kurulum belgeleri hazırlanacak.
- 2026-10-10 14:51: `keyboard/bulgar-latin-trq.klc` oluşturuldu. Windows'un yerleşik `0000041F` Türkçe Q düzeni sistem API'siyle çıkarılarak temel/Shift/AltGr katmanları korundu. `ä č ď ì š ž` ve büyükleri AltGr katmanına; `ş ö ü` ve büyükleri Türkçe Q'daki doğrudan tuşlarına yerleştirildi. README'ye tuş tablosu ile MSKLC doğrulama, derleme ve kurulum adımları eklendi. 18 hedef Unicode kod noktası ve 110 KLC satırı otomatik denetlendi; `npm test` 15/15 geçti. Bu makinede MSKLC/kbdutool kurulu olmadığından gerçek DLL/MSI derlemesi, kabul ölçütünde belirtildiği gibi kullanıcı adımıdır.

Kaynak doğrulaması: Microsoft Keyboard Layout Creator 1.4 ürün sayfası `.klc` kaynağını yükleme, düzen oluşturma ve dağıtım paketi üretme işlevlerini doğrular: https://www.microsoft.com/en-us/download/details.aspx?id=2f6b345b-78de-4513-985c-604921ce15ef

## İnceleme

Claude'dan `.klc` sözdizimi, Türkçe Q tabanının korunması ve AltGr seçimlerinin kullanılabilirliği açısından inceleme bekleniyor.

### Engel kalktı, 2026-10-09

Kullanıcı kararı: temel düzen Türkçe Q (D-019).
