# 02. SEO, keywords and funnels from search: Formatka Meble

Research date: 30 December 2026. Labels: **[V]** verified on the cited page. **[S]** seen only in a search result or its summary; open the page before quoting it. **[I]** my inference.

## 0. Read this first

1. **Wrong-size battle avoided.** In small towns (Sierpc, Rypin, Żuromin, Lipno, Gostynin) results are mostly directories and Facebook pages, with few real maker websites. A good page can win there. Płock is a real contest with several local makers. Sochaczew is far away and already well covered.
2. **The biggest gap is proof, not text.** `/portfolio/` shows stock photos and says so. A Płock competitor has individual project pages by street, and one appears for "kuchnie na wymiar Płock". Without real photos the town pages would be thin.
3. **Do not generate a town × service matrix.** Google lists "multiple domain names or pages targeted at specific regions or cities that funnel users to one page" as doorway abuse [V, [spam policies](https://developers.google.com/search/docs/essentials/spam-policies), updated 2026-11-23]. One page per town, each passing the gate in section 3.2.
4. **FAQ rich results are gone.** Google stopped showing them from 7 May 2026 and removed the documentation on 15 June 2026 [V, [changelog](https://developers.google.com/search/updates)]. Keep FAQs for people, not for stars or dropdowns.

### Decisions only the owner can make

| Question | Why it blocks SEO |
|---|---|
| Do you take jobs in Sochaczew (about 101 km, 1 h 41 min each way)? | It is not in `OBSZAR` in `content/zasady.ts`. No page should promise it until confirmed. |
| Are the numbers in `content/zasady.ts` right (3 days, 50 km, 30%, 2 years)? | The file says they were invented for the draft. I kept them out of all titles and descriptions. |
| Can you publish real price examples? | Both cost guides depend on them. The current FAQ says "nie podajemy cen 'od'". Three itemised examples would fit that stance. |
| Can you supply 6–10 finished jobs with photos, town and dimensions? | Needed for portfolio, town pages and Google Business Profile. |

### Limits of this research

- Results came from a web search tool that runs from the US, not from google.pl in Płock. It shows **no map pack, ads, AI Overview or exact positions**. Order below is "who appears", not "rank 3". Re-check the top 10 queries by hand in a private window set to Płock/Sierpc.
- **No search volumes.** Ahrefs/Semrush were not available. Priorities are relative judgements. Get volumes from Google Keyword Planner, then real queries from Search Console after launch.
- Difficulty is judged from who appears, not from link data.

## 1. SERP analysis

Page type: M = maker's own site, D = directory/lead portal, P = price aggregator, F = Facebook, B = blog/guide, R = national retailer or brand.

| # | Query | Who appears [V as search results] | Title pattern | Winning type | Intent | Difficulty [I] |
|---|---|---|---|---|---|---|
| 1 | meble na wymiar Płock | fixly, kb.pl, [destomeble](https://destomeble.pl/meble-na-wymiar-plock/), [e-mar](https://e-mar.pl/meble-na-wymiar/), [stoldomplock](https://stoldomplock.pl/), [andapol](https://www.andapol.pl/), [precisemeble](https://precisemeble.pl/), [pfm-kuchnie](https://pfm-kuchnie.pl/), [fularz](https://www.fularz.eu/meble-na-wymiar) | "Meble na wymiar Płock – kuchnie…" | M | hire | Medium–high |
| 2 | kuchnie na wymiar Płock | [oferteo](https://www.oferteo.pl/meble-na-wymiar/plock), destomeble, [marito](https://marito.pl/meble-na-wymiar-plock/), andapol, pfm ×3 (two are project pages), fularz, plocek.pl | same "meble" pages, plus "Kuchnia na wymiar / Płock, ul. Kolegialna" | M + project pages | hire | Medium–high |
| 3 | szafy na wymiar Płock | [fixly](https://fixly.pl/kategoria/szafy-na-wymiar/plock), kb.pl, [e-mar](https://e-mar.pl/meble-na-wymiar/szafy-na-wymiar/), strefamebli, marito, [pfm](https://pfm-kuchnie.pl/szafy-i-garderoby-na-wymiar-plock/) | "Szafy na wymiar Płock – 68 wykonawców" | D + M service page | hire | Medium |
| 4 | garderoba na wymiar Płock | nieruchomosci-online, oferteo ×2, [e-mar](https://e-mar.pl/meble-na-wymiar/meble-do-garderoby/), marito, pfm, stoldom | as above | M | hire | Medium |
| 5 | meble łazienkowe na wymiar Płock | fixly, sprzedajemy, oto-mistrz, [e-mar](https://e-mar.pl/meble-na-wymiar/meble-do-lazienki/), panapor, precise | as above | D + M | hire | Medium |
| 6 | zabudowa rtv na wymiar Płock | oferteo, national shops, stoldom, pfm wardrobe page | mostly not local | no dedicated local page seen | hire/ideas | Low–medium, **gap** |
| 7 | stolarz Płock | [muratordom directory](https://zlecenia-budowlane.muratordom.pl/stolarskie/plock), [starofservice](https://www.starofservice.pl/panstwo/mazowieckie/plock/plock/obrobka-drewna), pracuj.pl job ad | "10 najlepszych stolarzy w Płocku" | D | mixed: repairs, jobs, furniture | Medium, weak fit |
| 8 | meble na wymiar Sierpc | [fixly](https://fixly.pl/kategoria/meble-na-wymiar/sierpc) ×3, [oferteo](https://www.oferteo.pl/meble-na-wymiar/sierpc), **[formatka-meble.pl](https://www.formatka-meble.pl/)**, hit-meble, pkt, orlymeblarstwa ×2, tvsierpc | "Meble na wymiar Sierpc – 10 wykonawców" | D; we are the only maker site seen | hire | **Low** |
| 9 | stolarz Sierpc | starofservice, [panoramafirm](https://panoramafirm.pl/stolarz/mazowieckie,sierpecki,sierpc) ×2, fixly, oferteo | lists | D | mixed | Low |
| 10 | meble na wymiar Sochaczew | [fixly](https://fixly.pl/kategoria/meble-na-wymiar/sochaczew), F, [destomeble](https://destomeble.pl/meble-na-wymiar-sochaczew/), [panapor](https://panapor.pl/), ziemia-sochaczewska, [meblefabijanscy](https://meblefabijanscy.pl/meble-na-wymiar-sochaczew), [spartakus](https://kuchnie-meblespartakus.pl/), extraproducentmebli | "Meble na wymiar Sochaczew – kuchnie i zabudowy" | M town page | hire | Medium |
| 11 | kuchnie na wymiar Sochaczew | F ×2, e-sochaczew ×2, local "rankings" ×2, spartakus, panapor, fabijańscy | "Kuchnie Na Wymiar Sochaczew" | F + local portals + M | hire | Medium |
| 12 | meble na wymiar Gostynin | F ×2, [fixly](https://fixly.pl/kategoria/meble-na-wymiar/gostynin) ×3, [oferteo](https://www.oferteo.pl/meble-na-wymiar/gostynin), kb.pl, gostynininfo ×2 (Gostyń in Wielkopolska leaks in) | lists | D | hire | Low |
| 13 | meble na wymiar Kutno | F ×2, oferteo, fixly ×4, extraproducent, extrakutno | lists | D | hire | Low–medium |
| 14 | meble na wymiar Ciechanów | fixly ×2, 24ciechanow, [meblosa](https://www.meblosa.pl/) ×2, [meblewspolczesne](https://meblewspolczesne.pl/), [inboxmeble](https://inboxmeble.pl/meble-na-wymiar-ciechanow/), [mebleciechanow](https://mebleciechanow.pl/), [mebleps](https://mebleps.pl/) | "Meble na wymiar Ciechanów" | M | hire | High for us |
| 15 | meble na wymiar Żuromin | F ×2, [oferteo](https://www.oferteo.pl/meble-na-wymiar/zuromin), fixly ×2, wzurominie ×2, firmy.net, [czarny-mat](https://www.czarny-mat.com/) | lists | D/F | hire | **Low** |
| 16 | meble na wymiar Rypin | F, [fixly](https://fixly.pl/kategoria/meble-na-wymiar/rypin) ×4, kb.pl, webiko, extraproducent, liczysierypin, czasrypina | lists | D | hire | **Low** |
| 17 | meble na wymiar Lipno | F, [fixly](https://fixly.pl/kategoria/meble-na-wymiar/lipno) ×3, hit-meble ×2, extraproducent, [mewil mini-site](https://meblowelipno.indexfirm.pl/) | lists | D | hire | **Low** |
| 18 | meble na wymiar mazowieckie | [berkano](https://berkanostudio.pl/meble-na-wymiar-mazowieckie/), smigasiewicz, emmi, Warsaw-area makers | "Meble na wymiar Mazowieckie" | M, Warsaw belt | hire, vague | High, low value |
| 19 | ile kosztuje kuchnia na wymiar 2026 | [komfort](https://komfort.pl/porady/ile-kosztuje-kuchnia-na-wymiar-przyblizone-koszty), [bogaccy](https://www.bogaccy.pl/poradnik/ile-kosztuje-kuchnia-na-wymiar/), [metrmeble](https://metrmeble.pl/blog/ile-kosztuje-kuchnia-na-wymiar-ceny-2026), [jumeble](https://jumeble.pl/blog/ile-kosztuje-kuchnia-na-wymiar/), mebloweporady | "Ile kosztuje kuchnia na wymiar? Ceny 2026" | B, many written by makers | budget | High nationally |
| 20 | szafa na wymiar cena | [meble.pl](https://www.meble.pl/na-wymiar/szafy), [komfort](https://komfort.pl/porady/szafa-na-wymiar-jakie-sa-koszty-i-co-wplywa-na-ostateczna-cene), extradom, sccot, heban | "Ile kosztuje szafa na wymiar? Cennik 2026" | B + R configurator | budget | High |
| 21 | projekt kuchni online | [castorama](https://www.castorama.pl/projektowanie-kuchni), [leroymerlin](https://www.leroymerlin.pl/uslugi/projektowanie/leroy-merlin-planer-3d.html), [agata](https://www.agatameble.pl/projektowanie-online/planer-kuchni), [biano AI](https://www.biano.com/pl/ai-designer/kitchen), planner5d, [kuligmeble](https://kuligmeble.pl/kategoria/projekty-kuchni) | "Planer 3D…" | tool | use a tool | Very high |
| 22 | wycena mebli na wymiar online | [brw](https://www.brw.pl/meble-na-wymiar/), meble.pl, [mycreator](https://www.mycreator.pl/kreator-mebli-na-wymiar/), [xkuchnie](https://www.xkuchnie.pl/wycena/), [sonicmeble calculator](https://kalkulator.sonicmeble.pl/), [wycenakuchni.pl](https://wycenakuchni.pl/) | "Meble na wymiar – projekt, konfigurator i wycena online" | tool / form | get a quote | High, some small makers present |
| 23 | zabudowa pod skosami | urzadzamy, [kampra](https://www.kampra.pl/blog/meble-na-wymiar-pod-skosy-i-schody-zabudowa-trudnych-przestrzeni/), [meble-sikora](https://www.meble-sikora.pl/blog/zabudowa-pod-skosami-na-poddaszu), proplo, echo-meble | "Szafa i garderoba pod skosami na poddaszu" | B by makers | plan | Medium |
| 24 | kuchnia w bloku z wielkiej płyty | homebook, selsey, eu-kuchnia, [cholewameble](https://www.cholewameble.pl/kuchnia-w-bloku-z-wielkiej-plyty/) | "Mała kuchnia w bloku z wielkiej płyty" | B, one maker | plan | Medium |
| 25 | jak zmierzyć kuchnię do mebli na wymiar | meblekubik, dominomeble, buenofurniture, emmikuchnie | "Jak zmierzyć kuchnię… krok po kroku" | B by makers | prepare | Medium |

### What competitors do

- **Meble Fabijańscy** is the benchmark. It has town pages for Kutno, Łowicz, Płock, Włocławek, Gostynin, Sochaczew and more, each about 650–700 words. The angle changes: Płock covers odd new-build floor plans, panel blocks and tenements; Gostynin covers sloping attics and holiday homes turned into year-round homes; Sochaczew covers planning sockets before plastering. Each states travel time from its workshop near Kutno. [V: [Płock](https://meblefabijanscy.pl/meble-na-wymiar-plock), [Gostynin](https://meblefabijanscy.pl/meble-na-wymiar-gostynin), [Sochaczew](https://meblefabijanscy.pl/meble-na-wymiar-sochaczew)]
- **PFM Kuchnie** has project pages by street in Płock, such as [ul. Kolegialna](https://pfm-kuchnie.pl/meble-na-wymiar/kuchnia-na-wymiar-plock-ul-kolegialna/) (under 200 words) [V].
- **Panapor** covers Płock, Sochaczew and Kutno from one page. Its gallery had placeholder images when read [V]. Ranking a claim without proof is beatable.
- **Desto** repeats "Płock" in nearly every H2 and shows no address on the page [V]. Do not copy the style.
- **None of the local maker pages I opened offers a 3D planner.** The planner results are national chains. I did not check every Płock maker. Our planner is a strong *conversion* advantage but unlikely to rank for "projekt kuchni online" [I].
- **Brand confusion:** `formatka.app` is an unrelated furniture planner that appears for "formatka" queries [V]. Always write "Formatka Meble" plus Sierpc in titles and profiles.

## 2. Keyword map

Priority: A = first, B = next, C = later or only if data supports it. Relative, not volume-based.

| Cluster | Target URL | Primary | Secondary, with inflections | Intent | Priority |
|---|---|---|---|---|---|
| Home town + brand | `/` | meble na wymiar Sierpc | meble na wymiar w Sierpcu, meble na zamówienie Sierpc, stolarz Sierpc, stolarz w Sierpcu, producent mebli Sierpc, Formatka Meble, Formatka Sierpc | hire / brand | A |
| Płock | `/meble-na-wymiar-plock/` | meble na wymiar Płock | meble na wymiar w Płocku, kuchnie na wymiar w Płocku, meble kuchenne na wymiar Płock, szafy na wymiar w Płocku, meble na zamówienie Płock, stolarz Płock, Podolszyce | hire | A |
| Kitchens | `/oferta/kuchnie/` | kuchnie na wymiar (Sierpc, Płock) | kuchnia na wymiar w Sierpcu, meble kuchenne na wymiar, kuchnia na zamówienie, zabudowa kuchenna, mała kuchnia na wymiar | hire | A |
| Wardrobes | `/oferta/szafy-i-garderoby/` | szafy na wymiar (Sierpc, Płock) | szafa wnękowa na wymiar, szafy przesuwne na wymiar, garderoba na wymiar, zabudowa przedpokoju, szafa do zabudowy | hire | A |
| Bathroom | `/oferta/lazienki/` | meble łazienkowe na wymiar | szafka pod umywalkę na wymiar, zabudowa pralki, słupek łazienkowy na wymiar | hire | B |
| TV wall | `/oferta/zabudowy-rtv/` | zabudowa RTV na wymiar | ściana telewizyjna na wymiar, szafka RTV na wymiar, meble do salonu na wymiar | hire / ideas | B |
| Office | `/oferta/meble-biurowe/` | meble biurowe na wymiar | biurko na wymiar, meble do gabinetu, meble do biura Płock | hire | B |
| Child's room | `/oferta/pokoj-dziecka/` | meble dziecięce na wymiar | meble do pokoju dziecka, biurko dla dziecka na wymiar, meble młodzieżowe na wymiar | hire | C |
| Unusual pieces | `/oferta/na-zamowienie/` | nietypowe meble na zamówienie | regał na wymiar, biblioteczka na wymiar, toaletka na wymiar, zabudowa wnęki | hire | C |
| Quote | `/wycena/` | wycena mebli na wymiar online | wycena kuchni na wymiar, wycena szafy, bezpłatna wycena mebli, wycena mebli z projektu | quote | A for conversion, B for ranking |
| Planner | `/projektuj/` | projekt kuchni online | projekt szafy online, planer kuchni 3D, zaprojektuj szafę na wymiar, projektowanie mebli online | tool | A for conversion, C for ranking |
| Rypin | `/meble-na-wymiar-rypin/` | meble na wymiar Rypin | meble na wymiar w Rypinie, kuchnie na wymiar Rypin, stolarz Rypin | hire | B |
| Żuromin | `/meble-na-wymiar-zuromin/` | meble na wymiar Żuromin | meble na wymiar w Żurominie, kuchnie na wymiar w Żurominie, Bieżuń, Lubowidz | hire | B |
| Lipno | `/meble-na-wymiar-lipno/` | meble na wymiar Lipno | meble na wymiar w Lipnie, kuchnie na wymiar w Lipnie, szafy na wymiar Lipno | hire | B |
| Gostynin | `/meble-na-wymiar-gostynin/` | meble na wymiar Gostynin | meble na wymiar w Gostyninie, kuchnie na wymiar w Gostyninie | hire | C |
| Sochaczew | `/meble-na-wymiar-sochaczew/` | meble na wymiar Sochaczew | meble na wymiar w Sochaczewie, kuchnie na wymiar w Sochaczewie, szafy na wymiar Sochaczew | hire | Hold |
| Wider area | `/obszar-dzialania/` | meble na wymiar okolice Sierpca | Drobin (w Drobinie), Raciąż (w Raciążu), Bielsk (w Bielsku), powiat sierpecki, północne Mazowsze, mazowieckie | hire | B |
| Kitchen cost | `/poradnik/ile-kosztuje-kuchnia-na-wymiar/` | ile kosztuje kuchnia na wymiar | kuchnia na wymiar cena, kuchnia na wymiar cena za metr, ile kosztuje kuchnia na wymiar 2026 | budget | A |
| Wardrobe cost | `/poradnik/ile-kosztuje-szafa-na-wymiar/` | szafa na wymiar cena | ile kosztuje szafa na wymiar, szafa wnękowa cena, szafa przesuwna na wymiar cena | budget | B |
| Panel-block kitchen | `/poradnik/kuchnia-w-bloku-z-wielkiej-plyty/` | kuchnia w bloku z wielkiej płyty | mała kuchnia w bloku, wąska kuchnia w bloku, kuchnia do sufitu w bloku | plan | A |
| Sloping ceilings | `/poradnik/zabudowa-pod-skosami/` | zabudowa pod skosami | szafa pod skosem, garderoba na poddaszu, meble pod skosy, kuchnia ze skosem | plan | A |
| Measuring | `/poradnik/jak-zmierzyc-kuchnie/` | jak zmierzyć kuchnię do mebli na wymiar | pomiar kuchni, jak zmierzyć wnękę na szafę | prepare | B |
| Fronts | `/poradnik/jakie-fronty-do-kuchni/` | jakie fronty do kuchni | fronty laminowane czy lakierowane, płyta czy MDF | compare | C |

**Cannibalisation rules.** Sierpc belongs to `/`; do not add `/meble-na-wymiar-sierpc/`. General "Płock" intent belongs to the Płock page. Service pages keep "Sierpc, Płock" in the title because they are the only service pages, but link to the Płock page. If Search Console later shows both URLs swapping for "kuchnie na wymiar Płock", remove Płock from the kitchen title rather than adding a third page.

**Skipped on purpose.** "Meble na wymiar mazowieckie" (Warsaw makers, vague intent) is covered by one sentence on `/obszar-dzialania/`. "Kuchnie na wymiar Sierpc" and "stolarz Sierpc" need no separate URLs.

## 3. Page plan

### 3.1 All pages: title, H1, description

Lengths in brackets, checked by script (title ≤60, description ≤155). Titles are **complete**: use Next.js `title: { absolute: … }`, or the layout template adds "| Formatka Meble" again.

| URL | Status | Primary keyword | Title | H1 | Meta description |
|---|---|---|---|---|---|
| `/` | live, rewrite | meble na wymiar Sierpc | Meble na wymiar Sierpc, Płock i okolice \| Formatka Meble (56) | Meble na wymiar z Sierpca | Kuchnie, szafy, garderoby i łazienki na wymiar z Sierpca. Zaprojektuj zabudowę w przeglądarce, a my ją sprawdzimy, wycenimy, wykonamy i zamontujemy. (148) |
| `/oferta/` | live, rewrite | meble na zamówienie Sierpc | Meble na zamówienie: Sierpc i Płock \| Formatka Meble (52) | Meble na zamówienie do każdego pomieszczenia | Kuchnie, szafy, garderoby, łazienki, pokój dziecka, biuro i ściana RTV. Zobacz, co robimy na zamówienie w Sierpcu, Płocku i okolicach. (134) |
| `/oferta/kuchnie/` | live, expand | kuchnie na wymiar Sierpc / Płock | Kuchnie na wymiar Sierpc, Płock \| Formatka Meble (48) | Kuchnie na wymiar | Kuchnie na wymiar w Sierpcu, Płocku i okolicach: do bloku i do domu, także pod skosem. Ułóż szafki w 3D i wyślij projekt do wyceny. (131) |
| `/oferta/szafy-i-garderoby/` | live, expand | szafy na wymiar Płock / Sierpc | Szafy i garderoby na wymiar Sierpc, Płock \| Formatka (52) | Szafy i garderoby na wymiar | Szafy wnękowe, przesuwne i garderoby od ściany do ściany. Projekt, pomiar i montaż w Sierpcu, Płocku i okolicach. Zaprojektuj wnętrze szafy online. (147) |
| `/oferta/lazienki/` | live, expand | meble łazienkowe na wymiar Płock | Meble łazienkowe na wymiar Sierpc, Płock \| Formatka (51) | Meble łazienkowe na wymiar | Szafka pod umywalkę, słupek i zabudowa pralki w jednym wymiarze. Meble łazienkowe na zamówienie w Sierpcu, Płocku i okolicach. (126) |
| `/oferta/pokoj-dziecka/` | live, expand | meble dziecięce na wymiar | Meble do pokoju dziecka na wymiar \| Formatka Meble (50) | Meble do pokoju dziecka na wymiar | Biurko pod oknem, szafa, regał i szuflady dopasowane do pokoju i wieku dziecka. Meble na wymiar w Sierpcu, Płocku i okolicach. (126) |
| `/oferta/meble-biurowe/` | live, expand | meble biurowe na wymiar Płock | Meble biurowe na wymiar Sierpc, Płock \| Formatka (48) | Meble biurowe na wymiar | Biurka, regały na dokumenty i zabudowy do domowego gabinetu i firmy. Meble biurowe na wymiar w Sierpcu, Płocku i okolicach. (123) |
| `/oferta/zabudowy-rtv/` | NEW | zabudowa RTV na wymiar | Zabudowa RTV na wymiar Sierpc, Płock \| Formatka (47) | Zabudowy RTV i ściany telewizyjne na wymiar | Ściana pod telewizor z ukrytymi kablami, półkami i szafkami. Zabudowy RTV na wymiar w Sierpcu, Płocku i okolicach. Podaj wymiar ściany i wyślij projekt. (152) |
| `/oferta/na-zamowienie/` | live, narrow | nietypowe meble na zamówienie | Nietypowe meble na zamówienie \| Formatka Meble (46) | Nietypowe meble na zamówienie | Regał na kolekcję, toaletka, biblioteczka, zabudowa trudnej wnęki. Powiedz, co ma się zmieścić, a dobierzemy wymiary i materiał. (128) |
| `/projektuj/` | live, add HTML copy | projekt mebli online / projekt kuchni online | Projekt kuchni i szafy online za darmo \| Formatka Meble (55) | Zaprojektuj kuchnię lub szafę online | Wpisz wymiary ściany, ułóż szafki w 3D, wybierz kolory i wyślij projekt do wyceny w pracowni w Sierpcu. Za darmo i bez zakładania konta. (136) |
| `/wycena/` | NEW | wycena mebli na wymiar online | Wycena mebli na wymiar online \| Formatka Meble (46) | Wycena mebli na wymiar | Wyślij wymiary, zdjęcie, projekt PDF albo układ z naszego programu 3D. Sprawdzi go człowiek z pracowni w Sierpcu i przygotuje wycenę. (133) |
| `/portfolio/` | live, rebuild with real work | realizacje mebli na wymiar Sierpc | Realizacje i opinie: meble na wymiar \| Formatka Meble (53) | Realizacje i opinie klientów | Kuchnie, szafy i zabudowy, które wykonaliśmy, z miejscowością, wymiarami i materiałami. Do tego opinie klientów z Google. (121) |
| `/portfolio/[projekt]/` | NEW, one per real job | long tail, e.g. kuchnia pod skosem Sierpc | Kuchnia ze skosem, Sierpc: realizacja \| Formatka Meble (54) | Kuchnia ze skosem w Sierpcu | PRZYKŁAD. Kuchnia [szer.] cm ze skosem w Sierpcu: układ szafek, materiały, trudności przy pomiarze i zdjęcia po montażu. (120) |
| `/obszar-dzialania/` | NEW | meble na wymiar okolice Sierpca | Gdzie robimy meble: Sierpc, Płock, okolice \| Formatka (53) | Gdzie mierzymy i montujemy meble | Sierpc, Płock, Rypin, Lipno, Żuromin, Raciąż, Drobin, Gostynin. Sprawdź odległość od pracowni i zasady dojazdu na pomiar i montaż. (130) |
| `/meble-na-wymiar-plock/` | NEW, wave 1 | meble na wymiar Płock | Meble na wymiar Płock: kuchnie, szafy \| Formatka Meble (54) | Meble na wymiar w Płocku | Kuchnie, szafy i łazienki na wymiar w Płocku: Podolszyce, Stare Miasto, nowe osiedla. Pracownia w Sierpcu, około 41 km od centrum Płocka. (137) |
| `/meble-na-wymiar-rypin/` | NEW, wave 2 (gated) | meble na wymiar Rypin | Meble na wymiar Rypin: kuchnie, szafy \| Formatka Meble (54) | Meble na wymiar w Rypinie | Kuchnie, szafy i zabudowy na wymiar w Rypinie i okolicach. Pracownia w Sierpcu, około 31 km od Rypina. Zaprojektuj układ i wyślij do wyceny. (140) |
| `/meble-na-wymiar-zuromin/` | NEW, wave 2 (gated) | meble na wymiar Żuromin | Meble na wymiar Żuromin: kuchnie, szafy \| Formatka (50) | Meble na wymiar w Żurominie | Kuchnie, szafy i łazienki na wymiar w Żurominie, Bieżuniu i Lubowidzu. Pracownia w Sierpcu, około 34 km od Żuromina. (116) |
| `/meble-na-wymiar-lipno/` | NEW, wave 2 (gated) | meble na wymiar Lipno | Meble na wymiar Lipno: kuchnie, szafy \| Formatka Meble (54) | Meble na wymiar w Lipnie | Kuchnie, szafy i zabudowy na wymiar w Lipnie i okolicach. Pracownia w Sierpcu, około 38 km od Lipna. Zacznij od wymiaru ściany. (127) |
| `/meble-na-wymiar-gostynin/` | NEW, wave 2 (gated) | meble na wymiar Gostynin | Meble na wymiar Gostynin: kuchnie, szafy \| Formatka (51) | Meble na wymiar w Gostyninie | Kuchnie, szafy i zabudowy na wymiar w Gostyninie, do mieszkania i domu. Pracownia w Sierpcu, około 67 km. Koszt dojazdu podajemy przed wizytą. (142) |
| `/meble-na-wymiar-sochaczew/` | HOLD, owner decision | meble na wymiar Sochaczew | Meble na wymiar Sochaczew: kuchnie, szafy \| Formatka (52) | Meble na wymiar w Sochaczewie | Kuchnie, szafy i zabudowy do nowych mieszkań i domów w Sochaczewie. Zaprojektuj online i wyślij do wyceny, zanim umówimy pomiar. (128) |
| `/poradnik/` | NEW | (hub, no target) | Poradnik: meble na wymiar bez wpadek \| Formatka Meble (53) | Poradnik o meblach na wymiar | Ceny, pomiar, materiały i układy szafek wyjaśnione przez pracownię meblową z Sierpca. Krótko, z rysunkami i wymiarami. (118) |
| `/poradnik/ile-kosztuje-kuchnia-na-wymiar/` | NEW, wave 1 | ile kosztuje kuchnia na wymiar | Ile kosztuje kuchnia na wymiar w 2026 roku? \| Formatka (54) | Ile kosztuje kuchnia na wymiar w 2026 roku? | Trzy przykładowe kuchnie z wyceną pozycja po pozycji: korpusy, fronty, blat, okucia i montaż. Zobacz, co naprawdę podnosi cenę. (127) |
| `/poradnik/ile-kosztuje-szafa-na-wymiar/` | NEW, wave 1 | szafa na wymiar cena | Szafa na wymiar: cena i co na nią wpływa \| Formatka (51) | Ile kosztuje szafa na wymiar? | Od czego zależy cena szafy na wymiar: szerokość, drzwi przesuwne czy uchylne, szuflady, lustra i montaż. Przykłady z wymiarami. (127) |
| `/poradnik/kuchnia-w-bloku-z-wielkiej-plyty/` | NEW, wave 1 | kuchnia w bloku z wielkiej płyty | Kuchnia w bloku z wielkiej płyty: układy i wymiary (50) | Kuchnia w bloku z wielkiej płyty: jak ją zaplanować | Wąska kuchnia, pion, kratka wentylacyjna i ściany, które nie trzymają kąta. Sprawdzone układy z wymiarami, które otworzysz w programie 3D. (138) |
| `/poradnik/zabudowa-pod-skosami/` | NEW, wave 1 | zabudowa pod skosami | Zabudowa pod skosami: szafa i kuchnia na poddaszu (49) | Zabudowa pod skosami: szafa, garderoba, kuchnia | Jak zmierzyć skos i ściankę kolankową, co zmieści się pod dachem i jakie drzwi wybrać. Rysunki i przykłady układów. (115) |
| `/poradnik/jak-zmierzyc-kuchnie/` | NEW, wave 2 | jak zmierzyć kuchnię do mebli na wymiar | Jak zmierzyć kuchnię pod meble na wymiar \| Formatka (51) | Jak zmierzyć kuchnię pod meble na wymiar | Co zmierzyć przed wyceną: ściany w trzech punktach, okno, przyłącza i wentylację. Lista do wydruku i miejsce na wymiary w programie 3D. (135) |
| `/poradnik/jakie-fronty-do-kuchni/` | NEW, wave 2 | jakie fronty do kuchni | Jakie fronty do kuchni: laminat, MDF czy lakier? (48) | Jakie fronty do kuchni wybrać? | Laminat, folia, lakier i drewno w codziennym użyciu: co się rysuje, co lubi odchodzić przy piekarniku i za co się dopłaca. (122) |
| `/zasady/` | live | (support) gwarancja, zaliczka na meble | Zasady współpracy: umowa, termin, gwarancja \| Formatka (54) | Zasady współpracy | Jak wygląda wycena, pomiar, umowa, zaliczka, termin i gwarancja na meble na wymiar w pracowni Formatka Meble w Sierpcu. (119) |
| `/faq/` | live | (support) | Meble na wymiar: pytania i odpowiedzi \| Formatka Meble (54) | Pytania i odpowiedzi | Ile się czeka, gdzie dojeżdżamy, co przygotować do wyceny i jak działa projektowanie na stronie. Krótkie odpowiedzi pracowni z Sierpca. (135) |
| `/kontakt/` | live | Formatka Meble Sierpc kontakt | Kontakt: Formatka Meble, Sierpc, ul. Kościuszki 8 (49) | Kontakt | Formatka Meble, ul. Tadeusza Kościuszki 8, Sierpc. Zadzwoń: 663 448 666 albo wyślij wymiary i zdjęcia. Poniedziałek–piątek, 7:00–17:00. (135) |
| `/polityka-prywatnosci/` | live | none | Polityka prywatności \| Formatka Meble (37) | Polityka prywatności | Jakie dane zbiera Formatka Meble, po co, jak długo je trzyma i jakie masz prawa. (80) |

Claims to confirm before publishing: "za darmo" (planner) and travel rules. The cost guide description assumes three real itemised examples exist.

### 3.2 Which town pages deserve to exist

**Publishing gate, all four needed:** (1) the owner confirms he works there; (2) at least one real job or client quote from that town or its county, with permission; (3) at least 40% of the text would be false if you swapped the town name; (4) travel and measurement terms for that town are stated. If a page fails, the town stays on `/obszar-dzialania/`. The 40% test is my working rule, not Google's.

| Town | Verdict | Angle that makes it unique |
|---|---|---|
| Sierpc | Use `/` | Workshop address, 1970s panel blocks, new terraced houses. |
| Płock | **Build now**, add project photos as soon as they exist | Three housing types: Podolszyce blocks, Old Town tenements, new developments. Planner starting layouts for each. |
| Rypin | Wave 2 | Large cooperative stock; town across the voivodeship border but only about 31 km away. |
| Żuromin | Wave 2 | 1–2 street-level facts about blocks, plus Bieżuń and Lubowidz. |
| Lipno | Wave 2 | Estates with known build years: Sikorskiego 1976–89, Jagiellonów 1992. |
| Gostynin | Wave 2, last | About 67 km, beyond the draft 50 km free-measurement limit. Say so openly. |
| Sochaczew | **Hold** | New developments and "plan sockets before plastering". Only if the owner takes jobs there. |
| Kutno, Ciechanów | **No page** | 90 and 75 km. Kutno has a strong neighbour workshop; Ciechanów has at least five local makers. |
| Drobin, Raciąż, Bielsk | Hub entry only | Close, but too small to support honest separate pages. |

**Sochaczew option.** This matches zone C (remote first) in the draft `content/miasta.ts`, which is still unapproved. If wanted, launch as a remote-first offer: project online, estimate, then measurement only for larger jobs. Minimum order value is the owner's call.

### 3.3 Outline for a town page (400–700 words)

1. H1, one sentence with distance and what you do there. Buttons: "Zaprojektuj" and "Wyślij do wyceny".
2. Housing in this town and what it means for furniture. **Different in every town.**
3. Real job from the area: photo, dimensions, material, difficulty.
4. Travel, measurement and installation terms.
5. Two or three questions people in that town would ask.
6. Links to three services, one guide, `/obszar-dzialania/`.

Sample opening, Płock (facts from section 4; check with owner):

> Pracownię mamy w Sierpcu, około 41 km od centrum Płocka. Na Podolszycach, budowanych od 1983 roku, szafki trzeba dopasować do pionów i ścian, które rzadko trzymają kąt. W nowych mieszkaniach częściej chodzi o aneks, który ma wyglądać jak część salonu. Zacznij od szerokości ściany, resztę sprawdzimy na miejscu.

The statements about crooked walls and kitchen annexes are trade experience [I]; the owner should confirm them.

### 3.4 Guides: what must be original

| Guide | Original element competitors lack |
|---|---|
| Kitchen cost | Three itemised quotes for the same wall in basic, middle and high version. Each opens in the planner. |
| Wardrobe cost | Same method for a 200 cm recess: hinged vs sliding doors, few vs many drawers. |
| Panel-block kitchen | Real layouts at 180, 240 and 300 cm that open in the planner. |
| Sloping ceilings | Drawing of three measurements to take. A Google review from Michał Leszek already mentions "nietypowe wymiary i skosy w kuchni". |
| Measuring | Printable sheet with the same fields as the planner. |
| Fronts | Photos of samples from the workshop after real use. |

**Price context, not for publishing as our prices.** Sources disagree widely: Oferteo's 2025 article gives custom kitchens 1,400–2,500 zł/mb in one section and 1,400–5,000 zł/mb for custom furniture in another, without a method [V, [Oferteo](https://www.oferteo.pl/artykuly/meble-na-wymiar-czy-gotowe)]. Other 2026 guides run from 1,000 to 15,000 zł/mb [S]. That confusion is the opening: honest worked examples beat another range. Update the year in the title only when prices are really reviewed.

### 3.5 Internal linking

- **Header:** Oferta, Realizacje, Projektuj, Poradnik, Kontakt, button "Wycena". **Footer:** all services, `/obszar-dzialania/`, live town pages, zasady, FAQ.
- **Service → ** matching planner layout (`/projektuj/?typ=…`), cost guide, two matching projects, Płock page.
- **Guide → ** one service page near the top, planner with a preset, `/wycena/`.
- **Project → ** its service and its town page. **Town → ** its projects. This two-way link is what turns a town page into a real page.
- **Hub → ** every live town page. No orphan pages.
- Use descriptive Polish anchors: "kuchnie na wymiar w Płocku", never "kliknij tutaj".

### 3.6 Search funnels

| Enters with | Lands on | Sees first | Next step | Lead |
|---|---|---|---|---|
| "meble na wymiar Płock/Sierpc" | home or town page | who, where, real job, distance | planner or phone | quote or call |
| "szafy na wymiar…" | service page | recess layouts | planner preset | quote with drawing |
| "ile kosztuje…" | cost guide | three worked prices | "wyceń swoją ścianę" | quote |
| "kuchnia w bloku / pod skosami" | guide | layouts with sizes | open layout in planner | quote with drawing |
| "projekt mebli mam gotowy" | `/wycena/` | upload field | send PDF/photo/CAD | quote |
| Brand or map | home or Google profile | phone, reviews, hours | call | call |

## 4. Local facts for unique copy

### 4.1 Road distance from the centre of Sierpc

[V as a calculation] OSRM driving route, OpenStreetMap data, centre to centre, no traffic, run 30 Dec 2026 ([router.project-osrm.org](https://project-osrm.org/)). Check in Google Maps before publishing; round to "około".

| Town | km | min | | Town | km | min |
|---|---|---|---|---|---|---|
| Drobin | 26.5 | 25 | | Płock, Podolszyce | 45.6 | 50 |
| Bielsk | 26.6 | 27 | | Płońsk | 58.0 | 59 |
| Rypin | 31.4 | 41 | | Włocławek | 63.5 | 66 |
| Żuromin | 34.4 | 40 | | Gostynin | 66.6 | 69 |
| Raciąż | 36.1 | 35 | | Ciechanów | 74.5 | 73 |
| Lipno | 38.4 | 39 | | Kutno | 89.5 | 92 |
| Płock, centre | 41.5 | 45 | | Sochaczew | 101.5 | 101 |

### 4.2 Facts by town

**Sierpc**
- The housing cooperative (SML-W) had 65 buildings and 2,812 flats, home to about 40% of residents, at its 60th anniversary. In the 1970s it built 47 buildings with 2,060 flats using large panels: Braci Tułodzieckich, Osiedlowa, then Jana Pawła II and Narutowicza. Osiedle Niepodległości started in the 1990s. The first block with a lift and underground parking came in 2013. [V, [ekstrasierpc.pl](https://ekstrasierpc.pl/pl/11_wiadomosci/1957_60-lat-spoldzielni-mieszkaniowej-lokatorsko-wlasno-ciowej-w-sierpcu.html), figures from the anniversary year]
- Planned: Apartamenty Centrum (72 flats, about 42–59 m², delivered unfinished) and Różane Osiedle on ul. Mickiewicza (terraced houses, over 100 planned). [V as plans, [sponsored article](https://ekstrasierpc.pl/pl/669_artykuly-sponsorowane/23165_nowe-inwestycje-mieszkaniowe-w-sierpcu.html); check status]
- *Use:* the strongest local angle of all. "Znamy kuchnie na Jana Pawła II" works only if the owner has worked there.

**Płock**
- Podolszyce Północne started in 1983 (Płocki Kombinat Budowlany); Petrobudowa built Podolszyce Południowe. Miedza and Kapliczka mixed large panels with newer methods. [V, [plock24 1](https://www.plock24.pl/z-chaosu-do-nowoczesnosci-narodziny-osiedla-podolszyce-ratunek-dla-powodzian-i-symbol-odrodzenia-miasta), [plock24 2](https://www.plock24.pl/petrobudowa-giganci-z-zglenickiego-od-wielkiej-plyty-do-prywatyzacyjnego-wiru-lat-90)]. So "Podolszyce = wielka płyta" is only partly true. One search summary of a local history book gave 1962–1970 for "Północ", which conflicts and was not resolved.
- New homes: PIK near ul. Graniczna, four six-storey buildings, flats of 30–80 m², completion planned for end of 2026 and first move-ins mid-2027. [V, [Portal Płock](https://portalplock.pl/wiadomosci/rosnie-nowe-osiedle-w-plocku-teraz-szesciopietrowce-ile-za-metr-kwadratowy/FEBs0Odxbmi5m7Y9aQmU), Aug 2025]. **People moving in mid-2027 need kitchens then: aim the Płock page and a guide at them.**
- Strefa 57, ul. Bielska/Przemysłowa: first two buildings under way; about 1,020 flats proposed, not approved in full at the time. [V, [Tygodnik Płocki](https://tp.com.pl/artykul/planuja-w-plocku-osiedle-n1861369), Sept 2026]
- Osiedle Żyzna, over 300 flats in ten buildings. [S]

**Rypin**
- Cooperative: 65 residential buildings, 1,866 flats, about 6,300 residents, registered 1965. [V, [SMLW Rypin](https://smwrypinie.home.pl/autoinstalator/wordpress/?page_id=2), page undated]
- Dębowe Zacisze, ul. Koszarowa 6, 174 flats. [S, [MK Inwestycje](https://mkinwestycje.com/zrealizowane-inwestycje/rypin/debowe-zacisze/)]

**Lipno**
- Cooperative manages 47 buildings: Sikorskiego 17 (1976–1989), Jagiellonów 9 (1992), Korczaka 3 (1982–1983), Armii Krajowej 4 (1967–1972), Reymonta and Mickiewicza 6 (1961–1984). [V, [SM Lipno](https://smlipno.com.pl/wykaz-nieruchomosci-before-import/)]
- Build year does not prove construction type. Do not write "wielka płyta" about these without checking.

**Żuromin**
- "Żurominianka" lists 26 buildings in Żuromin, including Szkolna 5–11 (45 flats each) and Wyzwolenia 21–29 (20 each), plus three in Lubowidz and one in Bieżuń. No build years. [V, [Żurominianka](https://smzurominianka.pl/nasze-bloki/)]

**Gostynin**
- Nowa 3 in the centre is the cooperative's 70th residential building; flats 26–76 m². [V, [nowa3.pl](https://nowa3.pl/)]
- Holiday homes converted to year-round use are a competitor's angle [V, Fabijańscy]. Do not copy it unless true for us.

**Sochaczew**
- SochoResidences, ul. 15 Sierpnia: 145 flats in stage one, 14 blocks in the end; Pasaż Żeromskiego: 67 flats of 40–70 m²; ul. Olimpijska: 10 blocks and 570 flats planned. [V as plans, [tusochaczew.pl](https://tusochaczew.pl/pl/11_wiadomosci/59546_nowe-mieszkania-w-sochaczewie-ceny-robia-wrazenie-.html), date not captured, prices look several years old]
- Osiedle Kochanowskiego: 72 flats in stage one. [V, [e-sochaczew](https://e-sochaczew.pl/artykul/nowe-osiedle-w-sochaczewie-n1752902)]

**Not obtained:** official counts of houses vs flats by town. The GUS BDL service hit its request limit. Get "mieszkania oddane do użytkowania" per gmina at [bdl.stat.gov.pl](https://bdl.stat.gov.pl/) to rank towns by new homes; that is a better demand signal than population.

## 5. Structured data, Google Business Profile, AI search

### 5.1 Google's current rules

| Topic | Rule | What we do |
|---|---|---|
| FAQ | Not shown since 7 May 2026 [V, [changelog](https://developers.google.com/search/updates)] | Visible FAQ in HTML. Skip `FAQPage`; it brings no Google feature. |
| Own reviews | If a business controls reviews about itself, pages using `LocalBusiness` or `Organization` are ineligible for stars, **including embedded Google or Facebook review widgets**. "Don't aggregate reviews or ratings from other websites." [V, [review snippet](https://developers.google.com/search/docs/appearance/structured-data/review-snippet), 2026-09-08] | Show Google reviews as text with a link. **No `Review` or `AggregateRating` markup.** Current code correctly has none. |
| LocalBusiness | `name` and `address` required; phone, URL, hours, geo (5+ decimals), priceRange recommended. Use the most specific type. [V, [local business](https://developers.google.com/search/docs/appearance/structured-data/local-business), 2026-09-08] | One entity, one `@id`. |
| HowTo | Not in the current gallery [V, [gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery)] | Do not use for the measuring guide. |

### 5.2 Markup by page

| Page | JSON-LD |
|---|---|
| All | `LocalBusiness` subtype with `@id: https://www.formatka-meble.pl/#firma`, plus `WebSite` on `/` |
| All except `/` | `BreadcrumbList` |
| Services | `Service` with `provider` → `#firma`, `areaServed`, `serviceType` |
| Towns | `Service` with one `areaServed` city. **Never a second LocalBusiness or a fake local address.** |
| Guides | `Article` with real author, `datePublished`, `dateModified` |
| Projects | `ImageObject` for original photos, with creator |

`Service` has no Google rich result; it only clarifies meaning. Changes to the existing block in `app/layout.tsx`: add `@id` and `geo`; confirm the NIP (the code notes it came from Oferteo); keep `FurnitureStore` only if customers can visit and buy there, otherwise use `HomeAndConstructionBusiness`.

### 5.3 Technical issues found in the current code

1. `app/oferta/[slug]/page.tsx` uses `u.opis.slice(0, 155)`, which cuts descriptions mid-word. Add title and description fields to `content/oferta.ts`.
2. The planner needs server-rendered text (how it works, what happens after sending). An empty 3D canvas gives Google nothing to index.
3. Canonicals: query versions such as `/projektuj/?typ=kuchnia` should point to `/projektuj/`.
4. `sitemap.ts` needs the new URLs and real `lastModified` dates.
5. The live site's main URLs (`/oferta/`, `/portfolio/`, `/faq/`, `/kontakt/`, `/polityka-prywatnosci/`) all return 200 and match the new site, so **no redirects are needed for them** [V]. Keep the old anchors `#kuchnia`, `#szafa`, `#lazienka`, `#dzieci`.
6. At launch: verify in Search Console, submit the sitemap, make sure no `noindex` remains.

### 5.4 Google Business Profile

For "near me" and town searches this probably matters more than the website [I]. The map pack was not visible in this research.

- **Name:** exactly the real-world name. No "Meble na wymiar Płock" in the name; Google forbids extra information and may suspend the profile. [V, [guidelines](https://support.google.com/business/answer/3038177?hl=en)]
- **Address:** show it only if customers are received at Kościuszki 8; otherwise hide it and set a service area. One profile only; no virtual Płock office. The service area should stay within about two hours' drive [V, same]. All towns above fit, including Sochaczew at about 1 h 41 min.
- **Address conflict to check:** Panorama Firm lists another firm, "Arczi Meble Artur Zalewski", at Kościuszki 8 [S, [listing](https://panoramafirm.pl/stolarz/mazowieckie,sierpecki,sierpc)]. Ask the owner; two similar profiles at one address can cause trouble.
- **Categories:** as few as possible [V]. Choose the nearest to furniture/cabinet maker as primary. I could not confirm the exact Polish names; use the picker.
- **Weekly:** one real job photo with a short note. **Every finished job:** ask for a review by SMS with a direct link; suggest mentioning the town and what was made, never offer a reward.
- **Reply to every review**, including the older ones. The site states 4.8 from 32 reviews (28 Dec 2026).
- **Link** to `/` with UTM tags; use `/wycena/` as the quote link.
- **Clean up listings:** same name, address and phone on Oferteo (two pages appear for the firm), Panorama Firm, pkt.pl, Cylex, Fixly, Facebook. The Facebook page in search results (`Formatka-100077296942912`) differs from the one in `content/firma.ts` (`Formatka-101604929091211`): find out which is active.

### 5.5 AI search

Google's own guidance [V, [AI features](https://developers.google.com/search/docs/appearance/ai-features), 2026-12-02]:

- A page must be indexed and allowed a snippet. The site must **also be included in "Search generative AI features" in Search Console. Check this setting at launch.**
- No special schema is needed. Google ignores `llms.txt`; skip it.
- Google Business Profile helps local businesses appear in AI answers.
- Search Console reports visibility in these features.

What to write, from inference [I]:

- Answer the question in the first two sentences under each H2, then explain.
- State facts in full: "Formatka Meble to pracownia mebli na wymiar w Sierpcu, ul. Tadeusza Kościuszki 8." Use identical wording on the site and in profiles.
- Publish numbers no one else has: worked prices, dimensions of real jobs, actual lead times.
- Put prices and dimensions in HTML tables, not images.
- Keep Oferteo, Fixly and local portals accurate; they dominate small-town results and are likely sources for AI answers.
- Do not block AI crawlers in `robots.txt` if the owner wants to be recommended by ChatGPT and similar tools. The current file blocks only `/api/`.

## 6. Order of work and measurement

| When | Do |
|---|---|
| Before launch | Owner's four decisions, 6–10 real jobs, fix descriptions, home + services + Płock + hub + `/wycena/` |
| Week 1 | Search Console, sitemap, AI setting, Business Profile clean-up |
| Month 1 | Kitchen cost, panel-block kitchen and sloping-ceiling guides |
| Months 2–3 | Rypin, Żuromin, Lipno once each passes the gate; wardrobe cost, measuring |
| Month 4 | Review Search Console by page; decide on Gostynin, Sochaczew, fronts guide |

Measure leads, not only positions: quote submissions by landing page, planner starts → sends, phone taps, and town given in the form. The privacy policy says the site has no analytics or cookies, so adding any tool means updating `content/polityka.ts`. Search Console needs nothing on the page for DNS verification.
