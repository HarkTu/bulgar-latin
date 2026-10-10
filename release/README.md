# Bulgar Latin sürümleri

| Dosya | Sürüm | İçerik |
|---|---|---|
| `BulgarLatin-Setup-0.2.exe` | 0.2 (2026-10-10) | **Güncel.** 30 harfli alfabe: `щ` ayrı harf değil, `št` yazılır; klavyede щ konumu (`]`) doğrudan `]` ve `}` verir, `št` iki tuşla yazılır. 12 font + Windows klavye düzeni (64 ve 32 bit). Kurulurken 0.1 düzenini kaldırır. |
| `BulgarLatin-Setup-0.1.exe` | 0.1 (2026-10-10) | Eski: 31 harfli alfabe, `щ` = `ş`. Yalnız kayıt için duruyor; kullanmayın. |

Kurulum: dosyayı çalıştırın, yönetici onayı verin. Paket imzasız olduğu için SmartScreen
"Windows PC'nizi korudu" diyebilir: "Ek bilgi → Yine de çalıştır". Bütünlük için `SHA256SUMS.txt`
ile karşılaştırın. Kurulumdan sonra **oturumu kapatıp açın**; klavye düzeni Ayarlar → Dil → Bulgarca →
Klavyeler altında adıyla görünür ve Win+Boşluk ile seçilir. Eski sürümün üzerine kurulduysa yeni tuş
davranışı da ancak oturum yeniden açılınca etkinleşir.

Kaldırma: Programlar ve Özellikler → "Bulgar Latin (fontlar ve klavye)". Klavye düzeni sökülür;
fontlar Windows kuralı gereği yerinde bırakılır (kullanımdaki font silinemez), istenirse
Ayarlar → Yazı tipleri'nden kaldırılır.

Kaynak: `keyboard/installer/BulgarLatin.iss` (Inno Setup 6). Yeniden üretmek için:

```
ISCC.exe keyboard\installer\BulgarLatin.iss
```
