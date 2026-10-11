# Bulgar Latin sürümleri

| Dosya | Sürüm | İçerik |
|---|---|---|
| `BulgarLatin-Setup-0.3.exe` | 0.3 (2026-10-11) | **Güncel.** 12 font + Windows klavye düzeni (64 ve 32 bit) + yazım denetimi sözlüğü (Hunspell; `C:\ProgramData\BulgarLatin\hunspell\` altına kopyalanır, kullanım için oradaki `OKU.txt`). Alfabe 30 harf; я/ю konuma göre `ja`/`ju` ve `ä`/`ü`. |
| `BulgarLatin-Setup-0.2.exe` | 0.2 (2026-10-10) | Eski: sözlük yok. Fontlar ve klavye 0.3 ile aynıdır. Yalnız kayıt için duruyor. |

Kurulum: dosyayı çalıştırın, yönetici onayı verin. Paket imzasız olduğu için SmartScreen
"Windows PC'nizi korudu" diyebilir: "Ek bilgi → Yine de çalıştır". Bütünlük için `SHA256SUMS.txt`
ile karşılaştırın. Kurulumdan sonra **oturumu kapatıp açın**; klavye düzeni Ayarlar → Dil → Bulgarca →
Klavyeler altında adıyla görünür ve Win+Boşluk ile seçilir. Eski sürümün üzerine kurulduysa yeni tuş
davranışı da ancak oturum yeniden açılınca etkinleşir.

Sözlük dosyaları GNU GPL v2 ile dağıtılır (aynı klasördeki `COPYING`); kurulum hiçbir programın ayarını değiştirmez.

Kaldırma: Programlar ve Özellikler → "Bulgar Latin (fontlar, klavye ve sözlük)". Klavye düzeni ve sözlük dosyaları sökülür;
fontlar Windows kuralı gereği yerinde bırakılır (kullanımdaki font silinemez), istenirse
Ayarlar → Yazı tipleri'nden kaldırılır.

Kaynak: `keyboard/installer/BulgarLatin.iss` (Inno Setup 6). Yeniden üretmek için:

```
ISCC.exe keyboard\installer\BulgarLatin.iss
```
