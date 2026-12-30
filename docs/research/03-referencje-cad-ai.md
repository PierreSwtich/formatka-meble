# 03. References, CAD exchange, AI, booking

Researched 30 December 2026.

**Labels**
- **[V]** verified: read on the linked page, observed in a browser, or tested by us on that date.
- **[S]** seen only in a search snippet or secondary source.
- **[I]** inferred: our interpretation, not a fact.

**What could not be checked**
- Tylko refuses automated reading (403), so its row relies on FAQ snippets.
- Agata, WFM, Noteborn, Max Kuchnie and Mebel Rust: no readable official page was found. `halupczok.com` is a parked, for-sale domain [V]; the brand's current address was not found. None of these is used as evidence for a design decision.
- No export was opened in PRO100, SketchUp, KD Max, CAD Decor or Fusion. Import facts come from vendor pages. Files were tested only with the open-source parsers named below.
- The AI and GDPR parts are not legal advice.

---

## A. How furniture brands run the funnel

### A1. Comparison

| Brand | First screen and main action | Configurator and price | Booking, upload, samples | Portfolio |
|---|---|---|---|---|
| [Plain English](http://plainenglishdesign.co.uk/) [V] | Framed kitchen photo; "View Brochure", "Make an Enquiry" | None. States a guide price from £70,000 and budget bands | Six-step enquiry: project type, style, colour, **file upload (JPG/PDF, up to 50 MB)**, budget and date, contact. No calendar | Named houses |
| [deVOL](https://www.devolkitchens.co.uk/) [V] | Wide kitchen photo, nothing sold in the first line | None. **Price range per kitchen line**, e.g. £12,000-40,000 | Brochure; showroom contact | Named projects per line, "Step inside" |
| [Naked Kitchens](https://www.nakedkitchens.com/) [V] | Full-screen walnut kitchen, "built for life" | [Pricing page](https://www.nakedkitchens.com/pricing): **real named kitchens with totals**, split into cabinetry, worktops, appliances; fitting listed separately | "Book A Discovery Call", "Order a sample" | Named homes, linked to prices |
| [Reform](https://www.reformcph.com/) [V] | Two still photos; "Book a meeting" and "Get price estimate" always in the header | [Four-step estimate](https://outline.reformcph.com/en/get-started/project_a) starting with space, then layout. [Size bands](https://www.reformcph.com/en/planning/reform-pricing): small 9-16k, medium 20-35k, large 30-60k EUR | Meeting, showroom, samples | "Homes" editorial |
| Tylko | Not readable | Configurator [shows the exact price instantly](https://tylko.com/faq/articles/popular/what-is-the-configurator) [S]; AR [S] | [Sample sets exist](https://tylko.com/pl-pl/faq/articles/shelves/what-are-the-ral-colour-codes) [S] | Not checked |
| [IKEA Polska planners](https://www.ikea.com/pl/pl/planners/) [V] | List of rooms and systems; "Zacznij planowanie" | Many planners; save for later. No price on the list page | "Porozmawiaj ze specjalistą"; online and in-store consultations | None |
| [Komandor](https://www.komandor.pl/) [V] | Rotating slider; "bezpłatna wycena" and "zaprojektuj w aplikacji" in the header | Separate app with AR; no price on the page | Consultation button leads to a contact page; no calendar visible | Inspiration gallery |
| [Black Red White](https://www.brw.pl/) [V] | Sale carousel, "-60%" | Furniture configurator, price updates while choosing | Designer meeting linked in the footer | None |
| [VOX](https://www.vox.pl/) [V] | Seasonal photo with very large condensed type | Some configurable furniture | "Umów bezpłatną konsultację" plus a short form | Inspirations |
| [Atlas Kuchnie](https://atlas-kuchnie.com.pl/) [V] | One framed kitchen, "Każda droga prowadzi do kuchni" | None seen | Dealer network | Kitchen lines |
| [Raumplus](https://www.raumplus.com/) [V] | Dark wardrobe photo | [Wardrobe configurator](https://www.raumplus.com/wardrobe-planning/wardrobe-configurator) | Dealer search | Room solutions |
| [Castorama kitchens](https://www.castorama.pl/projektowanie-kuchni/umow-sie-na-projektowanie) [V] | "Sprawdź wolne terminy" | Designer-led | **Online calendar**, in store or remote; five numbered steps including who measures | None |

### A2. Visual language (measured in the browser at 1440 px) [V]

| Brand | Type | Colours | Photography |
|---|---|---|---|
| deVOL | EB Garamond with thin Gill Sans; 24 px headings | White, `#F2F2F2`, near-black `#121212` | Lived-in rooms, sage cupboards, daylight, objects in use |
| Plain English | Baskerville, spaced capitals, 30 px H1; Gill Sans labels | White, warm grey text `#676160`, olive `#585843` | One framed photo, stone and painted wood, real food on the table |
| Naked | Sang Bleu serif at 90 px with Euclid sans | Ice blue `#D6E3E5`, aubergine-black `#1C1824` | Walnut fronts straight on, low contrast |
| Reform | Calibre only, 18-26 px | White, black, `#F7F7F7`; hairline square buttons | Studio still life; close-ups of profiles and edges |
| Komandor | Muli, weights 200 to 900 | White, slate `#2F3A3D`, red `#B2161A` | Seasonal stock |
| BRW | Ubuntu, 14 px | Red `#DA2127`, yellow `#FED000`, beige `#EAE6E1` | Product tiles with price stickers |
| VOX | Uniform Condensed, up to 132 px | White, `#EBEBEB`, red | Styled sets, dark and warm |
| Atlas | Campton | White, black, orange rule | Rendered kitchens |

**Pattern [I]:** the premium sites use one large photo, a small set of quiet colours and few buttons. The mass-market sites use carousels, red and badges. deVOL and Plain English share a cream-and-serif look that is easy to copy and hard to own, so take their restraint, not their palette. Our own material is the workshop and the drawing: dimension lines, edge close-ups, a wall that fills up to the millimetre.

### A3. Take and avoid

**Take**
1. Two permanent header actions, as at Reform: estimate and meeting.
2. Naked's price examples: real finished work, what is included, what is extra.
3. Plain English's upload step placed before contact details.
4. Reform's opening question: which space, then which layout.
5. Castorama's numbered steps that say who measures and what the customer receives.
6. Case study format: place, brief, the awkward part of the room, drawing beside photo, materials, time, price band. This format is our proposal [I]; only publish facts the owner confirms.

**Avoid**
- Carousels, discount badges, chat bubbles over the content.
- "Free quote" buttons that end at a general contact page.
- A configurator in a separate app with no link back to the enquiry.
- Rendered kitchens presented as completed jobs.

### A4. Funnel for a small workshop [I]

| Visitor | Lands on | First useful thing | Conversion |
|---|---|---|---|
| "How much?" | Room page or price page | Price band and examples | Rough estimate, then measurement |
| "I have an idea" | Editor | Their wall filled in under a minute | Send project with drawing |
| "I have a project" | Upload | List of accepted files | Quote request |
| "I only have a photo" | Photo sketch | Editable layout | Same send step |
| Architect or carpenter | Page on files | DXF, DAE/OBJ, CSV | Trade enquiry |

All five paths should end in the same project record and the same send form.

---

## B. File exchange

### B1. What "CAD and Open Projects" most likely means [I]

Probably open, exchangeable project files. Two literal readings exist: OpenProject, a project-management tool that also has a BIM edition, and the openBIM standards.

| Open format | Use here | Decision |
|---|---|---|
| DXF | 2D drawing read by nearly every CAD tool | Build |
| COLLADA `.dae` | 3D with units and named parts | Build |
| OBJ | 3D for PRO100, Blender, Fusion | Build |
| glTF/GLB | Web, Blender, AR | Optional |
| STL | Shape only, no materials | Skip |
| IFC | [`IfcFurniture`](https://ifcopenshell.github.io/docs/rst_files/class_ifc4_1_1_ifc_furniture.html) covers cabinets [S] | Later, only if architects ask |
| CSV | Cutting list | Build |
| Own JSON | Lossless round trip | Keep |

### B2. What each program imports

| Program | Confirmed import | Best file from us |
|---|---|---|
| PRO100 | **3DS and OBJ** through Plik/Import/Model 3D, [from version 5.20](https://www.ecru.pl/en/faq/w-jaki-sposob-mozna-importowac-pliki-3ds-lub-obj-do-programu-pro100) [V]. [OBJ export from version 6](https://www.ecru.pl/en/faq/eksport-do-cad) [V]. The shape editor [exports DXF](https://www.ecru.pl/en/faq/w-jaki-sposob-zapisac-nietypowy-ksztalt-wykonany-w-edytorze-ksztaltu-do-formatu-cad-np-dxf) [V]; DXF **import** is unconfirmed | OBJ |
| CAD Decor PRO (3D Converter) | DWG, DXF, 3DS, SKP, CTM, PLY, STL, OBJ, LWO, OFF, DAE; preview axes are 1 m long so scale can be checked ([manual](https://cadprojekt.com.pl/zasoby/pdf/instrukcje/obslugi/O-Konwerter-3D.pdf), p. 5-7) [V] | DAE or OBJ |
| CAD Rozkrój (cutting) | TXT/CSV with a fixed layout, see B5 [V] | CSV |
| SketchUp Go/Pro/Studio | STL, DWG, DXF, **DAE**, KMZ, 3DS ([web list](https://help.sketchup.com/en/sketchup-web/file-management)) [V]. **OBJ is on the export list only**; the desktop table links OBJ to ["Exporting OBJ Files"](https://help.sketchup.com/en/sketchup/using-sketchup-data-other-modeling-programs-or-tools). GLB is listed for Pro and Studio [V] | DAE; DXF for 2D |
| SketchUp Free (web) | Only SKP, JPG, PNG per the same web list [V]. The desktop table also marks STL as free, so the two pages disagree | PNG |
| OpenCutList (SketchUp) | [CSV import](https://docs.opencutlist.org/features/import.md): required Designation, Length, Width, Thickness; optional Quantity, Material, Tags; separator space, comma or semicolon; optional header; no unit means model units [V] | CSV |
| Blender 5 | [COLLADA was removed in 5.0](https://projects.blender.org/blender/blender-developer-docs/raw/branch/main/docs/release_notes/5.0/pipeline_io.md) [S]. OBJ importer present [S] | OBJ or GLB |
| Fusion | [DXF, OBJ, STL, SVG, SKP, STEP, 3MF, FBX](https://help.autodesk.com/cloudhelp/ENU/Fusion-Designs/files/TPD-SUPPORTED-FILE-FORMATS.htm), also under Personal Use. DAE and GLB are not listed [V] | OBJ; DXF for sketches |
| Sweet Home 3D | [OBJ, DAE, KMZ, 3DS](https://www.sweethome3d.com/importModels.jsp) [V] | DAE |
| FreeCAD | DXF as 2D, OBJ, DAE, STEP [S]. The [Woodworking workbench](https://github.com/dprojects/Woodworking) makes cut-lists and exports CSV [S] | DXF, OBJ |
| optiCutter | [Comma CSV with a key letter in the first column](https://opticutter.com/public/doc/import) [V] | Separate layout; skip |
| HOMAG intelliDivide | [Text file or Excel list](https://www.homag.com/fileadmin/software/brochures/intellidivide/homag-digital-factory-intellidivide-brochure-pl.pdf); column names not found [S] | CSV after mapping |
| PolyBoard | Exports DXF and CSV to its cutting tools; import of DXF or OBJ not confirmed [S] | Ask first |
| Nowy Rozkrój (Ecru) | [Text files with a set structure](https://www.ecru.pl/en/faq/w-jaki-sposob-mozna-importowac-dane-z-excela-do-nowego-rozkroju); columns are in separate documentation [V] | Needs the vendor spec |
| KD Max, Corpus, Optimik, formatka.app | **No import list found.** Do not name them as supported | None |

**Consequence:** no single 3D file covers everyone. OBJ serves PRO100, Fusion and Blender. DAE serves SketchUp and Sweet Home 3D. CAD Decor PRO reads both.

### B3. DXF R12 rules

R12 needs [only an ENTITIES section](https://ezdxf.readthedocs.io/en/stable/dxfinternals/filestructure.html), while later versions need far more [V]. That makes R12 the right choice for hand-written output.

1. One group code per line, then its value. End with `0 / EOF`.
2. `$ACADVER` is `AC1009`.
3. **No `LWPOLYLINE`.** It arrived after R12. Our test file with one was rejected by ezdxf ("missing AcDbPolyline subclass") [V]. Use `POLYLINE` (66=1, 70=1 for closed), then `VERTEX` items, then `SEQEND`.
4. **Decimal point only.** A value of `600,0` made the parser fail [V]. Never use `toLocaleString`.
5. **Units.** R12 has no official unit field. Also write `$INSUNITS` = 4 (mm) and `$MEASUREMENT` = 1; ezdxf accepted both in an R12 file [V]. SketchUp still asks: [without the right Scale setting the size may be wrong](https://help.sketchup.com/en/sketchup/importing-and-exporting-cad-files) [V]. Print "wymiary w mm" in the drawing and tell users to choose Millimeters.
6. **Polish letters.** Write plain ASCII. `\U+0142` escapes stayed as raw text in ezdxf's R12 reading [V].
7. Define every layer and the `CONTINUOUS` line type in TABLES. Without a layer table, colours are lost [I].
8. Layer names: short ASCII capitals, no spaces.
9. Skip `DIMENSION` and `HATCH`. Draw dimensions as `LINE` and `TEXT`.
10. Centred `TEXT` needs code 72 and the second point 11/21.
11. CAD Y points up, SVG Y points down. Flip once, in one place.
12. Use CRLF line ends and the `.dxf` extension; MIME `image/vnd.dxf` or `application/dxf`.

Minimal valid closed rectangle:

```
0 SECTION / 2 ENTITIES
0 POLYLINE / 8 FRONTY / 66 1 / 70 1 / 10 0.0 / 20 0.0 / 30 0.0
0 VERTEX / 8 FRONTY / 10 0.0 / 20 0.0 / 30 0.0      (repeat for each corner)
0 SEQEND / 8 FRONTY
0 ENDSEC / 0 EOF
```
Here `/` stands for a line break and each code and value sits on its own line.

**Test of the current `lib/projekt/eksport.ts` [V]:** the kitchen, wardrobe and office templates all opened in ezdxf with no audit errors or repairs, as AC1009. Two changes are needed:
- `$INSUNITS` is missing, so the parser reports no units.
- The file comment says OBJ is for SketchUp and KD Max, and DXF for PRO100. SketchUp does not list OBJ import, and the other two are unconfirmed. Do not repeat those claims in the interface.

### B4. 3D export

- Installed three.js 0.188 has `GLTFExporter`, `OBJExporter`, `STLExporter`, `PLYExporter` and `USDZExporter`. It has **no `ColladaExporter`** [V], so DAE must be written by hand.
- Build from `buildParts()`, not from the live scene. That avoids open doors, books and vases, and scene offsets.
- glTF uses metres; multiply by 0.001.
- OBJ has no unit field. Say "mm" in the file comment and the interface.
- DAE does carry units: `<unit name="millimeter" meter="0.001"/>` with `<up_axis>Y_UP</up_axis>`.
- A prototype writer (one box per part, about 25 lines) gave a kitchen of 108 parts and 5 materials. pycollada read it without errors, extents were 3600 × 2400 × 598, and every part was a closed solid [V]. Outward triangle order for corners `(x,y,z)(X,y,z)(X,Y,z)(x,Y,z)` then the same at `Z`:
  `0 3 2 0 2 1 4 5 6 4 6 7 0 1 5 0 5 4 3 7 6 3 6 2 0 4 7 0 7 3 1 2 6 1 6 5`
- Escape `&`, `<` and `>` in part names.

### B5. Cutting list

No Polish wholesaler's import specification was found, so do not promise direct ordering. A real Polish paper form ([Drewit, Kraków](https://drewit.krakow.pl/wp-content/uploads/2024/03/Zamowienie-1.pdf)) uses: board symbol, edging thickness and colour, grain, length, edged sides, width, edged sides, quantity [S].

**File 1, general CSV:** semicolon, UTF-8 with BOM, CRLF, for Polish Excel [I].
`Nazwa;Długość;Szerokość;Grubość;Ilość;Materiał;Słoje;Okleina długie;Okleina krótkie`
The first six columns also match OpenCutList's required and optional fields after mapping.

**File 2, CAD Rozkrój:** from the [manual](https://cadprojekt.com.pl/zasoby/pdf/instrukcje/obslugi/Instrukcja-obslugi-CAD-Rozkroj-4.X.pdf), chapter 8 [V]. One part per line, separated by semicolons:
`name;length;width;quantity;grain;edging`
- grain: `H` along, `V` across, `0` none
- edging: `G name;D name;P name;L name;` for top, bottom, right, left
- no thickness column, so export one file per board [I]
- importing **replaces** the open list

**Accuracy risks**
- Suppliers differ on [net or edged dimensions](https://cenauslug.pl/kalkulatory/kalkulator-formatek-szuflad-meblowych-wylicz-wymiary-elementow-w-mm) [S]. State which one the file uses.
- Our model knows only "front edge" or "all four edges", not which named side.
- Label it "lista orientacyjna, do sprawdzenia po pomiarze". It should help the workshop, not order boards.

### B6. Import

| File | Feasible in the browser? | Decision |
|---|---|---|
| Our JSON or project link | Yes, already works | Keep |
| PDF, JPG, PNG | Attach and preview | Main path for "I have a project" |
| DXF | Basic lines, polylines, arcs, text; units must be asked | Later, as a locked underlay |
| GLB | Yes, `GLTFLoader` is present | Later, view only |
| `.sh3d` | It is a ZIP; [since 5.3 it includes `Home.xml`](https://www.sweethome3d.com/support/forum/viewtopic.php?p=38319) [S]. Older files hold serialized Java | Attach now; read room size later |
| SKP, DWG, PRO100, KD Max | Closed or heavy formats | Attach only; the workshop opens them |

Never convert a foreign model into cabinets silently. Show it beside our editor and let a person rebuild it.

---

## C. AI

### C1. What exists

- **IKEA Kreativ** builds a 3D room from phone photos and [erases existing furniture](https://www.ikea.com/fi/en/customer-service/knowledge/articles/ff043ec6-3527-4de3-96e2-9368671ec281.html) [S]. The Polish planner page links to it with ["Zacznij aranżowanie"](https://www.ikea.com/pl/pl/planners/) [V].
- **Planner 5D** [redecorates a photo of a room](https://planner5d.com/use/ai-room-decorator) [S].
- **Homestyler** offers AI credits, three in total on the free plan according to a comparison site [S].
- **HomeByMe**: no photo feature confirmed.
- **Atlas Kuchnie** states on its home page that selected visualisations are AI-generated and conceptual, and that buying decisions should rest on samples and displays [V]. This is a good Polish model for the wording.

### C2. Photo to layout, or photo to picture?

**Photo to layout first [I].** A model reads the photo plus the wall size typed by the customer and returns cabinet data. Our code checks limits and draws it in the editor. The result can be edited, measured and priced. A generated picture cannot, and it may show furniture the workshop will not build.

| Option | Model | Price |
|---|---|---|
| Layout as JSON | `claude-opus-5-6` | [$4 in / $20 out per million tokens](https://platform.claude.com/docs/en/about-claude/pricing) [V] |
| Layout as JSON, cheaper | Claude Sonnet 5.6 | $2 / $10 [V] |
| Picture edit | `gemini-nano-banana-3` | [$0.0336 at 1K, $0.0504 at 2K](https://aistudio.google.com/docs/pricing) [V] |
| Picture edit | FLUX 3.1 Image | [$0.01125 fast, $0.0225 quality at 1K](https://bfl.ai/pricing), with a 25% discount until 31 December [V] |
| Picture edit | `gpt-image-2.6-sunburst` or `-flare` | [$8 image in / $30 image out per million tokens](https://developers.openai.com/api/docs/pricing); no per-image price on that page [V] |

Estimate for one layout sketch: a 1568 × 1176 photo costs [56 × 42 = 2,352 tokens](https://platform.claude.com/docs/en/build-with-claude/vision). With about 1,500 output tokens that is roughly $0.04 on Opus 5.6 [I].

For pictures, send a render from our editor together with the photo, so geometry comes from the project and not from the model [I].

### C3. Provider data terms

- **Google:** clients offered to users in the EEA [may use only Paid Services](https://ai.google.dev/gemini-api/terms-archive/terms_10_07_25) [S, archived terms]. Paid data is not used to improve products [V]. Output carries a [SynthID watermark](https://aistudio.google.com/docs/image-generation) [V].
- **OpenAI:** image edits are kept [up to 30 days for abuse monitoring](https://developers.openai.com/api/docs/guides/your-data) by default [S].
- **Anthropic:** API inputs and outputs are deleted [within 30 days](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-commercial-api-data) by default, and are not used for training without permission [S]. EU-only processing on the direct API was not found; `inference_geo` lists `us` and `global` [V].

### C4. AI Act

Article 50 has [applied since 2 August 2026](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act). Generators already on the market had until 2 December 2026 to add machine-readable marks [V]. Both dates have passed.

From the [Commission guidelines, C(2026) 5054](https://www.gov.pl/attachment/be668d31-eb6f-406a-b992-1e11416b31c1) [V]:
- Room staging and product rendering are listed among systems that do **not** interact directly with people, so the "you are talking to AI" notice does not apply to them.
- An AI image of a product that makes it look better than, or different from, the real thing **can be a deep fake** and then needs a visible label.
- A real product on an AI background is not one, as long as the ad does not mislead about the product.
- Embedded metadata alone does not satisfy the visible label duty ([FAQ](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act)).

**Our rule [I]:** put a visible label on every AI picture, in the picture itself, and keep the provider's watermark. Never put AI pictures in the portfolio. A firm offering such a tool under its own name might also count as a provider, so ask a lawyer before launching picture generation.

### C5. Photos of homes [I]

Treat them as personal data once linked to a name, phone or address. Photos can also show people, documents, family pictures and GPS data. No UODO guidance on this exact case was found.

**Safe flow**
1. The feature is off by default, and a "send the photo to a designer" path always exists.
2. The user types the wall width and height. AI never measures.
3. Before upload: "Nie fotografuj osób, dokumentów ani ekranów."
4. The browser resizes to about 1568 px and re-encodes as JPEG through canvas, which drops EXIF and GPS.
5. A separate, unticked checkbox names the AI provider and says processing may take place outside the EU.
6. Our server holds the key, checks type and size, limits use per person and per day, and does not store the photo.
7. The model returns JSON against a schema. Our code enforces the limits in `model.ts`.
8. The result opens in the editor as "Szkic AI. Sprawdź układ, wymiary potwierdzi pomiar."
9. If it fails, the photo path to a person stays one click away.
10. Update the privacy policy: provider, purpose, transfer, retention. Sign or accept the provider's data processing terms.

---

## D. Booking

### D1. Comparison

| | Calendly | Cal.com | Google Calendar |
|---|---|---|---|
| Free plan | [One event type, one calendar; no automatic reminders](https://calendly.com/pricing) [V] | [One user, unlimited booking links and calendars; e-mail and SMS notifications](https://cal.com/pricing) [V] | [One booking page](https://support.google.com/calendar/answer/16287038) [V] |
| Paid | Standard $10 a month per seat, 17% less yearly [V] | Teams $16, or $12 yearly [V] | Workspace Business Standard about 63-76 PLN [S] |
| Data location | [United States](https://calendly.com/help/data-storage-and-international-data-transfers) [V] | United States. **EU hosting is limited to Organizations and above [since 1 November 2026](https://cal.com/europe/)** [V] | Not checked |
| Prefill | Name, e-mail, ten answers | Name, e-mail, notes, metadata | None documented |
| Booking event for our page | Yes | Yes | None documented |
| Third parties seen on load | OneTrust, Tag Manager, a Google ads host, Ketch; session cookie [V*] | Only cal.com hosts; one Cloudflare cookie [V*] | Not tested |

\* One headless visit each. The Calendly address returned a 404 page on calendly.com, so repeat this with the real link.

**Recommendation [I]:** launch with our own form, where the customer picks suitable times and the office confirms by phone. It costs nothing and suits a firm that must group site visits by distance. If the owner wants instant booking, choose **Cal.com Free**: several visit types, notes and metadata, fewer third parties. Choose Google if he already lives in Google Calendar and needs one visit type. Choose Calendly if he already uses it.

Offer two visit types: a 15-minute call, and a measurement. The measurement should ask for the town first, because travel decides whether the slot is realistic.

### D2. Calendly details [V]

Script: `https://assets.calendly.com/assets/external/widget.js`. Sources: [embed](https://calendly.com/help/advanced-calendly-embed-for-developers), [prefill](https://calendly.com/help/how-to-pre-fill-invitee-information-in-an-embed), [UTM](https://developer.calendly.com/api-docs/overview/embedding/recipes), [events](https://developer.calendly.com/api-docs/overview/embedding/notifying-the-parent-window).

```js
Calendly.initInlineWidget({
  url: "https://calendly.com/NAZWA/pomiar?hide_event_type_details=1",
  parentElement: el,
  resize: true, // only one auto-resizing embed per page
  prefill: { name, email, customAnswers: { a1: town, a2: projectLink } }, // a1..a10 follow question order
  utm: { utmSource: "strona", utmCampaign: "pomiar", utmContent: "edytor" }, // max 255 characters each
});

addEventListener("message", (e) => {
  if (e.origin !== "https://calendly.com") return;
  if (e.data?.event === "calendly.event_scheduled") {
    // e.data.payload.event.uri and e.data.payload.invitee.uri: links only, no name or time
  }
});
```

- Other events: `calendly.profile_page_viewed`, `calendly.event_type_viewed`, `calendly.date_and_time_selected`, `calendly.page_height`.
- Give the container `min-width:320px;height:700px`.
- A plain iframe does not support resize or event tracking, per the help page.
- [`hide_gdpr_banner=1`](https://calendly.com/help/how-to-customize-your-embed) moves the consent duty to us. Do not use it.
- Custom colours need a paid plan.

### D3. Cal.com details [V]

Loader: `https://app.cal.com/embed/embed.js` (responds 200). Take the queue snippet from the [generator in the app](https://cal.com/help/embedding/adding-embed) or from `@calcom/embed-snippet`. Sources: [prefill](https://cal.com/help/embedding/prefill-booking-form-embed.md), [events](https://cal.com/help/embedding/embed-events), [options](https://cal.com/help/embedding/embed-instructions.md).

```js
Cal("init", { origin: "https://cal.com" }); // confirm origin in the generated snippet
Cal("inline", {
  elementOrSelector: "#kalendarz",
  calLink: "NAZWA/pomiar", // path only, not the full URL
  config: { name, email, notes: projectLink, "metadata[projekt]": projectId },
});
Cal("on", { action: "bookingSuccessfulV2", callback: (e) => {
  // e.detail.data: uid, title, startTime, endTime, status
}});
```

- `bookingSuccessful` is deprecated; use the V2 name.
- `linkFailed` reports loading errors. Use it to show the phone number.
- With a namespace, call `Cal.ns.nazwa("on", ...)`.
- `notes` comes from a [docs mirror](https://mintlify.com/calcom/cal.com/embed/customization) [S]. The rest is from cal.com.

### D4. Google details [V]

In Calendar: booking page, Options, Sharing options, [Website embed](https://support.google.com/calendar/answer/10733297), then button or inline code. Treat it as a link or iframe. The project link cannot be passed, so save the enquiry first and show the calendar second.

### D5. Click to load

1. Our page shows its own heading, visit types and a button: "Pokaż wolne terminy".
2. Under it: "Kalendarz dostarcza Cal.com (USA). Po kliknięciu połączysz się z tym serwisem."
3. Only the click adds the script or iframe. No `preconnect` or preload before it.
4. Load once, reserve the height, and move focus to the calendar heading.
5. After 8 seconds without a widget, show the phone number and our form.
6. On the booking event, show our thank-you message and send analytics only if consent exists.
7. Keep a plain link to the same calendar.

Never put a full encoded project into a calendar field. It may exceed length limits. Save the project and pass a short reference.

---

## E. Build order [I]

1. DXF units, DAE writer, two CSV files, honest format list.
2. Upload before contact details; one shared send form.
3. Price page with bands and real examples from the owner.
4. Own booking form, with a click-to-load slot for Cal.com, Calendly or Google.
5. Photo to layout, switched on after the privacy text and key are ready.
6. DXF underlay and `.sh3d` room size, if customers send such files.
7. Picture generation last, after legal review.

**Ask the owner:** which design program and version he uses, who cuts his boards and in what file format, whether he uses Google Calendar, and which finished jobs may be shown with a price.
