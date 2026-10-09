---
id: T-001
title: Tezde doğrulanamayan iddiaları kontrol et
status: open
owner: —
suggested: claude
files: [gen_thesis.js, docs/*.docx]
created: 2026-10-09
updated: 2026-10-09
---

## Amaç

Önceki oturumlarda teze giren bazı iddialar kaynakla doğrulanamadı. D-011 gereği bunlar ya doğrulanmalı ya da tezde açıkça nitelenmeli.

## Kabul ölçütleri

- [ ] Aşağıdaki her madde için ya bir kaynak URL'si ya da "doğrulanamadı" notu var.
- [ ] Yanlış çıkan iddialar `gen_thesis.js` içinde düzeltildi ve belgeler yeniden üretildi.
- [ ] Kullanıcının yazdığı 1945 paragrafındaki değişiklikler kullanıcıya ayrıca bildirildi.
- [ ] Görev `review` durumuna alındı. İnceleyen kullanıcıdır, çünkü değişiklikler tez içeriğine dokunuyor.

## Kontrol edilecek iddialar

1. **Bölüm 10:** "78 238 birimlik yazım sözlüğü korpusu" ifadesinin kaynağı belirtilmemiş. Bulunamazsa kullanıcıya sorulmalı.
2. **Bölüm 1:** 1945 reformunun tarihi (27 Şubat 1945) ve "наредба-закон" niteliği. Bu paragrafı kullanıcı yazdı.
3. **Bölüm 1:** Reformun "Sovyet dil politikasının güçlü etkisiyle" yapıldığı iddiası. Tartışmalı bir görüş, kaynak gerekiyor ya da yumuşatılmalı.
4. **Kaynakça:** "Закон за транслитерацията, ДВ бр. 19 от 13.03.2009" künyesi.
5. **Bölüm 2:** Banat normunda `ъ` yazımı. Bugünkü tablo `a` gösteriyor, Rill'in 1866 kitabının adında ise `â` var (`Bâlgàrskutu`). Tez şu an yalnızca `a` diyor.
6. **Bölüm 9 ve kaynakça:** Daničić'in 1878 önerisi ve Broz'un 1892 tarihli `Hrvatski pravopis` künyesi.
7. **Kaynakça:** Hanulíková ve Hamann (2010), JIPA 40(3), sayfa 373–378.

## Notlar

Web araştırması gerektirdiği için Claude'a önerildi. Codex'te web araması varsayılan olarak kapalı olabilir.

## Devir notu

## İnceleme
