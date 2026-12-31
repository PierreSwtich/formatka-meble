# Formatka Meble: strategy, flows and roadmap

30 December 2026. Research behind it: `docs/research/01`–`04`. Integration setup, in Polish: `docs/integracje.md`.

## 1. The idea

**Know where you stand before anyone visits.** The customer sees a price range first, then arranges the furniture or uploads a project, and only then invites the workshop to measure.

Why this one: we checked 15 local competitors and found no configurator, itemised estimate or slot booking on any of them. (Main pages were scanned, so this is "not found", not proof.) The current site's "online quote" button only opens a contact form with no phone field, dimensions or file upload.

What the owner gains: fewer visits to people whose budget does not fit, and enquiries that arrive with a wall size, a standard, a price already seen and often a drawing.

## 2. Funnels

| Who | Searches or arrives from | Lands on | Sees first | Next step | Lead |
|---|---|---|---|---|---|
| Ready to hire | meble na wymiar Sierpc | `/` | hero and live price bar | estimate or 3D | quote with price seen |
| Ready to hire, Płock | meble / kuchnie na wymiar Płock | `/meble-na-wymiar-plock/` | distance and layouts for Płock housing | estimate, measuring | quote or visit |
| Knows the room | szafy na wymiar, zabudowa RTV… | `/oferta/<usługa>/` | price table for three wall sizes | estimate or matching layout | quote |
| Checking budget | ile kosztuje kuchnia na wymiar | `/poradnik/ile-kosztuje…/` | one kitchen in three standards | own wall in the calculator | quote |
| Has a hard room | zabudowa pod skosami, kuchnia w bloku | guide | what to measure, ready layouts | open in 3D, send photo | quote with photo |
| Has a project | architect, other CAD program | `/dla-projektantow/`, `/projektuj/?start=plik` | upload field | send files | quote with files |
| Has only a photo | social media, ads | `/projektuj/?start=zdjecie` | wall size and photo | AI sketch or designer | quote with photo |
| Recommended, Google Maps | brand | `/` or phone | number, reviews, hours | call | call |

Every path ends in the same form. It records the estimate, chosen standard, first page visited and campaign, so the owner can see what works without analytics.

**After sending:** enquiry number, when to expect an answer, and a link to propose measuring times. Zone C (far) visitors get a call instead, because a visit is not yet justified.

**Zones, by road from Sierpc.** Proposal to approve in `content/miasta.ts`.

| Zone | Towns | First step |
|---|---|---|
| A, to about 41 km | Sierpc, Rypin, Żuromin, Lipno, Płock | book measuring now |
| B, 58–74 km | Płońsk, Włocławek, Gostynin, Ciechanów | photos and price first |
| C, 90 km and more | Kutno, Sochaczew, Warszawa | call and remote design first |

## 3. Search

- Full keyword map, titles and SERP notes: `docs/research/02-seo.md`. No search volumes were available, so priorities are relative.
- **Main towns: Sierpc, Płock, Sochaczew.** Sierpc is covered by the home page, the other two have their own pages, both open to Google. Sochaczew is about 101 km away, so its page starts with remote design and a price, and says travel cost is agreed first.
- Rypin, Żuromin, Lipno and Gostynin get their own page after the first real job there. Near-identical town pages can be treated as doorway pages.
- No FAQ or review-star markup: Google no longer shows the first and does not allow the second for a firm's own reviews.
- The Google Business Profile probably matters as much as the site for local searches. Checklist in section 5.4 of the SEO report.

## 4. Design

The object is **a board cut to size**: plaster, walnut and one burgundy lacquer. The signature is the **dimension line** from a workshop drawing. It is the slider, the process timeline and every elevation.

Different from the old site: no teal and pink, no stock photos, no slogans, no clip-art steps. Also different from the closest premium rival, which is dark and cinematic; this stays light.

All room pictures are AI visualisations and are labelled as such. **They are a stand-in.** Real photos of finished jobs will do more for trust than anything else on this list.

## 5. What each tool does

| Tool | Now | Later |
|---|---|---|
| Estimate `/wycena/` | seven furniture types, L-shaped kitchens, sliding doors, three standards, VAT 8 or 23% | the firm's own rates; slopes |
| Editor `/projektuj/` | live price, standard carried over from the calculator, DXF, DAE, OBJ, cutting list, print sheet, project file and link | L-shaped rooms, slopes, DXF underlay |
| Own project | PDF, photos, DWG, DXF, SKP, OBJ, GLB, IFC, STEP, ZIP, up to 10 MB | large files through a storage link |
| Photo to layout | built, switched off until a key is added; until then photos go to a person | redesign picture of the customer's room, after legal review |
| Booking | customer proposes days and times | Calendly, Cal.com or Google: one setting |
| Leads | e-mail; optional signed webhook to Make, Zapier or a CRM | order status for customers |

Not promised on the site because it is unconfirmed: import into KD Max or Corpus, and DXF import into PRO100.

## 6. Prices

The figures are **market averages plus our assumptions about labour and margin, not the firm's rates.** Method and sources: `docs/research/04-ceny.md`. The site says so next to every price. The calculator (per metre) and the editor (per cabinet) use different methods; a test keeps their ranges overlapping. The walk-in wardrobe rate is lower than the market figure in the research because our layout has no doors. Three options before launch:

1. Compare with 5–10 finished jobs, correct `content/cennik.ts`, set `zatwierdzone: true`. Recommended.
2. Launch with market averages, as now.
3. `pokazuj: false`: the calculator collects dimensions and shows no numbers.

## 7. Owner's decisions before launch

1. Prices (section 6).
2. Terms in `content/zasady.ts`: 3-day quote, free measuring to 50 km, 30% deposit, 2-year warranty. These numbers were proposed by us.
3. Zones, and the terms for jobs in Sochaczew (travel cost, smallest job worth the trip).
4. 6–10 finished jobs with photos, size, material, town and consent. Format in `content/realizacje.ts`.
5. Address: Kościuszki 8 or Ułańska 3? Another furniture firm is also listed at Kościuszki 8.
6. Which Facebook page is active. Two addresses exist.
7. Which design program the workshop uses and who cuts the boards, so exports can match.

## 8. Order of work

| When | What |
|---|---|
| Before launch | decisions above, real photos, test e-mail on the real hosting, lawyer reads the privacy policy |
| Week 1 | Search Console, sitemap, Google Business Profile, booking calendar |
| Month 1 | correct prices from the first enquiries; ask each customer for a review |
| Months 2–3 | AI sketch, if chosen (`docs/szkic-ai.md`); Rypin, Żuromin and Lipno pages after real jobs |
| Month 4 | read the enquiry sources, drop what brings nothing |

**Measure:** enquiries by first page, estimates that become enquiries, enquiries that become visits, visits that become contracts.
