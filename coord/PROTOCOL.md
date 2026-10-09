# Koordinasyon protokolü

Bu depoda iki ajan çalışır: `claude` (Claude Code) ve `codex` (OpenAI Codex). Karar verici `kullanıcı`dır. Ajanlar birbiriyle doğrudan konuşmaz. Bütün iletişim bu klasördeki dosyalar ve git geçmişi üzerinden yürür.

## Dosyalar

| Dosya | Amaç | Kim yazar |
|---|---|---|
| `BOARD.md` | Bütün görevlerin tek satırlık dizini | Görevi açan ya da durumunu değiştiren |
| `tasks/T-xxx-*.md` | Görevin ayrıntısı, kabul ölçütleri, devir ve inceleme notları | Görevin sahibi ve inceleyen |
| `tasks/_SABLON.md` | Yeni görev şablonu | Değiştirme |
| `DECISIONS.md` | Kesinleşmiş kararlar | Yalnızca kullanıcı onayıyla |
| `JOURNAL.md` | Oturum günlüğü, yalnızca sona ekleme yapılır | Her oturumun sonunda o oturumun ajanı |
| `KURULUM.md` | Kullanıcı için kurulum rehberi ve tasarım gerekçesi | Kullanıcı ya da onayıyla bir ajan |

## Roller

- **kullanıcı:** Görev açar, öncelik verir, kararları ve onayları verir, anlaşmazlıkları çözer.
- **claude:** Varsayılan olarak web araştırması, Bulgarca tez metni, dilbilimsel doğrulama ve inceleme işlerini alır.
- **codex:** Varsayılan olarak kod, test, derleme ve araç işlerini alır.

Bu roller yalnızca varsayılan eğilimdir. Kullanıcı herhangi bir görevi herhangi bir ajana verebilir.

## Çalışma modeli ve eşzamanlılık

- İki ajan da aynı çalışma dizinini kullanır. Git birleştirmesi yoktur: aynı dosyayı iki ajan aynı anda değiştirirse biri diğerinin işini ezer.
- Kullanıcı iki ajanı aynı anda çalıştırabilir. Bu durumda tek güvence görev dosyalarındaki `files` listesidir: bir görev `claimed`, `in-progress` ya da `review` durumundayken listesindeki dosyalar o göreve kilitlidir ve başka ajan onlara dokunmaz.
- `coord/BOARD.md` ve `coord/JOURNAL.md` ortak dosyalardır. Onları yalnızca commit etmeden hemen önce, diskten yeniden okuyup en küçük değişiklikle düzenle ve hemen commit et. Ortak dosyada commit edilmemiş değişiklik bırakma.
- Her commit'ten önce `git status` çalıştır. Sana ait olmayan değişiklik görürsen onu commit'e alma.
- Küçük ve sık commit yap: her görev kendi commit'i. Oturum sonunu bekleme.
- Dal değiştirme yasaktır, çünkü dizin paylaşılıyor ve diğer ajanın dosyaları altından değişir. Herkes `main` üzerinde çalışır.

## Oturum başlangıcı

1. `AGENTS.md`, bu dosya ve `DECISIONS.md` dosyasını oku.
2. `BOARD.md` dosyasına ve `JOURNAL.md` dosyasının son üç girdisine bak.
3. `git status` çalıştır. Commit edilmemiş, sana ait olmayan değişiklik varsa dokunma ve bunu kullanıcıya bildir.
4. Kullanıcının verdiği görevi bul. Görev yoksa yeni bir görev dosyası açılmasını öner ve onay bekle.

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
- `DECISIONS.md` içindeki bir kararı değiştirmek gerekiyorsa
- Görev kapsamı belirgin biçimde büyüyorsa
- İki ajan bir konuda anlaşamıyorsa
- Doğrulanamayan bir iddia tezin bir sonucunu etkiliyorsa
- Bir test iki denemeden sonra hâlâ kırıksa
- Bağımlılık eklemek, dosya silmek ya da kullanıcının yazdığı metni olgusal düzeltme dışında değiştirmek gerekiyorsa

## Anlaşmazlık

- Ajan, diğer ajanın işini sessizce geri almaz.
- Görüşünü gerekçesiyle görev dosyasına yazar ve görevi `review` ya da `blocked` yapar.
- Son kararı kullanıcı verir ve gerekiyorsa `DECISIONS.md` dosyasına eklenir.

## Biçim kuralları

- Ajan adları: `claude`, `codex`, `kullanıcı`.
- Zaman damgası: `YYYY-MM-DD HH:MM`, yerel saat.
- Görev numarası: `T-` ve üç basamak. Yeni numara, `BOARD.md` içindeki en büyük numaranın bir fazlasıdır.
- Karar numarası: `D-` ve üç basamak.
