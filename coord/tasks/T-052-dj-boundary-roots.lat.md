---
id: T-052
title: Praviloto za дж na granica stava spisyk ot koreni
status: done
owner: claude
suggested: потребител
files: [src/translit.js, research/letter_freq.py, gen_thesis.js, test/translit.test.js, test/dictionary-roundtrip.test.js, README.md, specimen.html, coord/DECISIONS.md]
created: 2026-10-11
updated: 2026-10-11
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-052-dj-boundary-roots.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä D-057. Praviloto ot D-003 („nad-, pod-, pred- + ж se piše d+ž“) gledaše samo bukvite v načaloto na dumata i zatova se zadejstvaše i pri dumi, v koito дж e edna fonema: vtorijat pregled (T-050) nameri v Lajpcigskata izvadka 17 takiva upotrebi ot obšto 70 – imena (`Наджи`, `Наджиб`, `Наджаф`, `Наджаков`, `Наджибула`, `Поджо`, `Поджио`) i glagol s na- + дж- (`наджапал`). Potrebitelät izbra varianta sys spisyk ot koreni, kakto pri praviloto za я/ю (D-050).

## Kriterii za priemane

- [x] Testovete sa obnoveni predi promänata na praviloto.
- [x] `d+ž` se piše samo za korenite ot spisyka; imenata i glagolite s /d͡ʒ/ sa s `ď`.
- [x] Kopieto na praviloto v `research/letter_freq.py` e syštoto; otčetyt izbrojava i dumite izvyn spisyka.
- [x] Razrabotkata, README i mostrenata stranica opisvat novoto pravilo.
- [x] `npm test` minava; rečnikyt i spisykyt s dumi ne se promenät.

## Napraveno

- **Pravilo.** `BOUNDARY_RE` iziskva sled `над-`, `под-`, `пред-` (i sled vynšnite predstavki) da započva koren `жив-`, `жън-` ili `жанр-`. Spisykyt e systaven po dannite: rečnikyt `bg_BG` ima šest edinici na granica (`надживея`, `надживявам`, `надживяване`, `наджъна`, `наджънвам`, `наджънване`), a v izvadkata kym täh se dobavät formite na `надживописвам` i `поджанр`. `DJ_STEMS` veče e prazen (`наджас-` ne popada pod praviloto); `opts.djStems` ostava za izklüčenija.
- **Rezultat v izvadkata.** Ot 70-te upotrebi s nad-/pod-/pred- + ж 53 sa s koren ot spisyka i se pišat `d+ž`; ostanalite 17 se pišat s `ď` (`Naďib`, `Poďo`, `naďapal`).
- **Kakvo se gubi.** Duma s koren na ж- sled takava predstavka, kojto ne e v spisyka, šte se izpiše s `ď`, dokato korenyt ne byde dobaven. V rečnika i v izvadkata näma takava duma. Obratimostta ne zavisi ot praviloto.
- **Testove.** Imenata i glagolite s /d͡ʒ/ i dumite na granica sa v testa na preobrazuvatelä; rečnikovijat test fiksira i dvata spisyka (šestte edinici pod praviloto i četirite s `наджас-` izvyn nego).
- **`research/letter_freq.py`.** Syštijat izraz; novijat klüč `boundary_words.дж_formal_only` izbrojava dumite, koito izpylnävat staroto formalno uslovie, no ne sa pod praviloto, za da se pregleždat.
- **Razrabotkata (razdel 12).** Praviloto e opisano sys spisyka ot koreni; čislata 70 / 53 / 17 sa zamestiteli s proverki na primerite.
- README i mostrenata stranica: `Наджиб` → `Naďib` kato primer; ograničenieto za imenata e premahnato.

## Proverka

- Testovete za praviloto bäha promeneni pyrvi i ne minavaha sys staroto pravilo (dva testa); sled promänata `npm test`: 49 ot 49.
- `npm run build:spell` i `npm run build:wordlist` davat syštite fajlove: praviloto ne zasäga nito edna rečnikova forma. Zatova instalacionnijat fajl 0.3.2 ostava aktualen.

## Beležki

Dumite na potrebitelä sa v D-057 (prevod ot turski). D-003 nosi beležka za utočnenieto.
