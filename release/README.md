# Bulgar Latin sürümleri

| Dosya | Sürüm | İçerik |
|---|---|---|
| `BulgarLatin-Setup-0.1.exe` | 0.1 (2026-10-10) | 12 Bulgar Latin fontu (Sans, Serif, Mono; sistem geneli) + "Bulgar Latin - BG Phonetic" Windows klavye düzeni (64 ve 32 bit) |

Kurulum: dosyayı çalıştırın, yönetici onayı verin. Paket imzasız olduğu için SmartScreen
"Windows PC'nizi korudu" diyebilir: "Ek bilgi → Yine de çalıştır". Bütünlük için `SHA256SUMS.txt`
ile karşılaştırın. Kurulumdan sonra oturumu kapatıp açın; klavye düzeni Ayarlar → Dil → Bulgarca →
Klavyeler altında adıyla görünür ve Win+Boşluk ile seçilir.

Kaldırma: Programlar ve Özellikler → "Bulgar Latin (fontlar ve klavye)". Klavye düzeni sökülür;
fontlar Windows kuralı gereği yerinde bırakılır (kullanımdaki font silinemez), istenirse
Ayarlar → Yazı tipleri'nden kaldırılır.

Kaynak: `keyboard/installer/BulgarLatin.iss` (Inno Setup 6). Yeniden üretmek için:

```
ISCC.exe keyboard\installer\BulgarLatin.iss
```
