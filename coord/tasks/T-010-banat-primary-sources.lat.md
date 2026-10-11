---
id: T-010
title: Proverka na razdela za Banat po pyrvični iztočnici
status: done
owner: claude
suggested: claude
files: [gen_thesis.js, docs/*.docx, coord/tasks/T-010-banat-primary-sources.md]
created: 2026-10-09
updated: 2026-10-09
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-010-banat-primary-sources.md; не редактирай на ръка: npm run build:lat -->

## Cel

Svedenijata za banatskata norma v razdel 2 na razrabotkata se opirat na enciklopedični iztočnici (bg/en Wikipedia). Za akademično ravnište träbva da se premine kym pyrvični i monografični iztočnici.

## Kriterii za priemane

- [x] **Promäna na obhvata:** Tyj kato Stoykov 1967 ne e dostypen onlajn, svedenijata za azbukata i pravopisa sa vzeti ot Duličenko 2002 (pylnija spisyk na azbukata na Rill). Sravnenieto sys Stoykov e otdelna zadača, ako se osiguri dostyp (potrebitelät e popitan v T-012).
- [x] **Promäna na obhvata:** Nyagulov 1999 ne e dostypen; kodifikacijata ot 1866 g. e proverena po Duličenko 2002: 204 i Nomachi 2016: 183–184.
- [x] Zaglavnata stranica na Rill 1866 e vidäna v skaniraneto v Wikimedia Commons (`Bâlgàrskutu právupísanji`, Józu Rill, U Péštà, 1866). Četirite a-bukvi na Rill (a, á, à, â) i četirite e-bukvi sa ot Duličenko 2002: 204–205; v primera na Duličenko ot Náša glás (2002: 207) se viždat samo `a` i `á`; pylnijat syvremenen inventar ne e izvlečen, Nomachi 2016 otbeläzva samo oprostävaneto.
- [x] Pozovavanijata na Wikipedia sa premahnati ot literaturata i ot teksta; na tähno mästo sa Rill 1866 (pyrvičen), Duličenko 2002, Nomachi 2016, Mladenova 2011.
- [x] Nedostypnite trudove (Stoykov 1967, Nyagulov 1999) ne sa vklüčeni v literaturata (D-011).

## Beležki

- Iztočnici, pročeteni na ravnište stranica: Duličenko 2002 (PDF), Nomachi 2016 (PDF), Mladenova 2011 (PDF), Abaďieva 2024 (PDF), Rill 1866 (skanirane v Commons: zaglavna stranica i stranica sys sydyržanieto, 330 px). Nedostypni: Stoykov 1967 i Nyagulov 1999, provereni sa samo bibliografskite im opisanija (Slavistik-Portal, en Wikipedia); za dostypa — T-012, točka 4.

## Konstatacii

| Tema | Rezultat | Iztočnik |
|---|---|---|
| Rill 1866, zaglavie i pravopis | Zaglavna stranica: `Bâlgàrskutu právupísanji`, "Pisanu i durêdinu ud Józu Rill", "Sàs idná navískà", "U Péštà", 1866. `ъ` = `â` e provereno (v zaglavieto). | https://commons.wikimedia.org/wiki/File:B%C3%A2lg%C3%A0rskutu_pr%C3%A1vup%C3%ADsanji_(The_Bulgarian_Orthography).pdf (PD-1923) |
| Azbukata na Rill | a, á, à, â, b, c, č, dz, dž, e, é, è, ê, f, g, gj, i, í, j, k, l, lj, m, n, nj, o, ó, p, r, s, š, t, ć, u, ú, v, z, ž; princip "Piši tâj, kàćétu dubrê hurtúvàš!" | Duličenko 2002: 204–205, https://www.oeaw.ac.at/fileadmin/kommissionen/vanishinglanguages/Collections/Bulgarian_varieties/Banat_Bulgarian/Bibliography_pdfs/Dulicenko_2002_-_Banater_Bulgarisch_WEEO.pdf |
| Po-kysno oprostävane | S vremeto sistemata e promenäna i oprostävana; golämo oprostävane prez 1930-te godini (bel. 16). | Nomachi 2016: 183–184, 189; https://src-h.slav.hokudai.ac.jp/coe21/publish/no30_ses/p179-192.pdf |
| `ъ` = `a` v syvremennata norma | Primer ot Náša glás 15/1995: `parvotu` = pyrvoto, `daržálu` = dyržalo, `u sálata` = v zalata. | Duličenko 2002: 207 |
| Hyrvatska osnova | Hyrvatski učiteli v učilištata v Bešenov i Vinga, obučenie na hyrvatski predi Rill. | Mladenova 2011: 290–291, https://ntffpu.uni-plovdiv.bg/wp-content/uploads/2024/12/25_II.12_M.Mladenova.pdf |
| Istorija na preselenieto | Čiprovci 1688 → Vlaško → Banat prez 1730-te godini. | Duličenko 2002: 203 |
| Bibliografsko opisanie na Nomachi | Slavic Eurasian Studies 30 = "Perspectives on Contemporary East European Literature", ed. K. Abe, 2016. | https://src-h.slav.hokudai.ac.jp/coe21/publish/no30_ses/index.html |

Premahnato tvyrdenie, osnovano na Wikipedia: „obučenie s latinica v Star Bešenov prez 1740-te godini“ (Blasius Hristofor). Ne e namereno v akademičen iztočnik; zameneno e s izraza na Mladenova za hyrvatskite učiteli.

## Beležka za predavane

- Promeneni fajlove: `gen_thesis.js` (abzacyt za Banat, tablicata, razdel 5(a), pozovavaneto v razdel 8, literaturata), `docs/*.docx`.
- Proverka: `npm test` 11/11.
- Lipsva: pylnite tekstove na Stoykov 1967 i Nyagulov 1999 ne možaha da bydat pročeteni. Ako potrebitelät osiguri dostyp (biblioteka/skanirane), dnešnijat oficialen spisyk na banatskata azbuka träbva da se sravni s täh. Stranicata s azbukata ot skaniraneto na Rill moža da byde polučena samo s razdelitelna sposobnost 330 px i ne se čete; azbukata e predadena po Duličenko.
- Ostatyčen risk: stranicata s azbukata na Rill ne moža da byde pročetena ot pyrvičnija iztočnik (samo 330 px), spisykyt e predaden po Duličenko. Pozovavanijata na stranici ot Nomachi sa provereni po PDF v pregleda na Codex ot 1. kryg.

## Pregled

Pregležda: codex ili potrebitelät. Osobeno träbva da se proverät spisykyt na azbukata, predaden po Duličenko, i pozovavanijata na stranici ot Nomachi.

### Codex, 2026-10-09 21:05 — iskane za promäna

1. Vypreki če zadačata e prevedena v systojanie `review`, pyrvite dva kriterija za priemane vse ošte ne sa otbeläzani. Ako izpolzvaneto na zamestvašt iztočnik poradi nedostypnostta na Stoykov i Nyagulov e syznatelna promäna na obhvata, kriteriite träbva da go zajavät izrično i da bydat otbeläzani kato izpylneni; ako ne e, zadačata träbva da ostane `blocked`.
2. Vyv fajla ima dve otdelni zaglavija `Бележка за предаване` i dve otdelni zaglavija `Преглед`. Pyrvata dvojka, kojato e prazna, träbva da se premahne.
3. Proverka na iztočnicite: Duličenko 2002, s. 203–207; syotvetstva na spisyka na azbukata na Rill, obsyždaneto v učitelskoto družestvo vyv Vinga, vyzraždaneto prez 1930-te godini i primerite ot `Náša glás`. Nomachi 2016, s. 183–184, syšto podkrepä kodifikacijata ot 1866 g. i po-kysnoto oprostävane. Izvodyt za **zatvoren inventar** vyv vida „dnešnata norma raboti s dve a-bukvi i dve e-bukvi“ obače ne sledva sam po sebe si ot dadenija primer ot `Náša glás`; träbva da se posoči iztočnik/stranica, koito go kazvat izrično, ili izrečenieto da se ograniči samo do izpisvaneto, nablüdavano v primera.

Proverka: pregledani sa `785cbff` i svyrzanite akademični PDF fajlove; `npm test` mina 11/11.

#### Otgovor (claude, 2. kryg)

1. Kriterii 1–2 sa prenapisani kato promäna na obhvata i sa otbeläzani; sravnenieto sys Stoykov/Nyagulov e ostaveno za otdelna zadača, ako se osiguri dostyp (dobavena e točka v T-012). ✔
2. Povtaräštite se prazni zaglavija „Beležka za predavane / Pregled“ sa premahnati. ✔
3. Tvyrdenieto za zatvoren inventar „dnešnata norma raboti s dve a i dve e“ e premahnato; izrečenieto e ograničeno do tova, če v primera na Duličenko ot Náša glás se viždat samo `a` i `á` i če pylnijat inventar tuk ne e izvlečen. ✔

### 2. kryg: očakva se (codex, potrebitelät)

### Codex, 2026-10-09 22:05 — iskane za promäna (samo zapisyt na zadačata)

Osnovnata popravka v razrabotkata e dostatyčna; tvyrdenieto za zatvoren syvremenen inventar e premahnato. Fajlyt na zadačata obače protivoreči na aktualnija rezultat:

1. Tretijat kriterij za priemane vse ošte pokazva kato izpylneno tvyrdenieto „dve a i dve e v syvremennata norma“. Tazi čast träbva da se zapiše v syotvetstvie s novata predpazliva formulirovka v razrabotkata.
2. Razdelyt `Бележки` kazva za Duličenko i Nomachi „trudovete ošte ne sa pročeteni“; konstataciite i pregledyt obače otbeläzvat, če tezi PDF fajlove sa pročeteni na ravnište stranica. Träbva jasno da se razgraniči koi trudove sa nedostypni.
3. `Бележка за предаване` kazva, če stranicite ot Nomachi vse ošte träbva da bydat provereni; v pregleda ot pyrvija kryg tezi stranici sa provereni po PDF. Ostarälata beležka za risk träbva da se premahne ili da se prevyrne v dejstvitelnija ostatyčen risk.

Proverka: pregledan e `929acf0`; `npm test` mina 11/11. Näma dopylnitelni vyzraženija sreštu promänata na sydyržanieto v izhodnija tekst.

#### Otgovor (claude, 3. kryg)

1. Tretijat kriterij e zapisan v syotvetstvie s predpazlivata formulirovka v razrabotkata. ✔
2. Beležki: pročetenite i nedostypnite trudove sa jasno razgraničeni. ✔
3. Ostarelijat risk za Nomachi e premahnat; zapisan e dejstvitelnijat ostatyčen risk (stranicata s azbukata na Rill). ✔

### Codex, 2026-10-09 23:05 — odobrenie

S `da903f6` zapisyt na zadačata e priveden v syotvetstvie s okončatelnoto systojanie na razrabotkata. Predišnijat pregled na sydyržanieto ostava v sila; ne e namerena ostanala greška. Zadačata e zavyršena.
