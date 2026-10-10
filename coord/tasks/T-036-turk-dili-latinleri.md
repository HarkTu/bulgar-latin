---
id: T-036
title: Tez: Türk dili latinleştirmeleri (§2), ä/ö/ü ve ş kaynak anlatımı (§7, §8)
status: done
owner: claude
suggested: claude
files: [gen_thesis.js, docs/*.docx, specimen.html]
created: 2026-10-10
updated: 2026-10-10
---

## Amaç

Kullanıcı kararı D-041. Doğrulanan olgular (erişim 2026-10-10): Tatar Latin yasası 15.09.1999 № 2352 (34 harf + apostrof; Ə Ɵ Ꞑ ile); FZ 11.12.2002 № 165-ФЗ; KS RF 16.11.2004 № 16-П; 22.01.2005'ten itibaren resmî değil; Tataristan yasası 12.01.2013 № 1-ЗРТ (24.12.2012'de kabul) 34 harfli Latin alfabesini (Ä Ñ Ö ile) yurttaş başvuruları için tanıyor; Başkurt Latin 6.07.1930 onay, 1940 Kiril, Ç 1933'te kaldırıldı, harfler Ə Ɵ Ƣ Đ Ꞑ Ƶ; Gagauz Latin: Moldova Parlamentosu 1421/13.05.1993 ve 816/24.04.1996, 31 harf (Ä Ö Ü Ê Ţ). Kaynaklar: yasa künyeleri + ru/en Vikipedi sayfaları (прегледан 10.10.2026); 1999 yasasının PDF'i (gossov.tatarstan.ru) erişilemedi.

Düzeltme: sohbette Başkurtça için "ö, ü kullanır" demiştim; doğrulama bunu çürüttü (Başkurt yanalif Ɵ ve Y kullanır). Tezde yalnız doğrulanan hâl var.

## Kabul ölçütleri

- [x] §2 yeni paragraf; 8 yeni kaynakça girdisi (Башкирская письменность 2026, Закон РТ 1999, Закон РТ 2013, КС РФ 2004, Татарская письменность 2026, ФЗ 2002, Gagauz alphabet 2026, Parlamentul Republicii Moldova 1993). Yasa numaraları ⟦⟧ ile Latin sürümde Kiril kalır.
- [x] §7: ä/ö/ü örneği Gagauz ve Tatar latinleri; Türk alfabesi yalnız ö/ü ve daha düşük öncelik; ses değeri farkı açık.
- [x] §8: giriş cümlesine Romen örneği + Türk seditli kodlama (font desteği).
- [x] specimen.html tablo kaynak sütunu uyumlu; docx yeniden üretildi; `npm test` 21/21.
- 2026-10-10 21:43: Kullanıcı isteğiyle §6'ya ç alternatifi paragrafı: ç'nin /t͡ʃ/ kullanıldığı alfabeler (Arnavutça, Türkçe, Azerbaycanca, Tatarca, Gagauzca; mevcut kaynaklar) ve č'nin seçilme gerekçesi (hašek ailesi bütünlüğü, Slav önceliği); ş ile karşıtlık. Docx yeniden üretildi.
- 2026-10-10 21:46: Font kapsam raporu güncel fontlarla yenilendi (246 yüz / 432 yüz / 395 dosya): ş 245, ș 191, ţ 245, ț 183. §8 sayıları güncellendi, ţ/ț karşılaştırması eklendi, (2) gerekçesi tüm Türk dili latinleri örneğine bağlandı. Docx yeniden üretildi.
- 2026-10-10 21:48: §9'a ď şrift desteği: 421 temel-Latin yüzde ď 248 (58,9 %), ť 246 (ď var ť yok: 2), č 256, ş 253, đ 263, ǆ 60 (14,3 %). Örneklem ölçütü §8'dekinden farklı (ď örneklemi tanımladığı için temel Latin ölçütü), metinde belirtildi.
- 2026-10-10 21:50: §8 reddedilen alternatiflerde ţ/ț genişletildi: kullanıldığı alfabelerde /ts/ (Romence, Moldovaca, Gagauzca), Romen okur için ц çağrışımı, š ailesinden kopma, eşit font desteği (245/245).
- 2026-10-10 21:54: Kullanıcı isteğiyle ş için 'Türk harfi' ifadeleri kaldırıldı: §4 tablosu, §8 (giriş, Източник и кодиране), §14 sonuç; README ve specimen. Kaynak anlatımı: Romen ⟦ș⟧ örneği, seditli biçim Tatar (Закон РТ 2013) ve Gagauz (Moldova 1993) latinleri; Romen basımında da virgül kod noktaları gelene kadar seditli biçim (Unicode 2013).
- 2026-10-10 21:55: Kullanıcı düzeltmesi: ş harfinin kaynağı yalnız Tatar ve Gagauz latinleri (seditli); Romen ⟦ș⟧ ayrı bir harf, yalnız ses emsali. §4, §8, §14, README, specimen.
- 2026-10-10 22:00: Gözden kaçan §4 tablo satırları (я, ю, ьо) düzeltildi: Tatar ve Gagauz latinleri (2, 4); я için Slovak etimolojik paralel notu kaldı.
