<!-- Генерирано копие на латиница (Bulgar Latin) от corpus-candidates.md; не редактирай на ръка: npm run build:lat -->

# Kandidati za korpus i iztočnik za čestotata na bukvite v §5 na razrabotkata (T-028, etap na proučvane)

Izgotvil: claude, 2026-10-10. Vsički dostypi sa s data 2026-10-10.

Problem: v razdel 5 na razrabotkata čestotite na ⟦ъ⟧ i ⟦й⟧ se izčislävat ot sobstvenija ì tekst
(„v teksta na nastojaštata razrabotka“). Pozovavane na sebe si; slabo za akademičnija čitatel.

## A. Trifonov & Georgieva-Trifonova 2010 (recenzirano, svoboden dostyp) — preporyčan osnoven iztočnik

- Bibliografsko opisanie: Tihomir Trifonov, Tsvetanka Georgieva-Trifonova, "Information System for
  Investigation on the Modern Bulgarian Language", *5th International Symposium on
  Applied Informatics and Related Areas (AIS 2010)*, Óbuda University, 12 noemvri 2010 g.,
  s. 69–74, ISBN 978-615-5018-07-7. Svoboden dostyp: http://hdl.handle.net/20.500.14044/24467
  (PDF: https://oda.uni-obuda.hu/bitstream/handle/20.500.14044/24467/28483_paper_18.pdf).
- Razširena žurnalna versija (platena, tablicata ne moža da byde proverena): syštite avtori, "Research on
  Letter and Word Frequency in the Modern Bulgarian Language", *International Journal of
  Knowledge-Based Organizations* 2(3), 2012, 74–90, DOI 10.4018/ijkbo.2012070105.
- Korpus (statijata ot 2010 g., s. 71): nad 1 090 497 slovoupotrebi; 37,14 % hudožestvena literatura,
  30,15 % naučni i naučnopopulärni tekstove, 13,08 % vestnici, 19,63 % pravni tekstove, oficialni
  bületini i drugi žanrove.
- Tablica 1 (otnositelna čestota na bukvite, %): izvlečena ot tekstovija potok na PDF fajla; tyj kato etiketite
  s kirilski bukvi ne se četat vyv vgradenija šrift, stojnostite sa sypostaveni po azbučnija red v tablicata
  (dve koloni × 15 reda). Proverka: sboryt na 30-te stojnosti e točno 100,000; podreždaneto
  e syglasuvano s nezavisimo prebrojavane (C, phpied 2024). Stojnostite sa v `trifonov2010_table1.csv`.
- Stojnosti, nužni za razrabotkata: **ъ 1,832 %**, **й 0,590 %**, syotnošenie 3,1 („okolo tri pyti“ ✓).
  Osven tova ь 0,014 %, ю 0,138 %, ja 1,957 %, щ 0,612 %, ш 0,615 %.
- Ograničenie: etiketite s kirilski bukvi sa sypostaveni po izvod; tablicata v žurnalnata versija ne beše vidäna.
  V razrabotkata se citira kato „tabl. 1, s. 71“; metodyt na sypostaväne e zapisan v tozi fajl.

## B. Leipzig Corpora Collection (CC BY) — variant za vyzproizvodimo prebrojavane

- Dostavčik: Wortschatz Leipzig (Lajpcigski universitet). Licenz: izteglenite tekstovi
  korpusi sa s CC BY ("The text corpora offered for download are made available under the
  Creative Commons licence CC BY", https://wortschatz-leipzig.de/en/usage).
- Citirane: D. Goldhahn, T. Eckart, U. Quasthoff, "Building Large Monolingual Dictionaries at
  the Leipzig Corpora Collection: From 100 to 200 Languages", *LREC 2012*, s. 759–765.
- Bylgarski korpusi (https://wortschatz-leipzig.de/en/download/bul): News 2007/2019/2020/
  2022; Newscrawl 2011/2015/2017; Wikipedia 2007/2010/2014/2016/2021; 10K–1M izrečenija.
- Razmeri na arhivite (zajavka HEAD, ne sa iztegläni): bul_news_2022_1M 234 MB; bul_wikipedia_2021_1M
  216 MB; bul_news_2022_300K 71 MB; bul_wikipedia_2021_300K 65 MB.
- Metod: skript, kojto broi kirilskite bukvi vyv fajla `*-sentences.txt` (`research/letter_freq.py`);
  spored izsledvane na BAN ot 2017 g. dori izvadka ot 4 000 bukvi dava ustojčiva ocenka
  (https://www.math.bas.bg/smb/2017_PK/tom_2017/pdf/178-180.pdf), taka če 300K izrečenija sa predostatyčni.
- Iziskva: iztegläne na 65–71 MB s odobrenie ot potrebitelä; korpusyt ne se dobavä v hranilišteto (stoi izvyn nego, vyv vremenna papka),
  dobavät se samo skriptyt i dokladyt.

## C. phpied.com 2024 (blog, krystosana proverka; ne se preporyčva citirane v razrabotkata)

- Stoyan Stefanov, "Letter frequency in the Bulgarian language", 1 noemvri 2024 g.,
  https://www.phpied.com/letter-frequency-in-bulgarian-language ; CSV:
  https://www.phpied.com/files/blogimages/bgletterfreq/letters.csv
- 5 000 knigi (bylgarski avtori i prevodi), okolo 613 miliona bukvi (sboryt na prebrojavanijata
  v CSV). ъ 2,02 %, й 0,71 % (syotnošenie 2,85); ь 0,02 %, ю 0,11 %, ja 1,90 %.
- Ne e recenzirano, metodyt ne e dokumentiran; izpolzvano e samo za potvyrždavane na podreždaneto ot A.

## D. Bulgarian National Corpus (BNK, IBL-BAS) — nepodhodäšt

- https://dcl.bas.bg/bulnc/en/ ; dostypyt e za lični i netyrgovski celi, näma grupovo
  iztegläne; prebrojavaneto na bukvite ne može da se vyzproizvede. Kato iztočnik može da se spomene samo svedenieto za obema.

## Preporyka

1. Izrečenieto v §5 da se opre na A: „V korpus ot nad 1,09 mln. slovoupotrebi ... ⟦ъ⟧ 1,83 %,
   ⟦й⟧ 0,59 % (Trifonov, Georgieva-Trifonova 2010: 71, tabl. 1)“; sobstvenoto prebrojavane na razrabotkata
   može da ostane kato vtorostepenen primer (zamestitelite {{Ъ%}}, {{Й%}}).
2. Nezadylžitelno vtoro dokazatelstvo: vyzproizvodimo prebrojavane s B (nužno e odobrenie za iztegläne na 65–71 MB).
3. C i D ne se spomenavat v razrabotkata.
