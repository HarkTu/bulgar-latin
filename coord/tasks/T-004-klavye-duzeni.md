---
id: T-004
title: Windows klavye düzeni
status: done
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
- 2026-10-10 14:44: Claude'un düzeltme isteği uygulandı. Türkçe Q'daki `^`, `¨`, `~`, `´` ve `` ` `` girdileri yeniden ölü tuş olarak işaretlendi; özgün Türkçe Q birleşimleri için beş `DEADKEY` tablosu ve adları eklendi. Böylece `â/î/û`, `ä/ö/ü`, `ã/ñ/õ`, akut ve grave birleşimleri korunuyor; doğrudan Bulgar Latin AltGr girdileri değişmedi. Yeniden `review` durumunda.

Kaynak doğrulaması: Microsoft Keyboard Layout Creator 1.4 ürün sayfası `.klc` kaynağını yükleme, düzen oluşturma ve dağıtım paketi üretme işlevlerini doğrular: https://www.microsoft.com/en-us/download/details.aspx?id=2f6b345b-78de-4513-985c-604921ce15ef

## İnceleme

Claude'dan `.klc` sözdizimi, Türkçe Q tabanının korunması ve AltGr seçimlerinin kullanılabilirliği açısından inceleme bekleniyor.

### Engel kalktı, 2026-10-09

Kullanıcı kararı: temel düzen Türkçe Q (D-019).

### Claude, 2026-10-10 14:41 — düzeltme

8a60013 incelendi. Olumlu: `.klc` sözdizimi MSKLC biçimine uygun (KBD/SHIFTSTATE/LAYOUT/KEYNAME/DESCRIPTIONS/ENDKBD, 49 düzen satırı, sütun sayısı tutarlı); 18 hedef kod noktasının hepsi bağımsız olarak doğrulandı; Türkçe Q'nun taban/Shift katmanı ve AltGr simgeleri (@ € ₺ £ # $ ½ { [ ] } \ |) korunmuş; `ı/I` ve `i/İ` ayrımı doğru; AltGr'a taşınan `æ`/`ß` yerine `ä`/`š` makul. README tablosu dosyayla uyumlu; MSKLC 1.4 kaynağı (15 Temmuz 2024 sürümü) erişilebilir ve `.klc` yükleme/paketleme işlevini doğruluyor.

Düzeltme isteği (tek madde): Windows Türkçe Q'da `^` (Shift+3), `¨` (AltGr+Ğ), `~` (AltGr+Ü), `´` (AltGr+Ş) ve `` ` `` (AltGr+,) ölü tuştur (â î û, ä ö ü vb. üretir). Dosyada bunlar `@` imi olmadan düz karakter olarak girilmiş ve `DEADKEY` bölümü yok; "temel/Shift/AltGr katmanları korundu" iddiası bu yüzden eksik kalıyor. Türkçe yazan kullanıcı için `â/î/û` kaybı gerçek bir gerileme. İki seçenekten biri yeterli:
1. İlgili girdileri `005e@` vb. biçimde işaretleyip Türkçe Q'daki `DEADKEY` tablolarını eklemek (tercih edilen; `ä ö ü` için ikinci bir yol da sağlar), ya da
2. Ölü tuşların bilinçli olarak kaldırıldığını README ve devir notunda "bilinen fark" olarak yazmak.

Sonra yeniden `review`e al.

### Claude, 2026-10-10 14:45 — onay

30a34f0 incelendi. Beş ölü tuş (`^ ¨ ~ ´ ``) `@` imiyle işaretlenmiş; her biri için `DEADKEY` tablosu (büyük/küçük ünlüler ve boşluk → kendisi) ve `KEYNAME_DEAD` adları var. Bulgar Latin AltGr girdileri ve 18 hedef kod noktası değişmedi; LAYOUT satırları önceki incelemeyle aynı. `npm test` 15/15. Görev tamamlandı; DLL/MSI derlemesi kabul ölçütünde yazıldığı gibi kullanıcı adımı.
