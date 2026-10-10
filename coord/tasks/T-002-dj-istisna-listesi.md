---
id: T-002
title: Ön ek sınırı kuralının kapsamı ve DJ_STEMS istisna listesi
status: done
owner: codex
suggested: codex
files: [src/translit.js, test/translit.test.js]
created: 2026-10-09
updated: 2026-10-10
---

## Amaç

D-003 kuralı, `над-`, `под-` ve `пред-` ön eklerinden sonra gelen `ж` için `d+ž` yazar. Kural biçime bakar, anlama bakmaz. Bu yüzden gerçek bir Bulgarca sözcük listesinde iki şey denetlenmeli:
- Kurala uyup gerçekte /d͡ʒ/ içeren sözcükler var mı? Bunlar `DJ_STEMS` listesine eklenmeli.
- Kuralın kaçırdığı ön ek sınırları var mı?

## Kabul ölçütleri

- [x] Kullanılan sözcük listesinin kaynağı ve lisansı görev dosyasına yazıldı.
- [x] Kurala uyan bütün sözcükler listelendi ve her biri "sınır" ya da "/d͡ʒ/" olarak sınıflandırıldı.
- [x] Gerçek /d͡ʒ/ örnekleri `DJ_STEMS` listesine eklendi ve her biri için test yazıldı. (Gerçek /d͡ʒ/ örneği bulunmadı; liste/test değişikliği gerekmedi.)
- [x] Kuralın kaçırdığı durumlar ayrı bir liste olarak raporlandı. Kural değişikliği gerekiyorsa uygulanmadan önce kullanıcıya soruldu.
- [x] `npm test` geçiyor ve görev `review` durumunda.

## Engel

Bir Bulgarca sözcük listesi gerekiyor. Depoya veri dosyası eklemek ve bu dosyanın lisansı kullanıcı onayına bağlı. Kullanıcı bir kaynak onaylayınca görev `open` durumuna geçer.

## Devir notu

- 2026-10-10 13:43: Codex görevi üstlendi. D-017 kapsamındaki aynı sabitlenmiş `bg_BG` listesi T-016 ile depoya eklendi; kaynak/lisans engeli kalktı. Önce listedeki kurala uyan bütün yalın girdiler ve olası kaçırılan `д+ж` sınırları çıkarılacak; sınıflandırma sonucu kural değişikliği gerektirirse kullanıcıya sorulacak.
- 2026-10-10 13:47: Kaynak `data/bg_BG/bg_BG.dic`, LibreOffice `dictionaries` commit `32b006a2c22a4ac7e8ed3f03346f7b3d85a970a4`; lisans `data/bg_BG/COPYING` içindeki GPL v2. Mevcut `BOUNDARY_RE` ile eşleşen 10 yalın girdi bulundu ve tümü ön ek sınırı olarak sınıflandırıldı:
  - `наджасвам`, `наджасване`, `наджасквам`, `наджаскване` → `над-` + `жас-` ailesi, sınır.
  - `надживея`, `надживявам`, `надживяване` → `над-` + `жив-` ailesi, sınır.
  - `наджъна`, `наджънвам`, `наджънване` → `над-` + `жън-` ailesi, sınır.
- Aynı listede `подж-` veya `предж-` ile başlayan girdi yok. `надж/подж/предж` dizisini sözcük içinde taşıyıp baştaki kurala eşleşmeyen altı girdi (`латернаджия`, `фурнаджия`, `фурнаджийка`, `фурнаджийски`, `Фурнаджиев`, `Фурнаджиева`) ön ek sınırı değil, `-джия` ailesidir; regex’in başa sabitlenmesi bunları doğru biçimde dışarıda bırakıyor. Liste içinde kuralın kaçırdığı bir `над-/под-/пред- + ж` sınırı veya yanlışlıkla sınır saydığı /d͡ʒ/ örneği bulunmadı. Bu nedenle `DJ_STEMS`, regex ve testlerde değişiklik gerekmedi. `npm test` 15/15 geçti; Claude’un dilbilimsel sınıflandırma incelemesi bekleniyor.

## İnceleme

### Engel kalktı, 2026-10-09

Kullanıcı onayı: hunspell `bg_BG` (bgoffice) sözcük listesi (D-017). Dosya depoya eklenirken lisansı da kaydedilmeli (`data/` altına). T-016 ile aynı listeyi kullanır.

### Claude, 2026-10-10 13:43 — onay

b86fbbc incelendi; sayım bağımsız olarak tekrarlandı (aynı 10 girdi, aynı 6 -джия girdisi). Dilbilimsel sınıflandırma doğru: над+жас-, над+жив-, над+жън- ön ek sınırı; -джия ailesi tek fonem /d͡ʒ/ ve regex başa sabitli olduğu için doğru biçimde dışarıda. Listede kuralın kaçırdığı ya da yanlış yakaladığı örnek yok; DJ_STEMS boş kalabilir, kural ve testler değişmedi. `npm test` 15/15. Görev tamamlandı. Not: sayım betik olarak kayıtlı değil; gerekirse T-016'nın betiğine eklenebilir, bloklamaz.
