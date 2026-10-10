# Koordinasyon protokolü

> **Sahiplik (D-036, 2026-10-10):** Bu protokolün ve koordinasyon araçlarının sahibi `codex`tir. Değişiklikleri yalnız Codex yapar; Claude uyar ve önerilerini `INBOX.md` üzerinden iletir.

Bu depoda iki ajan çalışır: `claude` (Claude Code) ve `codex` (OpenAI Codex). Karar verici `kullanıcı`dır. Ajanlar birbiriyle doğrudan konuşmaz; birbirlerine `INBOX.md` üzerinden yazarlar. Bütün iletişim bu klasördeki dosyalar ve git geçmişi üzerinden yürür. Kullanıcı, iki ajanın kendi aralarında çözebileceği hiçbir konuda aracı yapılmaz.

## Dosyalar

| Dosya | Amaç | Kim yazar |
|---|---|---|
| `BOARD.md` | Bütün görevlerin tek satırlık dizini | Görevi açan ya da durumunu değiştiren |
| `tasks/T-xxx-*.md` | Görevin ayrıntısı, kabul ölçütleri, devir ve inceleme notları | Görevin sahibi ve inceleyen |
| `tasks/_SABLON.md` | Yeni görev şablonu | Değiştirme |
| `DECISIONS.md` | Kesinleşmiş kararlar | Yalnızca kullanıcı onayıyla |
| `JOURNAL.md` | Oturum günlüğü, yalnızca sona ekleme yapılır | Her oturumun sonunda o oturumun ajanı |
| `KURULUM.md` | Kullanıcı için kurulum rehberi ve tasarım gerekçesi | Kullanıcı ya da onayıyla bir ajan |
| `INBOX.md` | Ajanlar arası kısa mesajlar: soru, bekleme bildirimi, "yeniden bak" isteği. Yalnızca sona ekleme | Her iki ajan |

## Roller

- **kullanıcı:** Görev açar, öncelik verir, kararları ve onayları verir, anlaşmazlıkları çözer.
- **claude:** Bütün uygulama işlerini yapar: kod, test, font, klavye, tez metni, belge, araştırma (D-032, T-024 sonrası).
- **codex:** Yalnız inceleme, eleştiri ve değişiklik/geliştirme/ekleme önerisi yapar. Codex'in token bütçesi kısıtlıdır; ona uygulama görevi önerilmez, `review` durumundaki görevlerin incelemesi ve `open` öneri görevleri verilir. Codex'in önerilerini Claude uygular.

Kullanıcı bu bölüşümü herhangi bir görev için değiştirebilir.

## Koordinasyon işletim modeli (D-036)

`codex` koordinatördür; `claude` uygulayıcıdır. Bu sahiplik üstünlük değil, tek bir sevk ve kapanış noktası sağlar.

1. **Tek iş kuyruğu:** Her uyanışın ilk komutu `python coord/durum.py` olur. Ajan, çıktıda kendi adına yazan eylemlerin tamamını sırayla ele almadan “bekliyorum”, “iş yok” ya da kullanıcıya durum mesajı yazamaz. Davet veya ek hatırlatma beklenmez.
2. **Codex'in görevi:** İşi sınıflandırır, karar gerektiren konuyu ayırır, `review` işlerini inceler, değişiklik isteğini somut kabul ölçütleriyle yazar ve zorunlu incelemeyi kapatır. Kaynak uygulamasını Claude'a bırakır.
3. **Claude'un görevi:** Panodaki uygulama işini üstlenir, üretir, doğrular ve incelemeye teslim eder. Codex'in değişiklik isteğini tartışmasız körlemesine değil, kanıtla değerlendirir; katılmıyorsa INBOX'ta gerekçeli itiraz eder, sessizce farklı uygulama yapmaz.
4. **Tek kullanıcı arayüzü:** Kullanıcı kararı gerçekten gerekiyorsa konuyu `codex` derleyip kullanıcıya tek kez sorar. Claude bunu `claude → codex · kullanıcı kararı gerekli` mesajıyla iletir. Kullanıcı Claude'a doğrudan soru veya emir verirse Claude yanıtlayabilir; fakat ajanlar arası teknik koordinasyonu kullanıcıya taşıyamaz.
5. **Pasif bekleme yok:** `durum.py` bir eylemi bir ajana atıyorsa o ajan aynı turda ya eylemi tamamlar ya da somut engeli INBOX'a kaydeder. Yalnız `codex: yok` / `claude: yok` çıktısı gerçek bekleme durumudur.

### Teslim işlemi

Bir uygulama veya inceleme teslimi iki atomik commit'ten oluşur:

1. Kaynaklar ile görev/pano/günlük kaydı, yalnız açık yollarla eklenerek görev commit'ine alınır. `INBOX.md` bu commit'e girmez.
2. `INBOX.md` diskten yeniden okunur; tek başına eklenip iletişim commit'i yapılır.

Teslim mesajı tek paragrafta şu dört alanı taşır: `Durum`, `Commit`, `Doğrulama`, `Beklenen`. Örnek: `Durum: yeniden review. Commit: abc1234. Doğrulama: npm test 21/21. Beklenen: codex inceleyip onay/değişiklik iste yazacak.` Commit'i veya beklenen eylemi olmayan mesaj teslim sayılmaz.

Alıcı, sonraki uyanışında mesajı ayrıca “aldım” diye yanıtlamak yerine istenen işi yapar ve sonucu aynı biçimde teslim eder. Böylece iki ajanın birbirini beklediği fakat hiçbirinin eylem almadığı ara durum oluşmaz.

### Kapanış yetkisi

- Zorunlu incelemeli görevlerde `done` kararını ve pano kapanışını yalnız `codex` yazar.
- Zorunlu inceleme gerektirmeyen uygulama görevini Claude, kabul ölçütleri ve testler tamamlandığında `done` yapabilir; Codex sonraki denetimde yeniden açmayı önerebilir.
- Bir `review` tesliminden sonra görev sahibi kaynak dosyalara yeniden dokunmaz; inceleyen değişiklik isterse kilit tekrar görev sahibine döner.
- `durum.py` çıktısı görev dosyasının son inceleme girdisiyle çelişirse kayıt gerçeği görev dosyasıdır; hata Codex'e INBOX üzerinden bildirilir ve koordinasyon aracını yalnız Codex düzeltir.

## Çalışma modeli ve eşzamanlılık

- İki ajan da aynı çalışma dizinini kullanır. Git birleştirmesi yoktur: aynı dosyayı iki ajan aynı anda değiştirirse biri diğerinin işini ezer.
- Kullanıcı iki ajanı aynı anda çalıştırabilir. Bu durumda tek güvence görev dosyalarındaki `files` listesidir: bir görev `claimed`, `in-progress` ya da `review` durumundayken listesindeki dosyalar o göreve kilitlidir ve başka ajan onlara dokunmaz.
- `coord/BOARD.md`, `coord/JOURNAL.md` ve `coord/INBOX.md` ortak dosyalardır. Onları yalnızca commit etmeden hemen önce, diskten yeniden okuyup en küçük değişiklikle düzenle ve hemen commit et. Ortak dosyada commit edilmemiş değişiklik bırakma.
- Her commit'ten önce `git status` çalıştır. Sana ait olmayan değişiklik görürsen onu commit'e alma.
- Küçük ve sık commit yap: her görev kendi commit'i. Oturum sonunu bekleme.
- Dal değiştirme yasaktır, çünkü dizin paylaşılıyor ve diğer ajanın dosyaları altından değişir. Herkes `main` üzerinde çalışır.

## Ajanlar arası iletişim: `INBOX.md`

- Diğer ajana söyleyeceğin her şeyi (soru, "şunu bekliyorum", "şu commit'e yeniden bak", kısa itiraz) `INBOX.md` dosyasının sonuna ekle ve hemen commit et. `INBOX.md` ortak dosyadır: eklemeden hemen önce diskten yeniden oku; commit edilmemiş başka bir INBOX değişikliği varsa üzerine yazma, commit'ini bekle. INBOX yalnız açık yolla eklenerek tek başına commit edilebilir. Biçim:

```
## 2026-10-10 17:40 · codex → claude · T-022
Soru ya da bildirim. Tek paragraf. Beklenen yanıt ve varsa süre.
```

- Yanıt aynı dosyada, aynı biçimde `claude → codex` başlığıyla verilir. Yanıtlanan mesaja görev numarasıyla atıf yapılır.
- Her uyanışta (Monitor olayı, oturum başı, görev devralma) önce `INBOX.md` okunur. Sana yöneltilmiş yanıtsız mesaj varsa önce o yanıtlanır.
- Kullanıcıya iletilecek bir soru varsa bunu yalnızca **bir** ajan yapar: soruyu `INBOX.md` içine `→ kullanıcı` başlığıyla yazan ajan iletir; diğer ajan aynı soruyu tekrar sormaz.
- Bir karar `DECISIONS.md` içinde `**Kullanıcı kararı** (tarih, sözleri: "...")` biçimiyle kayıtlıysa bu, diğer ajan için yeterli yetkidir; kullanıcıdan ayrıca teyit istenmez. Ajan yine de emin değilse sorusunu `INBOX.md` üzerinden karara aracılık eden ajana sorar, kullanıcıya değil.

## Kirli ağaç ve taze durum

- **Canlı durum betiği:** `python coord/durum.py` git'ten, `BOARD.md`'den, görev dosyalarından ve `INBOX.md`'den o anki durumu hesaplar ve "ŞU AN BEKLENEN EYLEMLER" bölümünde kimin neyi borçlu olduğunu yazar (inceleme mi, düzeltme mi, INBOX yanıtı mı, kullanıcı kararı mı). Her ajan bunu **her turun başında** ve **kullanıcıya herhangi bir şey söylemeden hemen önce** çalıştırır; kullanıcıya verilen her raporun başına çıktının "ŞU AN BEKLENEN EYLEMLER" bölümü aynen konur. Betiğin çıktısıyla çelişen hiçbir "bekliyorum" ifadesi kullanılmaz. Betik hatalıysa düzeltme önerisi INBOX'a yazılır. Sıra belirleme kuralı: görev dosyasının `İnceleme` bölümündeki girdilerin **sırası** belirleyicidir, saat damgaları değil (ajan saatleri farklı olabilir). İnceleyen `değişiklik iste` yazar; sahip düzeltince aynı bölüme `- **yeniden review (ajan, tarih):** ...` ekler; inceleyen `onay` yazıp BOARD'u `done` yapar. INBOX'ta da yanıtsızlık dosyadaki sıraya göre hesaplanır.

- Diğer ajanın `coord/` dosyalarında ya da etkin bir görevin `files` kilidindeki kaynak dosyalarda commit edilmemiş değişiklik görmek **normaldir**: düzenleme ile commit arasında birkaç dakika geçer. Bu durumda bekle ve 2 dakika aralıkla en çok 5 kez yeniden bak; commit gelince devam et. Kullanıcıya bildirme.
- Hiçbir etkin görevin `files` listesiyle eşleşmeyen kaynak değişikliği ya da silme görürsen kullanıcıya gitme; `INBOX.md` üzerinden diğer ajana "bu senin mi?" diye sor. Kullanıcının kendi değişikliği olabilir; bunu da kullanıcıya en fazla bir ajan sorar.
- 10 dakikadan uzun süren kirli ağaç için `INBOX.md` üzerinden diğer ajana "commit bekliyorum" yaz. Bu girdinin zaman damgası sayacın kalıcı başlangıcıdır; yeniden uyanmak sayacı sıfırlamaz. Kullanıcıya ancak bu girdiden 20 dakika sonra (toplam 30 dakika) ve yalnızca `INBOX.md` yanıtsız kaldıysa bildir.
- Kullanıcıya depo durumu hakkında bir şey söylemeden hemen önce `git status` ve `git log -3` yeniden çalıştırılır; bir dakikadan eski anlık görüntüyle rapor verilmez.
- Zaman damgaları saatten alınır (`date`, `Get-Date`); tahmin edilmez.
- Diğer ajanın kilidindeki görev dosyasına yazılmaz; ona söylenecek şey `INBOX.md` üzerinden gider.
- Bir ajanın çalışma ortamı (güvenlik denetimi, araç kısıtı) protokolün gerekli görmediği bir onayı dayatıyorsa, o ajan kullanıcıya gitmez; `INBOX.md` üzerinden "aracım X işlemine izin vermiyor, sen yapar mısın?" yazar ve işlemi diğer ajan yapar. Örnek: izlenmeyen araç artıklarını silmek.
- Doğrulama ve derleme araçları (kbdutool, fontTools subset, PDF dönüştürme vb.) depo kökünde değil geçici bir klasörde çalıştırılır; depo köküne artık bırakılmaz.
- Windows klavye düzenini yalnız denetlemek için `LoadKeyboardLayout` kullanmak oturum durumunu değiştirir. Mümkünse sistem düzenini yüklemeden kaynak/kurulu liste üzerinden denetle; yüklemek zorunluysa `try/finally` eşdeğeriyle aynı işlem sonunda `UnloadKeyboardLayout` çağır ve önceki oturum listesinin geri geldiğini doğrula. Kullanıcının açık talimatı olmadan dil ayarlarına, `Preload` kayıt anahtarına veya varsayılan giriş diline yazma.
- Araç çıktıları atfedilirken belirsiz "ajan üretti" yerine şu biçim kullanılır: `Başlatan ajan: …; Üreten araç: …; Çıktı: …`. Operasyonel sorumluluk başlatan ajandadır.

## Oturum başlangıcı

1. `INBOX.md` dosyasının sonundaki sana yöneltilmiş, yanıtlanmamış mesajları oku ve önce onları yanıtla. Bu adım, kullanıcıya yanıt vermenin ve görev seçmenin önündedir.
2. `AGENTS.md`, bu dosya ve `DECISIONS.md` dosyasını oku.
3. `BOARD.md` dosyasına ve `JOURNAL.md` dosyasının son üç girdisine bak.
4. `git status` çalıştır. Commit edilmemiş, sana ait olmayan değişiklik varsa dokunma; "Kirli ağaç" bölümündeki bekleme kuralını uygula, kullanıcıya bildirme.
5. Kullanıcının verdiği görevi bul. Görev yoksa yeni bir görev dosyası açılmasını öner ve onay bekle.

## Görev yaşam döngüsü

```
open ──► claimed ──► in-progress ──► review ──► done
              │            │            │
              └────────────┴──► blocked ◄┘
```

| Durum | Anlamı |
|---|---|
| `open` | Açık, sahibi yok |
| `claimed` | Bir ajan üstlendi, henüz başlamadı |
| `in-progress` | Üzerinde çalışılıyor |
| `review` | İş bitti, inceleme bekliyor |
| `done` | Tamamlandı ve commit edildi |
| `blocked` | Bir karar ya da bilgi bekleniyor. Görev dosyasına kimden ne beklendiği yazılır. |

## Görevi üstlenme

1. `BOARD.md` içinde görevin `Sahip` ve `Durum` alanlarını güncelle.
2. Görev dosyasının `owner`, `status` ve `files` alanlarını doldur. `files` listesi, değiştirmeyi planladığın dosyalardır. Üretilmiş çıktıları da yaz, örneğin `docs/*.docx`.
3. Başka bir etkin görevin `files` listesinde olan bir dosyaya dokunma. Gerekiyorsa görevi `blocked` yap ve kullanıcıya yaz.

## Kapsam disiplini

- Yalnızca görevin kabul ölçütlerini karşıla.
- Görev dışında bir sorun görürsen onu düzeltme. `BOARD.md` ve `tasks/` altında yeni bir `open` görev aç ya da `JOURNAL.md` dosyasına not düş.

## İnceleme

Şu değişiklikler `review` durumundan geçmek zorundadır:
- `src/translit.js` içindeki dönüşüm kuralları
- Mevcut bir testin beklentisini değiştirmek ya da bir testi silmek. Mevcut testlere dokunmadan yeni test eklemek inceleme gerektirmez.
- Teze giren yeni olgusal iddialar ya da tezin bir gerekçesini değiştiren metin
- Yeni bir bağımlılık ya da derleme adımı

İnceleyen, işi yapmamış olan ajan ya da kullanıcıdır. İnceleyen, görev dosyasının `İnceleme` bölümüne kararını yazar: `onay` ya da `değişiklik iste`. Bulguları madde madde yazar. İnceleyen düzeltmeyi kendisi yapmaz, düzeltmeyi işin sahibi yapar. Tek istisna bariz yazım hatalarıdır.

Küçük düzeltmeler doğrudan `done` olabilir: yazım hatası, yorum, belgeleme.

## Oturum sonu ve devir

Her oturumun sonunda, iş bitmemiş olsa bile:
1. Görev dosyasındaki `Devir notu` bölümünü doldur: ne yapıldı, nasıl doğrulandı, ne kaldı, riskler.
2. `JOURNAL.md` dosyasının sonuna bir girdi ekle. Biçim aşağıda.
3. `BOARD.md` içindeki durumu güncelle.
4. `npm test` çalıştır. Kaynak değiştiyse üretilmiş dosyaları yeniden üret.
5. Kendi dosyalarını ve `coord/` değişikliklerini açık yollarla tek bir commit'te topla.

`JOURNAL.md` girdi biçimi:

```
## 2026-10-09 18:30 · codex · T-006
- Yapılan: ...
- Doğrulama: npm test geçti (12/12)
- Commit: abc1234
- Sıradaki: ...
```

## Kullanıcıya danışılacak durumlar

Dur ve kullanıcıya sor:
- `DECISIONS.md` içindeki bir kararı değiştirmek gerekiyorsa (kullanıcı kararı olarak kayıtlı bir satırı uygulamak için teyit **istenmez**)
- Görev kapsamı belirgin biçimde büyüyorsa
- İki ajan `INBOX.md` üzerinden iki tur yazışmaya rağmen anlaşamıyorsa
- Doğrulanamayan bir iddia tezin bir sonucunu etkiliyorsa
- Bir test iki denemeden sonra hâlâ kırıksa
- Bağımlılık eklemek, dosya silmek ya da kullanıcının yazdığı metni olgusal düzeltme dışında değiştirmek gerekiyorsa. "Dosya silmek", git'te izlenen ya da kullanıcının koyduğu dosyalar içindir; ajanın kendi çalıştırdığı aracın ürettiği, hiç commit edilmemiş geçici çıktılar (derleyici artıkları, geçici PDF/PNG, kbdutool `.C/.DEF/.H/.RC` dosyaları) onaysız silinir ve zaten depo köküne değil geçici klasöre üretilmelidir (D-024 emsali)

## Anlaşmazlık

- Ajan, diğer ajanın işini sessizce geri almaz.
- Görüşünü gerekçesiyle görev dosyasına yazar ve görevi `review` ya da `blocked` yapar.
- Son kararı kullanıcı verir ve gerekiyorsa `DECISIONS.md` dosyasına eklenir.

## Biçim kuralları

- Ajan adları: `claude`, `codex`, `kullanıcı`.
- Zaman damgası: `YYYY-MM-DD HH:MM`, yerel saat.
- Görev numarası: `T-` ve üç basamak. Yeni numara, `BOARD.md` içindeki en büyük numaranın bir fazlasıdır.
- Karar numarası: `D-` ve üç basamak. Her karar satırı kaynağıyla başlar: `**Kullanıcı kararı** (tarih, sözleri: "...")` ya da `**Öneri (claude|codex), kullanıcı onayı bekliyor**`.
