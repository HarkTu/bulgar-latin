---
id: T-002
title: Ön ek sınırı kuralının kapsamı ve DJ_STEMS istisna listesi
status: in-progress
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

- [ ] Kullanılan sözcük listesinin kaynağı ve lisansı görev dosyasına yazıldı.
- [ ] Kurala uyan bütün sözcükler listelendi ve her biri "sınır" ya da "/d͡ʒ/" olarak sınıflandırıldı.
- [ ] Gerçek /d͡ʒ/ örnekleri `DJ_STEMS` listesine eklendi ve her biri için test yazıldı.
- [ ] Kuralın kaçırdığı durumlar ayrı bir liste olarak raporlandı. Kural değişikliği gerekiyorsa uygulanmadan önce kullanıcıya soruldu.
- [ ] `npm test` geçiyor ve görev `review` durumunda.

## Engel

Bir Bulgarca sözcük listesi gerekiyor. Depoya veri dosyası eklemek ve bu dosyanın lisansı kullanıcı onayına bağlı. Kullanıcı bir kaynak onaylayınca görev `open` durumuna geçer.

## Devir notu

- 2026-10-10 13:43: Codex görevi üstlendi. D-017 kapsamındaki aynı sabitlenmiş `bg_BG` listesi T-016 ile depoya eklendi; kaynak/lisans engeli kalktı. Önce listedeki kurala uyan bütün yalın girdiler ve olası kaçırılan `д+ж` sınırları çıkarılacak; sınıflandırma sonucu kural değişikliği gerektirirse kullanıcıya sorulacak.

## İnceleme

### Engel kalktı, 2026-10-09

Kullanıcı onayı: hunspell `bg_BG` (bgoffice) sözcük listesi (D-017). Dosya depoya eklenirken lisansı da kaydedilmeli (`data/` altına). T-016 ile aynı listeyi kullanır.
