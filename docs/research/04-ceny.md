# 04. Price model for the online estimator

**STATUS: market-based assumptions, NOT Formatka's prices. The owner must approve or replace every number before publication.**
Researched 2026-12-30. PLN. Coefficients are net; client-facing results are gross.

Evidence labels: **[S]** sourced, **[D]** derived from a sourced figure, **[A]** my assumption, no source found.

## 1. Market prices found

Most sources are price portals and competitors' blogs, not audited data. Many do not state VAT. "Unstated" means treat it as +/-15%.

### Kitchens (PLN per running metre)

| Source, date | Basic | Mid | Premium | Scope / VAT |
|---|---|---|---|---|
| [ksmeble.pl](https://ksmeble.pl/blog/poradniki/ile-kosztuje-kuchnia-na-wymiar/), 2026-10-04 | 3,000-4,500 | 4,500-6,500 | 6,500-9,000; top tier 9,000-14,000+ | with installation, no appliances; VAT unstated |
| [formanufaktura.com](https://formanufaktura.com/ile-kosztuja-meble-na-wymiar-cena-zabudowy-2026/), 2026-01-06 | 2,400-3,200 | 3,300-4,800 | 4,900-7,500+ | worktop and installation generally in; its 4.2 m example is 23,250 gross (5,535/m) with LED and cargo |
| [wymierzone-meble.com.pl](https://wymierzone-meble.com.pl/cennik/), "2026" | 2,500-4,000 | 4,000-7,000 | from 7,000 | with installation, without worktop; VAT unstated |
| [platine.pl](https://www.platine.pl/ile-kosztuja-meble-na-wymiar-do-kuchni-ceny-i-czynniki-kosztowe/), 2026-12-22 | 1,500-2,500 | 2,500-4,000 | 4,000-7,000 | **gross**; worktop and installation extra. 4 m laminate kitchen incl. laminate top: 10,800 |
| [krystianmeblenawymiar.pl](https://krystianmeblenawymiar.pl/ile-kosztuja-meble-kuchenne-na-wymiar/), "2026" | 1,500-2,500 | 2,800-4,500 | 4,500-7,000+ | worktop and installation in; VAT unstated |
| [ilezametr.pl](https://ilezametr.pl/ile-kosztuje-stolarz-meble-na-wymiar-mieszkanie/), 2026-07-03 | 1,400-2,000 | 2,500-3,800 | 4,000-6,000+ | scope and VAT unstated |
| [kb.pl](https://kb.pl/aktualnosci/wnetrza/ceny-mebli-na-wymiar-w-2026/), 2026-02-08 | from 1,600 net | ~3,500 | 6,500-7,300 | mixed net / unstated |
| [cenauslug.pl](https://cenauslug.pl/poradniki/jakie-meble-kuchenne-na-wymiar-wybrac-drewno-fornir-lakier-czy-laminat), 2026-01 | laminate 2,800-3,800 | lacquer 4,200-6,000 | veneer 5,500-8,000 | installation extra; VAT unstated |

### Other furniture

| Item | Basic | Mid | Premium | Source |
|---|---|---|---|---|
| Wardrobe / closet, per m | 1,800-2,400 | 2,500-3,600 | 3,700-5,500 | formanufaktura (above) |
| Fitted wardrobe, per m | 1,300-2,000 | 2,200-3,200 | 3,200-4,500+ | ilezametr (above) |
| Hinged wardrobe 200 x 260 cm | 2,800-5,000 | 5,000-9,000 | - | wymierzone-meble (above) |
| Sliding wardrobe 200 x 260 cm | 3,500-6,000 | 6,000-11,000 | - | wymierzone-meble |
| Hinged per m / sliding per m2 | 1,328-1,950 / 1,297-1,850 | | | [cenauslug.pl](https://cenauslug.pl/przewodnik/szafy-i-zabudowy-wnekowe-na-wymiar), 2026-09 |
| Wardrobe, per m (2025) | 800-1,300 | 1,500-2,500 | 2,500-4,000 | [oferteo.pl](https://www.oferteo.pl/artykuly/projekt-szafy-na-wymiar), 2025-09-05 |
| Walk-in closet, 3-3.5 m | 5,000-8,000 | 9,000-15,000 | 20,000+ | ilezametr |
| Walk-in closet, one side, 2 m | 2,500-5,000 | 5,000-10,000 | - | wymierzone-meble |
| Vanity 80 cm with top | 2,000-3,200 | 3,200-4,500 | - | wymierzone-meble |
| Bathroom set (vanity, tall unit, wall unit, mirror) | 4,500-6,500 | 7,500-10,500 | 12,000-18,000 | [mebloweporady.pl](https://mebloweporady.pl/meble-lazienkowe-na-wymiar-cena/), 2026-08-29 |
| RTV wall, 3 m | 4,000-8,000 | 8,000-16,000 | - | wymierzone-meble |
| RTV wall, per m | 1,700-2,300 | 2,400-3,400 | 3,500-5,200 | formanufaktura |
| Desk in niche, 160 cm | 1,500-2,500 | 2,500-3,500 | - | wymierzone-meble (single source) |
| Hallway unit, 150 cm | 2,000-4,500 | 4,500-9,000 | - | wymierzone-meble |

### Components and services

| Item | Price found | Source |
|---|---|---|
| White laminated board 18 mm | 37.98-37.99 /m2 retail | [Castorama, Kronospan 8685](https://www.castorama.pl/plyta-laminowana-kronospan-biel-alpejska-8685sm-2800-x-2070-x-18-mm/5907555428516_CAPL.prd), [Leroy Merlin, Swiss Krono U511](https://www.leroymerlin.pl/produkty/plyta-meblowa-laminowana-biala-u511-18-mm-280x207-cm-swiss-krono-41349882.html); seen 2026-12-30 in search results |
| Wood-decor laminate 18 mm; HDF 3 mm | 37-55 /m2; 20-21 /m2 | [kb.pl](https://kb.pl/cenniki/produkty/plyty-osb-mdf-ceny/), 2025-05-26 |
| Egger F584 ST22, 18 mm | 263.12 gross per sheet = ~45 /m2 | [kb.pl](https://kb.pl/materialy-budowlane/plyty-budowlane/wybieramy-plyty-laminowane-rodzaje-ceny-zastosowanie-opinie-porady/), undated, search excerpt |
| Fronts, gross incl. 8% VAT, /m2 | acrylic 260-380; lacquered 270-450; veneer 500-900 | [kb.pl](https://kb.pl/cenniki/produkty/fronty-kuchenne/), 2026-01-07 |
| Lacquered MDF fronts, /m2 | 229-299, VAT unstated | [labi.pl](https://labi.pl/fronty-wysoki-polysk/), undated |
| New lacquered MDF fronts, /m2 | 380-480 net | [odnowafrontow.pl](https://odnowafrontow.pl/), 2026, search excerpt |
| Smooth matt lacquered MDF, retail shop | 699.90-879.90 net | [twojefronty.pl](https://twojefronty.pl/produkt/fronty-lakierowane-mdf-gladkie-mat-kolor/), search excerpt |
| Consumer price: lacquer / veneer fronts | 700-1,200 / 900-1,400 /m2 | krystianmeblenawymiar (above) |
| Cutting; edging, per m, net | 1.75; 3.00 | [krystalmeble.com](https://krystalmeble.com/poradnik/ciecie-plyt-oklejanie-cnc-dla-stolarzy/), 2026-12-23 |
| Cutting; edging, per m, net | 1.00; 1.59 | [mbjmeble.com.pl](https://mbjmeble.com.pl/cennik-i-uslugi/), (c) 2025 |
| Edging, gross, tape extra | 5.10-5.70 per m | [wior.pl](https://wior.pl/content/11-okleinowanie), search excerpt |
| Worktops | laminate 80-220 /m; HPL 150-450 /m; quartz 750-2,200 /m | [muratordom.pl](https://muratordom.pl/wnetrza/kuchnia/ceny-blatow-kuchennych-i-lazienkowych-2026-praktyczne-porownanie-materialow-aa-3uZw-WTBm-M6o2.html), 2026-06-09 |
| Compact 12 mm | 488-628 /m typical; 700-1,400 /m | [Leroy Merlin](https://www.leroymerlin.pl/produkty/blat-kuchenny-kompaktowy-dab-amondi-403c-65-5x307-cm-84690858.html); wymierzone-meble |
| Worktop fitting | laminate 80-150 /m; compact from 249 /m; stone from ~450 /m | [cenauslug.pl](https://cenauslug.pl/poradniki/od-czego-zalezy-cena-montazu-blatu-za-mb-w-odniesieniu-do-rodzaju-materialu); [Leroy Merlin](https://www.leroymerlin.pl/uslugi/montaz-blatu-kompaktowego.html) |
| Blum 110 hinge with plate; generic soft-close hinge | 24.98; 12.29 each | [Castorama](https://www.castorama.pl/zawias-puszkowy-nakladany-blum-110-z-prowadnica-1-sztuka/5901912872301_CAPL.prd); [OBI](https://www.obi.pl/p/2608438/domino-zawias-meblowy-cichy-domyk-do-drzwi-blizniaczych-fi-35-mm) |
| Hettich hinge (not Sensys) | 12.18 each | Kaufland marketplace, search excerpt |
| Blum Tandembox Antaro set | 139-198 gross; Tip-On 233-305 | [intar.pl](https://www.intar.pl/oferta/tandembox-antaro,1316), [wior.pl](https://wior.pl/szuflady-tandembox-antaro/1145-kompletny-tandembox-antaro-blum-bialy-l-500-wysokosc-d.html), [wiprumia.pl](https://wiprumia.pl/produkt/x-tbx-b-450-tbl-wkret-d-65/), search excerpts, some old |
| GTV Modern Box Square; Axis Pro 500 | from 79; 203-262 | [e-katalog.pl](https://e-katalog.pl/list/915/gtv/), search excerpt |
| Handle 160 mm | 8.40-26.29 each | [Leroy Merlin](https://www.leroymerlin.pl/produkty/uchwyt-meblowy-stilo-160-mm-czarny-85478295.html), Kaufland, search excerpts |
| Installation as a share of furniture value | 12-20%; Castorama 15% | [kb.pl](https://kb.pl/meble/inne-meble/cennik-skladania-mebli-zobacz-ile-kosztuje-montaz-mebli-w-calej-polsce/), 2026-01-07 / 2025-01-23 |
| Joiner's hour; material share of final price | 80-150 net; 40-60% | [alleremont.pl](https://alleremont.pl/poradniki/stolarz-cennik-2026.html), 2026-06 |
| Big-city premium over smaller towns | 15-25% | ilezametr |

**Not found:** a price list from Egger, Kronospan or Pfleiderer; Hettich Sensys/Atira prices; ball-bearing slide and wardrobe rail prices; any reliable figure for workshop markup. No Sierpc-specific prices were found, so no regional discount is applied.

## 2. VAT: 8% or 23%

**Conclusion: 8% is available, but conditional. It is not automatic for "custom furniture".**

8% applies when all of these hold:
1. The firm supplies one composite service: design, manufacture, delivery and installation.
2. The furniture is made to measure and permanently joined to the building's structural elements, so it is not usable elsewhere after dismantling.
3. The place is residential: a flat up to 150 m2 or a house up to 300 m2 of usable area. Above the limit, 8% covers only the proportional share (art. 41(12c)).

23% applies to freestanding furniture (desk, chest, movable RTV unit), furniture sold without installation, and commercial premises.

Sources:
- **Strongest and newest:** binding rate information (WIS) 0111-KDSB1-1.440.46.2026.4.JJ, 2026-06-08: kitchen, hallway wardrobe, bedroom wardrobe and bathroom furniture taxed at **8%** under art. 41(2) with art. 41(12) and art. 146ef(1)(2) of the VAT Act. In the described kitchen, wall units hang on dowels, base units stand on legs and the worktop is glued and sealed. The ruling excludes 8% if the furniture could be refitted elsewhere. [Eureka page](https://eureka.mf.gov.pl/informacje/podglad/695318), [full record](https://eureka.mf.gov.pl/api/public/v1/informacje/695318). The full record was read directly.
- NSA seven-judge resolution I FPS 2/13 (2013), relied on in that WIS.
- General interpretation PT3.8101.2.2020, 2020-05-27, read through [eGospodarka](https://www.podatki.egospodarka.pl/164263,Kiedy-8-stawka-VAT-na-trwale-zabudowy-meblowe,1,69,1.html) and [iFirma](https://www.ifirma.pl/blog/stawka-vat-na-trwala-zabudowe-meblowa-interpretacja-ogolna.html): conditions are cumulative and need case-by-case analysis; furniture held by hooks is 23%.
- Area limits and proportional split: [Infor](https://ksiegowosc.infor.pl/podatki/vat/stawki-vat/5351325,Stawka-8-VAT-w-budownictwie-mieszkaniowym.html), 2021-10-29; limits repeated in the 2026 WIS.

Caveats: a WIS protects only its applicant. The 8%/23% rates rest on the temporary art. 146ef, so the accountant should confirm them for 2027. Search also surfaced NSA judgments published in May and July 2026, but the court site could not be opened, so they are **not reviewed**. The firm can apply for its own WIS.

**Estimator rule:** ask "Gdzie będą stały meble?" and "Czy zabudowa będzie na stałe przymocowana do ścian?". Use 8% for a permanent fit-out in a qualifying home, otherwise 23%. Desks and freestanding items default to 23%. The same net job is 13.9% dearer at 23%.

## 3. Component coefficients (net PLN, low-high)

| Key | Unit | Standard | Komfort | Premium | Basis |
|---|---|---|---|---|---|
| board | m2 | 30-40 | 34-46 | 42-58 | [D] retail / 1.23; Premium [A] |
| front | m2 | 45-80 (laminate) | 230-340 (acrylic, smooth lacquer) | 360-500 (supermatt or milled lacquer, entry veneer) | [D]; Standard [A] includes extra handling |
| hdf | m2 | 16-20 | 16-20 | 18-24 | [D] |
| edge, incl. cutting | m | 5-6.5 | 5.5-7.5 | 7-9 | [D] services + tape [A] |
| worktop, incl. fitting | m | 160-300 (laminate) | 400-800 (HPL / compact) | 1,000-1,700 (quartz) | [D] |
| hinge | each | 8-13 | 13-20 | 18-24 | [D] |
| slide (drawer set) | set | 50-90 | 110-160 | 160-230 | [D] |
| handle | each | 8-16 | 12-24 | 20-40 | [D] / [A] |
| rod | each | 20-30 | 25-40 | 40-70 | [A] |
| cab: legs, connectors, hangers, plinth | cabinet | 25-35 | 30-45 | 40-60 | [A] |
| labM2: workshop labour | m2 board + front | 32-42 | 40-52 | 52-68 | [A] calibrated |
| labCab: workshop labour | cabinet | 130-175 | 165-220 | 210-280 | [A] calibrated |
| inst: installation | % of M + R | 12-14% | 12-14% | 12-15% | [S] 12-20% |
| fix: survey, design, transport | order | 400-600 | 500-800 | 700-1,100 | [A] |
| mk: overhead and profit | % | 20-25% | 20-26% | 22-28% | [A] calibrated |

Waste factors [A]: board 1.20, front 1.10, HDF 1.15, edging 1.10, worktop 1.05.

Full natural veneer (460-830 net/m2), solid wood, sintered stone, LED, cargo units, lift systems and sliding-door systems are outside the table: show "wycena indywidualna" or an add-on.

### Formula

Run once with all low values and once with all high values:

```
M     = boardM2*1.20*board + frontM2*1.10*front + backM2*1.15*hdf + edgeMb*1.10*edge
      + worktopMb*1.05*worktop + hinges*hinge + slides*slide + handles*handle + rods*rod + cabinets*cab
R     = (boardM2 + frontM2)*labM2 + cabinets*labCab
net   = ((M + R)*(1 + inst) + fix) * (1 + mk)
gross = net * (1 + VAT)

mid  = (grossLow + grossHigh) / 2
half = (grossHigh - grossLow) / 2 * 0.70
shown = [mid - half, mid + half], rounded to the nearest 100 PLN
```

The 0.70 factor [A] narrows the range because all components are unlikely to hit their extremes together.

Integration notes for `lib/projekt/spec.ts`:
- `makeSpec` has no cabinet count: use `design.modules` without `kind: "gap"`.
- The level is a separate user choice; the decor selected in the editor does not define it.
- `boardM2` includes drawer-box boards. With metal drawer systems this slightly overstates board.
- Sink and oven are skipped by `makeSpec`, which matches the exclusions below.
- Keep the coefficients in one config file with an approval date.

## 4. Quick-form ranges (gross, with installation)

8% VAT except the desk. Multiply by 1.139 for 23%.

| Type | Unit | Standard | Komfort | Premium |
|---|---|---|---|---|
| Kitchen, base + wall units, worktop | m of wall | 2,300-3,300 | 3,500-5,200 | 5,500-8,000 |
| Wardrobe, hinged, to 2.6 m high | m | 1,800-2,700 | 2,800-4,300 | 4,300-6,000 |
| Wardrobe, sliding | m | hinged +20% | hinged +20% | hinged +20% |
| Walk-in closet, open | m | 1,500-2,300 | 2,300-3,500 | 3,500-5,500 |
| Bathroom furniture | m | 2,000-3,000 | 3,200-4,700 | 5,000-7,500 |
| RTV wall | m | 1,400-2,300 | 2,300-3,600 | 3,600-5,500 |
| Hallway | m | 1,500-2,500 | 2,500-4,000 | 4,000-5,500 |
| Home office / shelving | m | 1,300-2,000 | 2,000-3,000 | 3,200-4,500 |
| Desk ~160 cm with drawers, **23% VAT** | each | 2,000-3,500 | 3,500-5,500 | 5,500-9,000 |

Rules [A]: bill at least 1 m; minimum shown amount 2,000 PLN; round to 100. The +20% for sliding follows the wymierzone-meble gap (20-25%). For an L-shaped kitchen, sum both walls and subtract 0.6 m.

Weakest rows: hallway, desk and Premium closet. The desk range sits above its single market source because it assumes drawers, 23% VAT and the fixed order cost.

## 5. Sanity check

Quantities come from running the repo's own `template()` and `makeSpec()` on default rooms.

| | board | front | HDF | edge | worktop | hinges | slides | handles | rods | cabinets |
|---|---|---|---|---|---|---|---|---|---|---|
| Kitchen 3.6 m | 18.6 | 4.8 | 7.6 | 88.8 | 3.0 | 26 | 7 | 17 | 0 | 9 |
| Wardrobe 2.7 m | 16.0 | 6.2 | 7.2 | 68.1 | 0 | 28 | 3 | 9 | 2 | 3 |

| Case (8% VAT) | Raw low-high | Shown | Per m | Market reference for that length | Result |
|---|---|---|---|---|---|
| Kitchen Standard | 7,600-11,900 | 8,200-11,200 | 2,300-3,100 | 5,400-16,200 (1,500-4,500/m) | inside |
| Kitchen Komfort | 12,100-19,500 | 13,200-18,400 | 3,700-5,100 | 9,000-25,200 (2,500-7,000/m) | inside |
| Kitchen Premium | 19,000-30,000 | 20,600-28,400 | 5,700-7,900 | 14,400-32,400 (4,000-9,000/m) | inside |
| Wardrobe Standard | 4,900-7,500 | 5,300-7,100 | 2,000-2,600 | 3,500-6,750 (1,300-2,500/m) | overlaps; top ~5% above |
| Wardrobe Komfort | 8,000-12,300 | 8,700-11,600 | 3,200-4,300 | 5,900-12,150 (2,200-4,500/m) | inside |
| Wardrobe Premium | 11,400-17,100 | 12,200-16,200 | 4,500-6,000 | 8,600-14,850 (3,200-5,500/m) | overlaps; top ~9% above |

The two wardrobe overshoots are not tuned away. The template has six 2.4 m doors with 28 hinges, and the market sources' Premium tiers are often open-ended ("4,500+"). The owner should check wardrobes first.

Limits of this test: labour and markup were calibrated to the same market ranges, so it shows consistency, not independent proof. Materials come out at roughly 42-52% of net price in these six cases, within the sourced 40-60%. The best validation is 3-5 of Formatka's own past quotes.

Other templates, shown range: walk-in closet 3 m 4,400-5,700 / 5,700-7,400 / 7,600-10,000; bathroom 2 m 4,100-5,600 / 6,800-9,500 / 10,600-14,700; RTV 3.4 m 4,500-6,200 / 7,300-10,300 / 11,900-16,700. The closet result is below several market quotes because the template is mostly open shelving; the quick form is set higher on purpose.

## 6. Not included, and wording

Not included: appliances, sink, tap, siphon, plumbing, electrical and gas work, wall panels/tiles, lighting, demolition of old furniture, wall repairs, carrying above a floor to be agreed, non-standard systems (cargo, lifts, sliding), washbasin and mirror.

**Under the result:**
> Orientacyjnie: od 8 200 do 11 200 zł brutto z montażem. To szacunek na podstawie podanych wymiarów i średnich cen rynkowych, a nie oferta. Dokładną cenę podamy po pomiarze i wyborze materiałów.

After the owner approves his own rates, replace "średnich cen rynkowych" with "naszych orientacyjnych stawek".

**Exclusions:**
> Cena nie obejmuje sprzętu AGD, zlewu, baterii, umywalki, lustra, oświetlenia, prac hydraulicznych i elektrycznych ani demontażu starych mebli.

**VAT:**
> Liczymy z VAT 8%, który dotyczy zabudowy na stałe połączonej z mieszkaniem do 150 m² lub domem do 300 m². W innych przypadkach obowiązuje 23%. Stawkę potwierdzimy przed podpisaniem umowy.

**Legal line:**
> Wynik kalkulatora ma charakter informacyjny i nie stanowi oferty w rozumieniu art. 66 § 1 Kodeksu cywilnego.

Do not write "gwarantowana cena", "najniższa cena" or "cena już od" with these numbers.

## 7. Owner approval checklist

1. Which board, front and hardware brands define each level?
2. Real purchase prices for board, fronts, hinges and drawer sets.
3. Hourly or per-cabinet labour, and installation cost.
4. Markup, minimum order and travel radius.
5. VAT practice, confirmed with the accountant.
6. 3-5 past quotes (at least one kitchen and one wardrobe) to recalibrate.
7. Written approval before the estimator goes live.
