---
id: T-022
title: Android: HeliBoard için Bulgar Latin düzen dosyası
status: done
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

## Upstream biçim kaynağı

- Kaynak: https://github.com/HeliBorg/HeliBoard/blob/main/layouts.md
- Kurulum arayüzü: https://github.com/HeliBorg/HeliBoard/wiki/2.-Layouts
- Okuma tarihi: 2026-10-10
- Doğrulanan sürüm: HeliBoard 4.1 (kararlı sürüm, `9f5bb63`); ayrıca `main`
  dalındaki güncel `layouts.md` denetlendi.
- Seçim: **basit metin biçimi**. Düzen yalnız sabit üç harf satırı ve `i`
  tuşunda tek popup gerektirdiği için JSON'un koşullu tuş/ölçü özelliklerine
  ihtiyaç yoktur. Upstream kurala göre her fiziksel tuş ayrı satırda, klavye
  satırları iki satır sonuyla ayrılır ve aynı satırdaki sonraki değerler popup
  tuşlarıdır. HeliBoard harflerin Shift biçimini otomatik üretir.

## Kabul ölçütleri

- [x] HeliBoard'un güncel özel düzen biçimi (`layouts.md` ya da eşdeğer upstream belge) okunup kaynağı (URL + okunduğu tarih + commit/sürüm) görev dosyasına yazıldı; basit metin ve JSON biçimlerinden hangisi seçildiyse gerekçesi var.
- [x] `keyboard/android/heliboard/bulgar-latin-bgph.<uzantı>` dosyası yukarıdaki üç satırı veriyor; Shift katmanı büyük harfleri üretiyor (`Ä Č Š Ş Ö Ž Ü Ď`), `ì/Ì` yalnız `i/I` popup'ında.
- [x] Dosya, upstream depodaki örnek düzenlerle aynı sözdizimi kurallarına göre betikle denetlendi (satır sayısı 3, tuş sayıları 11/11/9, geçersiz karakter yok). Emülatör doğrulaması mümkün değilse açıkça yazıldı.
- [x] README'ye "Android (HeliBoard)" bölümü: dosyayı telefona kopyalama ve HeliBoard'da "özel düzen ekle" adımları; hangi HeliBoard sürümünde doğrulandığı.
- [x] `npm test` geçiyor; Windows `.klc` dosyalarına dokunulmadı.

## Notlar

- İnceleyen: claude (biçimi upstream belgeyle ve satırları D-028 ile karşılaştırır).
- Windows ile Android'de ш щ ю ч'nin tuş yerleri farklıdır; bu bilinçlidir, her platform kendi Kiril alışkanlığını korur. README'de bir cümleyle belirt.

## Devir notu

- Yapılan: HeliBoard'un basit metin biçiminde üç satırlı Bulgar Latin düzeni
  oluşturuldu; `ì`, `i` tuşunun tek popup'ı olarak tanımlandı. README'ye 4.1
  kurulum adımları ve Windows/Android konum farkı eklendi.
- Doğrulama: Upstream `layouts.md` ve HeliBoard 4.1 incelendi. Betik denetimi
  satırları ve 11/11/9 tuş sayılarını, tek `i → ì` popup'ını, geçerli karakterleri
  ve özel harflerin Shift büyüklerini doğruladı. `npm test` 15/15 geçti; Windows
  `.klc` dosyaları değişmedi.
- Kalan: Claude biçimi upstream belgeyle ve D-028 satırlarıyla karşılaştırmalı.
- Risk: Android emülatörü/fiziksel HeliBoard kurulumu olmadığı için cihazda
  içe aktarma ve görsel yerleşim doğrulanmadı.

### Claude, 2026-10-10 17:21 — onay

20dc1b9 incelendi. Biçim, upstream `layouts.md` ile bağımsız olarak karşılaştırıldı (basit metin: satır başına bir tuş, popup boşlukla, boş satır = yeni sıra): dosya uyumlu. Satırlar D-028 ile birebir (11/11/9), `ď` 3. sıranın 9. tuşu, `ì` yalnız `i` popup'ında, hiçbir harf uzun basmada değil. Kaynaklar doğrulandı: HeliBorg/HeliBoard deposu mevcut; v4.1 etiketi 9f5bb635 (GitHub API). README bölümü dosyayla uyumlu; cihaz doğrulamasının yapılmadığı açıkça yazılmış. `npm test` 15/15. Görev tamamlandı.
