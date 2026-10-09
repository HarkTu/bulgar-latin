# Codex ile ortak çalışma: kurulum ve tasarım

Bu belge senin için yazıldı. Ajanlar her oturumda `AGENTS.md` ve `PROTOCOL.md` dosyalarını okur. Bu belgeyi okumaları gerekmez.

## 1. Özet

Bu depoda iki ajan çalışır: Claude Code ve Codex. Karar verici sensin. Ajanlar birbiriyle doğrudan konuşmaz. `coord/` klasöründeki dosyalar ve git geçmişi üzerinden haberleşirler.

İki farklı model ailesini birlikte kullanmanın asıl kazancı karşılıklı denetim. Bu projede en pahalı hata, teze doğrulanmamış bir iddianın girmesi. Bir modelin gözden kaçırdığını öteki yakalayabilir.

Sistemin hedeflediği üç risk:
- İki ajanın aynı dosyaya aynı anda yazması
- Kesinleşmiş kararların yeniden tartışılması
- Doğrulanmamış iddiaların teze girmesi

## 2. Önerilen ekip

| Rol | Kim | Neden var |
|---|---|---|
| Karar verici | Sen | Kararlar, öncelikler, onaylar ve anlaşmazlıkların çözümü |
| Araştırmacı ve editör | Claude Code | Web araştırması, Bulgarca tez metni, dilbilimsel doğrulama, inceleme |
| Uygulayıcı | Codex | Kod, test, derleme ve araç işleri |

Üçüncü bir ajan eklemedim. Proje küçük ve her yeni ajan koordinasyon yükünü artırır. Roller yalnızca varsayılandır, her görevi istediğin ajana verebilirsin.

## 3. Ajan planları

### Claude Code

- **Amaç:** Tezin bilimsel doğruluğu ve tutarlılığı.
- **Sorumluluklar:** Kaynak araştırması, `gen_thesis.js` içindeki Bulgarca metin, Codex'in kural değişikliklerini incelemek.
- **Girdi:** Görev dosyası, `DECISIONS.md`, tez kaynağı.
- **Çıktı:** Doğrulanmış metin, yeniden üretilmiş belgeler, kaynaklı devir notu.
- **Başarı ölçütü:** Teze giren her iddianın bir kaynağı var. İnceleme bulguları somut.
- **Hata modları ve korkuluklar:** Kaynak uydurma riski D-011 kuralıyla, kapsam genişletme riski de kapsam disipliniyle sınırlanıyor.

### Codex

- **Amaç:** Kodun, testlerin ve derleme hattının sağlamlığı.
- **Sorumluluklar:** `src/`, `test/`, `build_fonts.py`, `specimen.html` ve araçlar.
- **Girdi:** Görev dosyası, `AGENTS.md`, mevcut testler.
- **Çıktı:** Testi geçen kod, güncellenmiş belgeler, devir notu.
- **Başarı ölçütü:** `npm test` her commit'te geçiyor. Kural değişiklikleri testlerle geliyor.
- **Hata modları ve korkuluklar:** Testi geçirmek için beklentiyi değiştirme riski var. Bu yüzden kural ve test beklentisi değişiklikleri zorunlu olarak incelemeye gider. Bağımlılık eklemek onaya bağlı.

### Sen

- Görev açar ya da açtırırsın, öncelik verirsin.
- `blocked` durumundaki görevlerde karar verirsin.
- Tez içeriğine dokunan değişiklikleri incelersin, çünkü Bulgarca metnin son sözü sende.

## 4. İş akışı

```
sen ──görev açar──► BOARD.md + tasks/T-xxx.md
                         │
           ajan üstlenir (owner, status, files)
                         │
                  iş + npm test
                         │
        kural ya da tez iddiası değişti mi?
             │ hayır                │ evet
             │                      ▼
             │            review: öteki ajan ya da sen
             │                      │ onay
             ▼                      ▼
        devir notu + JOURNAL.md + commit
                         │
                    done (BOARD.md)

karar değişikliği · anlaşmazlık · belirsizlik ──► blocked ──► sen karar verirsin
```

Bağlamın yaşadığı yerler:
- **Kalıcı kurallar:** `AGENTS.md`
- **Kararlar:** `coord/DECISIONS.md`
- **İşin durumu:** `coord/BOARD.md` ve görev dosyaları
- **Geçmiş:** `coord/JOURNAL.md` ve git geçmişi

## 5. Komut şablonları

Şablonları olduğu gibi kopyalayıp yapıştırabilirsin. Köşeli parantezli yerleri doldur.

**Codex ile ilk tanışma:**

```
Bu depoda Claude Code ile birlikte çalışacaksın. Önce AGENTS.md, coord/PROTOCOL.md, coord/DECISIONS.md, coord/BOARD.md ve coord/JOURNAL.md dosyalarını oku. Sonra bana Türkçe olarak kısaca şunları yaz: (1) projeyi nasıl anladığın, (2) koordinasyon kurallarının en önemli beş maddesi kendi cümlelerinle, (3) panodaki açık görevlerden hangisinin sana uygun olduğu. Bu mesajda hiçbir dosyayı değiştirme.
```

**Codex'e görev verme:**

```
T-[numara] görevini üstlen. coord/PROTOCOL.md'deki adımları izle: panoyu ve görev dosyasını güncelle, işi yap, npm test çalıştır, devir notunu ve günlük girdisini yaz, yalnızca kendi dosyalarını açık yollarla ekleyerek commit et. Kullanıcıya danışılacak bir durum çıkarsa dur ve bana sor.
```

**Claude Code'dan inceleme isteme:**

```
Codex T-[numara] görevini bitirdi ve review durumuna aldı. coord/tasks/ altındaki görev dosyasını ve ilgili commit'i incele. Kararını ve bulgularını görev dosyasının İnceleme bölümüne yaz. Düzeltmeleri kendin yapma.
```

**Codex'ten inceleme isteme:**

```
Claude T-[numara] görevini bitirdi ve review durumuna aldı. Görev dosyasını ve ilgili commit'i incele. Özellikle kodun ve testlerin hâlâ geçtiğini, üretilmiş dosyaların kaynakla tutarlı olduğunu kontrol et. Kararını görev dosyasının İnceleme bölümüne yaz. Düzeltmeleri kendin yapma.
```

**Yeni görev açtırma:**

```
coord/tasks/_SABLON.md şablonuyla yeni bir görev aç: [ne yapılacak]. Kabul ölçütlerini sen öner, panoya ekle, durumunu open yap. İşe başlama.
```

**Oturumu kapatma:**

```
Oturumu kapatıyoruz. Protokoldeki oturum sonu adımlarını uygula: devir notu, günlük girdisi, pano güncellemesi, test ve commit.
```

## 6. Araçlar ve kurulum

**Codex'i kurma.** OpenAI'ın önce belgelediği yol, resmî PowerShell kurucusu:

```powershell
powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"
```

Node.js zaten kurulu olduğu için npm ile de kurabilirsin:

```bash
npm install -g @openai/codex
```

Bilgisayarında Windows 10 var. Codex, Windows 10'u "en iyi çaba" düzeyinde destekliyor ve 1809 ya da daha yeni bir sürüm istiyor. Senin sürümün 21H2 (19044), yani gereksinimi karşılıyor. Bir sorun çıkarsa Codex'i WSL2 içinde çalıştırmak bilinen bir alternatif.

**Codex'i başlatma.** Proje klasöründe şu komutla başlat:

```bash
codex --sandbox workspace-write --ask-for-approval on-request
```

Bu ayarla Codex yalnızca proje klasörüne yazabilir ve gerektiğinde senden izin ister. İlk oturumda giriş yapmanı isteyecek.

**Talimatların yüklendiğini doğrulama:**

```bash
codex --ask-for-approval never "Summarize the current instructions."
```

Çıktıda `AGENTS.md` içeriğinden söz edilmeli.

**Claude Code.** Proje kökündeki `CLAUDE.md`, `AGENTS.md` dosyasını içe aktarıyor. Yani iki ajan aynı kuralları okuyor. Kuralı tek yerde, `AGENTS.md` içinde değiştirmen yeterli.

**Sınırlar:**
- Codex, `AGENTS.md` dosyasını oturumun başında bir kez okur. Bu dosyayı değiştirirsen Codex oturumunu yeniden başlat.
- Talimatların toplam sınırı 32 KiB. `AGENTS.md` dosyasını kısa tut. Ayrıntılar `coord/` altında kalsın.
- Codex'te web araması varsayılan olarak kapalı olabilir. Araştırma görevlerini Claude'a ver.

## 7. Yedi günlük başlangıç planı

| Gün | Yapılacak | Başarı işareti |
|---|---|---|
| 1 | Codex'i kur, ilk tanışma mesajını gönder, talimatların yüklendiğini doğrula. | Codex kuralları doğru özetliyor. |
| 2 | Codex'e T-006'yı ver. Sonucu Claude'a incelet. | Tek commit, devir notu ve günlük girdisi var. |
| 3 | Claude'a T-001'i ver. İçerik değişikliklerini sen incele. | Her iddianın kaynağı ya da "doğrulanamadı" notu var. |
| 4 | T-003 için brotli bağımlılığına karar ver, Codex'e ver. | Numune sayfası WOFF2 ile açılıyor. |
| 5 | T-002 için bir sözcük listesi kaynağı seç ve onayla. | Görev `open` durumuna geçti. |
| 6 | Günlüğü oku. Protokolde işlemeyen ya da gereksiz kuralları ayıkla. | Protokol kısaldı ya da netleşti. |
| 7 | Aşağıdaki ölçümlere bak ve ikinci haftanın görevlerini aç. | Pano güncel, `blocked` görev sayısı azaldı. |

## 8. Sık yapılan hatalar

- **İki ajanı aynı anda aynı dosyada çalıştırmak.** Varsayılan olarak tek ajan çalışsın.
- **Ajana yalnızca "devam et" demek.** Her zaman görev numarası ver.
- **Devir notu yazdırmadan oturumu kapatmak.** Bir sonraki ajan bağlamsız başlar.
- **Kararı ajana bırakmak.** Ajan `blocked` dediğinde kararı sen ver ve `DECISIONS.md` dosyasına yazdır.
- **Tezi Word'de düzenleyip haber vermemek.** Düzenlenmiş dosyayı `docs/` içine bırak ve bir ajana betiğe işlemesini söyle.
- **`AGENTS.md` dosyasını şişirmek.** Her oturumda okunur ve sınırı var.

## 9. Son öneriler ve ölçüm

**Haftalık bakılacaklar:**
- Görev başına "değişiklik iste" sayısı. Yüksekse görev tanımları belirsiz demektir.
- Test kırılan commit sayısı. Sıfır olmalı.
- Devir notu eksik görev sayısı.
- `blocked` durumunda bekleyen görev sayısı ve bekleme süresi.

**Maliyeti düşük tutmak için:** Uzun ve dağınık oturumlar yerine her görev için yeni bir oturum aç. Ajan, ihtiyaç duyduğu bağlamı zaten `coord/` klasöründen alıyor.

**Sonraki adım:** İki ajanı gerçekten paralel çalıştırmak istersen, Codex için ayrı bir git worktree kurmak gerekir. Bu durumda koordinasyon dosyalarının tek bir yerde tutulması için protokolün güncellenmesi gerekir. İlk sürüm için gerekli değil.
