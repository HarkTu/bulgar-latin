# Bulgar Latin sözcük listesi

Üretilmiş dosyalardır; elle düzenlenmez. Kaynak: `data/bg_BG/bg_BG.dic` (bkz. `data/bg_BG/SOURCE.md`).
Üretim: `npm run build:wordlist` (`gen_wordlist.js`), dönüştürücü `src/translit.js`.

| Dosya | İçerik |
|---|---|
| `bg_Latn.tsv` | Latin biçim, sekme, Kiril biçim; kaynak sırasıyla, 78 238 satır |
| `bg_Latn.txt` | yalnız Latin biçimler, satır başına bir sözcük |

Betik her sözcük için gidiş-dönüşü ve iki Kiril sözcüğün aynı Latin biçime düşmediğini denetler;
biri bozulursa dosya üretilmez.

**Bu bir yazım denetimi sözlüğü değildir.** Yalnız sözlük birimleri çevrilmiştir; Hunspell ek
bayrakları ve çekim kuralları (`.aff`) aktarılmamıştır.

Lisans: kaynak sözlükle aynı, GNU GPL v2 (`COPYING`). Dönüştürücü kuralı değişirse liste yeniden
üretilip kaynakla birlikte commit edilir.

## Yazım denetimi sözlüğü (`hunspell/`)

| Dosya | İçerik |
|---|---|
| `hunspell/bg_Latn.dic` | Latin yazımlı sözlük birimleri, Hunspell bayraklarıyla |
| `hunspell/bg_Latn.aff` | Latin ek kuralları, `TRY`, `KEY`, `MAP`, `REP` |

Üretim: `npm run build:spell` (`gen_spell.js`). Kaynak: `data/bg_BG/bg_BG.dic` ve `bg_BG.aff`.

**Yöntem.** Kiril ek kuralları doğrudan çevrilemez: я/ю Latin'de önceki harfe göre ä/ü ya da ja/ju
olur. Betik önce her sözcüğün bütün çekimli biçimlerini Kiril kurallarla açar, kökü ve her biçimi
dönüştürücüden geçirir, Latin kuralı ikisinin farkından türetir ve türetilen kuralları aynı köklere
yeniden uygulayarak sonucu denetler. Tutmayan sözcükler bayraksız yazılır, biçimleri tek tek eklenir.
En sonda sözlüğün tanıdığı küme, Kiril sözlüğün tanıdığı kümenin Latin karşılığıyla birebir
karşılaştırılır; eşit değilse dosya yazılmaz.

**Sayılar (2026-10-11).** Tanınan biçim 867 136; `.dic` satırı 104 873; Latin kural 6 631;
bayraksız açılan sözcük 501. Açılan 867 136 Kiril biçimin 867 135'i gidiş-dönüşte korunur ve hiçbiri
çakışmaz.

**Kaynaktan sapmalar.**
- Dışarıda bırakılan: `хвърлейа`. Kaynak ek kuralının ürettiği hatalı biçimdir (doğrusu `хвърлея`).
- Eklenen: `ѝ` → `ì`. Kaynak sözlükte yoktur.

**Gerçek motorla deneme (2026-10-11).** Notepad++ 8.9.8 (x64) ve DSpellCheck 1.5.0 eklentisiyle
(Hunspell motoru) denendi: iki dosya `%APPDATA%/Notepad++/plugins/config/Hunspell/` altına kopyalandı,
eklenti sözlüğü kendiliğinden seçti. Doğru yazılmış iki Bulgar Latin cümlesinde hiçbir sözcük
işaretlenmedi; `Sofiä`, `äbylka`, `obäva`, `şastie`, `kashta`, `jabilka`, `stolitsa`, `shtastie`,
`Bulgaria` yazımlarının hepsi ve aynı dosyadaki Türkçe sözcükler işaretlendi. Öneri listesi ayrıca
denetlenmedi.

**Firefox tabanlı tarayıcılar (2026-10-11).** Floorp 157.0.1 ve Zen 1.23.2b ile denendi.
Çalışan yöntem: iki dosya `bg-Latn.dic` ve `bg-Latn.aff` adıyla bir klasöre konur ve tarayıcıda
`spellchecker.dictionary_path` tercihi o klasöre ayarlanır (`about:config` ya da profildeki `user.js`):

```
user_pref("spellchecker.dictionary_path", "C:\\ProgramData\\BulgarLatin\\hunspell");
```

`lang="bg-Latn"` taşıyan bir metin alanında sözlük kendiliğinden seçilir; başka sayfalarda sağ tık →
Diller menüsünden seçilir. Geçici profillerle denendi: doğru iki cümlede işaret yok, dokuz yanlış ya
da eski yazımın hepsi işaretli. Kullanıcının kendi Floorp ve Zen profillerinde, numune sayfasının Latin
kutusunda da doğrulandı (kullanıcı bildirimi, 2026-10-11; Floorp'ta `Sofiä` işaretlendi). Çalışmayan yöntem: dosyaları tarayıcının kurulum klasöründeki
`dictionaries/` altına koymak (Floorp'ta denendi; sözlük yüklenmedi, İngilizce sözlük kullanıldı).

**Sınırlar.** Otomatik test (`test/spell.test.js`) gerçek motoru değil, bağımsız bir denetleyiciyi
kullanır. LibreOffice'te denenmemiştir; kurulabilir paket (`.oxt`, `.xpi`) üretilmemiştir. Tireleme ve eş anlamlılar sözlüğü yoktur.

`hunspell/stats.json`: üretim sırasında yazılan sayılar (kaynak birim, açılmış Kiril biçim, gidiş-dönüşte korunan, geri dönmeyenler, шт/йа/йу içeren biçimler). Tez §12 ve `test/dictionary-roundtrip.test.js` bu dosyayı okur; test aynı sayıları bağımsız hesaplayıp karşılaştırır.

Lisans: GNU GPL v2 (`COPYING`).
