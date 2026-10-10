---
id: T-022
title: Android: HeliBoard için Bulgar Latin düzen dosyası
status: in-progress
owner: codex
suggested: codex
files: [keyboard/android/*, README.md]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-028. Android'de Gboard özel düzen kabul etmediği için açık kaynaklı HeliBoard (github.com/Helium314/HeliBoard) hedeflenir. Düzen, Gboard'un Bulgarca (fonetik) dizilimini izler (kullanıcının Gboard ekran görüntüsü; dizilim: Я В Е Р Т Ъ У И О П Ч / А С Д Ф Г Х Й К Л Ш Щ / З Ь Ц Ж Б Н М Ю, ѝ = И uzun basma): her Latin harf, karşılık geldiği Kiril harfin tuşunda.

Satırlar (D-027 ile tutarlı, hiçbir harf uzun basmada değil):

```
ä v e r t y u i o p č
a s d f g h j k l š ş
z ö c ž b n m ü ď
```

`ď` 3. satırın 9. tuşudur (Kiril karşılığı yok). `ì` alfabe dışıdır: `i` tuşunun uzun basma (popup) seçeneği. Rakam sırası HeliBoard ayarından gelir, düzen dosyasına rakam/harf karışımı konmaz.

## Kabul ölçütleri

- [ ] HeliBoard'un güncel özel düzen biçimi (`layouts.md` ya da eşdeğer upstream belge) okunup kaynağı (URL + okunduğu tarih + commit/sürüm) görev dosyasına yazıldı; basit metin ve JSON biçimlerinden hangisi seçildiyse gerekçesi var.
- [ ] `keyboard/android/heliboard/bulgar-latin-bgph.<uzantı>` dosyası yukarıdaki üç satırı veriyor; Shift katmanı büyük harfleri üretiyor (`Ä Č Š Ş Ö Ž Ü Ď`), `ì/Ì` yalnız `i/I` popup'ında.
- [ ] Dosya, upstream depodaki örnek düzenlerle aynı sözdizimi kurallarına göre betikle denetlendi (satır sayısı 3, tuş sayıları 11/11/9, geçersiz karakter yok). Emülatör doğrulaması mümkün değilse açıkça yazıldı.
- [ ] README'ye "Android (HeliBoard)" bölümü: dosyayı telefona kopyalama ve HeliBoard'da "özel düzen ekle" adımları; hangi HeliBoard sürümünde doğrulandığı.
- [ ] `npm test` geçiyor; Windows `.klc` dosyalarına dokunulmadı.

## Notlar

- İnceleyen: claude (biçimi upstream belgeyle ve satırları D-028 ile karşılaştırır).
- Windows ile Android'de ш щ ю ч'nin tuş yerleri farklıdır; bu bilinçlidir, her platform kendi Kiril alışkanlığını korur. README'de bir cümleyle belirt.
