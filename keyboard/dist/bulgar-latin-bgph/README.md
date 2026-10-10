# Bulgar Latin - BG Phonetic: Windows kurulum paketi

Kaynak: `keyboard/bulgar-latin-bgph.klc`. Üretim: Microsoft Keyboard Layout Creator 1.4
(Project → Build DLL and Setup Package), 2026-10-10; sürüm 0.2 (щ = št, D-042). Doğrulama uyarıları yalnız "karakter 1251
kod sayfasında yok" türünden (Unicode olmayan eski uygulamalar için not), hata yok.

**Klasör yapısı değiştirilmemelidir.** MSI dosyaları DLL'leri içlerine gömmez; yanlarındaki
`amd64/`, `i386/`, `ia64/`, `wow64/` klasörlerinden okur. Bu klasörler silinirse kurulum 1603
hatasıyla durur (2026-10-10'da denendi ve görüldü).

## Başka bir bilgisayara kurma

1. Bu klasörün **tamamını** (setup.exe, üç MSI, dört DLL klasörü) hedef bilgisayara kopyalayın.
   Tek bir MSI'yi taşımak yetmez.
2. `setup.exe` dosyasını çalıştırın. Program bilgisayarın mimarisine göre `BLBGPH_amd64.msi`
   ya da `BLBGPH_i386.msi` dosyasını seçer ve yönetici onayı (UAC) ister.
3. SmartScreen "Windows PC'nizi korudu" uyarısı verebilir, çünkü paket imzasızdır (aşağıya bakın).
   "Ek bilgi → Yine de çalıştır" ile sürdürün.
4. Kurulum bitince **oturumu kapatıp yeniden açın**. Aksi hâlde Ayarlar → Dil → Bulgarca →
   Klavyeler altında düzen "Unavailable input method" olarak görünür; yeniden oturum açınca adı
   "Bulgar Latin - BG Phonetic" olur.
5. Düzen Bulgarca dilinin klavyeleri arasına eklenir; o bilgisayarda Bulgarca dil yoksa kurulum
   ekler. Tepside BG etiketiyle görünür, Win+Boşluk ile seçilir.
6. Deneme: düzeni seçip bir metin alanında `q w [ ] ; '` tuşlarına basın; `ä v š ü ď č` çıkmalı. Köşedeki `\` tuşu `[`, Shift ile `]`, AltGr ile `{`, AltGr+Shift ile `}` verir; AltGr+Shift+`,` ve `.` Bulgar tırnaklarını (`„` `“`), AltGr+Shift+`-` kısa tireyi (`–`) yazar.

Kurulumun yaptıkları: `BLBGPH.dll` dosyasını `System32` (64 bit sistemde ayrıca `SysWOW64`)
altına kopyalar; düzeni `HKLM\SYSTEM\CurrentControlSet\Control\Keyboard Layouts\a0000402`
altında "Bulgar Latin - BG Phonetic" olarak kaydeder; kuran kullanıcının klavye listesine ekler;
Programlar ve Özellikler'e kayıt yazar. Başka düzenlere, dil listesine ve fontlara dokunmaz.

**Fontlar ayrı kurulur.** Klavye yalnız Unicode karakter üretir. `ď` harfinin projenin
biçimiyle görünmesi için `fonts/` klasöründeki TTF dosyaları da kurulmalıdır (dosyaya sağ tık →
Yükle). Font kurulmazsa metin yine doğrudur, yalnız `ď` Çek biçiminde (kancalı) görünür.

**Kaldırma:** Programlar ve Özellikler → "Bulgar Latin - BG Phonetic". DLL ve kayıtlar silinir.

**İmza:** `setup.exe` ve MSI dosyaları kod imzası taşımaz (MSKLC imzalamaz). Windows SmartScreen
ya da UAC "bilinmeyen yayıncı" uyarısı gösterebilir; bütünlük için `SHA256SUMS.txt` içindeki
özetleri karşılaştırın.

Geliştirici makinesinde 2026-10-10'da kuruldu (kayıt a0000402; System32'deki DLL bu paketteki amd64 DLL ile bayt bayt aynı). Eski sürümün üzerine kurulduysa yeni tuş davranışı oturum yeniden açılınca etkinleşir. Aynı adlı eski sürüm kuruluyken MSKLC yeni paketi derlemez ("keyboard name already in use"); önce eskisi kaldırılır.
