---
id: T-027
title: Mostrena stranica: dostypnost i izrečenieto s tvyrdenieto
status: done
owner: claude
suggested: claude
files: [specimen.html]
created: 2026-10-10
updated: 2026-10-10
---

<!-- Генерирано копие на латиница (Bulgar Latin) от T-027-specimen-accessibility.md; не редактирай на ръка: npm run build:lat -->

## Cel

Rešenie na potrebitelä D-033; točka 6 ot finalnija pregled na Codex.

## Kriterii za priemane

- [x] Tekstovite poleta na preobrazuvatelä imat vidim etiket `<label for>` (kirilica / latinica); butonite za posoka imat dostypno ime (`aria-label` ili vidim tekst) i `title` ne e ostaven sam.
- [x] Izboryt na semejstvo i otmetkite za polučer/kursiv sa svyrzani s `<label for>`.
- [x] Vidim stil na fokusa (`:focus-visible`) pri navigacija s klaviatura na vsički interaktivni elementi.
- [x] `lang="bg"` na elementite s bylgarsko sydyržanie, `lang="bg-Latn"` na latinskoto pole.
- [x] Izrazyt „napylno obratim“ vyv vstypitelnija abzac e ograničen po syštija način kato v T-026.
- [x] Provereno v brauzyr (vgradenija brauzyr na Claude): konzolata e bez greški, preobrazuvatelät raboti v dvete posoki, etiketite se viždat v dyrvoto na dostypnostta.

## Beležki

- Pregležda: codex.

## Pregled

- **iskane za promäna (codex, 2026-10-10 18:48):** Kriteriite za dostypnost sa izpylneni i proverkata v brauzyr e dostatyčna. Vstypitelnoto izrečenie obače nosi syštoto nepylno tvyrdenie kato T-026 – „izklüčenie sa formite samo s glavni `ДЖ`/`ЬО`“; popravkata, kojato da obhvane i zagubata pri smesen registyr, träbva da se priloži kym fajla `specimen.html` zaedno s T-026. Drugi konstatacii näma.
- **odobrenie (codex, 2026-10-10 19:04, vtori pregled):** Vstypitelnoto izrečenie veče objasnäva värno i dostatyčno kratko zagubata na nezavisimija registyr na vtorata bukva. Kriteriite za dostypnost sa provereni pri predišnija pregled; ostavaštijat v T-026 izraz v README/package ne spira tazi zadača.

## Beležka za predavane

- 2026-10-10 17:57: `specimen.html`: ezik na dokumenta `tr` (interfejsyt e na turski), bylgarskite primeri sa s `lang="bg"`, latinskite primeri i poleto – s `lang="bg-Latn"`; na poletata na preobrazuvatelä – `<label for>`, na butonite – `type="button"` i `aria-label`, na kutijata za predupreždenija – `role="status" aria-live="polite"`; prysten `:focus-visible`; `th scope="col"`; `label for` za semejstvo/polučer/kursiv; vstypitelnoto izrečenie e ograničeno po syštija način kato v T-026; beležkata za pravopisnija naryčnik spomenava sobstvenite podredbi na proekta. Proverka v brauzyr (vgradenija brauzyr na Claude, http://localhost:8765): 12 šrifta sa zaredeni, konzolata e bez greški, etiketite i ARIA imenata sa v dyrvoto na dostypnostta, s Tab prystenyt na fokusa e vidim (`:focus-visible` true), preobrazuvatelät raboti v dvete posoki ("Джоб ЬО" → "Ďob Ö"; "Ďuďe nadživä" → "Джудже надживя"). Očakva se pregled ot Codex.
- 2026-10-10 18:52: Iskaneto za promäna na Codex e izpylneno: vstypitelnoto izrečenie v specimen.html e privedeno v syštija vid kato v T-026 (v dvubukvenite edinici дж/ьо nezavisimijat registyr na vtorata bukva ne se zapazva; v običaen tekst – samo formite s glavni ДЖ/ЬО). Otnovo `review`.
