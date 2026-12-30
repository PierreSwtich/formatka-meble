# AI sketch from a photo: what is needed to test or launch it

**Status, 30 December 2026: built, switched off, no key.** Nothing is sent to any AI company. Customers who upload a photo send it to the workshop by e-mail, and a person prepares the layout. The site is complete without this feature.

## What it does

1. The customer picks the furniture type, types in the wall size and adds a photo.
2. The browser shrinks the photo and removes its location data.
3. After the customer agrees, our server sends the photo to Anthropic (Claude).
4. A cabinet layout comes back and opens in the 3D editor, where the customer can change it.

It arranges cabinets. It does not create a picture of the finished room.

## What is already built

| Part | File |
|---|---|
| Customer screen, consent, error messages | `components/studio/ZeZdjecia.tsx` |
| Server endpoint and limits | `public/api/szkic-ai.php` |
| Turning the answer into a safe layout | `zeSzkicu` in `lib/projekt/store.ts` |
| Switch | `szkicAi` in `content/integracje.ts` |
| Place for the key | template: `docs/formatka-ustawienia.przyklad.php` |
| Privacy policy text | appears by itself when the switch is on |

If the key is missing, a limit is reached or the AI fails, the customer is directed to send the photo to a person.

## What I need from you

| | To test | To launch |
|---|---|---|
| Anthropic API key from https://platform.claude.com | yes | yes, a separate one |
| Prepaid credit and a monthly spending limit | small amount | set to your budget |
| Account that allows 30-day data retention (the model requires it) | yes | yes |
| Password-protected test address on PHP hosting, such as a subdomain | yes | no |
| 10 wall photos with real widths and heights, no people in them | yes | no |
| Someone from the workshop to judge the 10 layouts | yes | no |
| Lawyer's look at the consent and privacy text | no | yes |
| Your decision on the daily limit (now 40) | no | yes |

**Do not send the key in chat or e-mail, and do not put it in the repository.** You type it into the settings file on the server.

## Cost

About $0.04 per sketch. This is an estimate, not a measurement; the test will show the real figure.

| Sketches | Estimate |
|---|---|
| 10-photo test | $0.40 |
| 100 a month | $4 |
| Daily limit of 40 reached every day for 30 days | $48 |

Limits: 4 sketches an hour per visitor, 40 a day in total.

## Test, without touching the live site

1. Build a separate copy. In PowerShell: `$env:NEXT_PUBLIC_SZKIC_AI = "1"; npm run build; Remove-Item Env:NEXT_PUBLIC_SZKIC_AI`
2. Upload `out/` to the password-protected test address.
3. Copy `docs/formatka-ustawienia.przyklad.php` to `formatka-ustawienia.php`, enter the key, and upload it one level **above** the test site's folder. That folder must not be the live site's parent folder too, or the live endpoint would also get the key.
4. Run the 10 photos. More than 4 an hour from one connection is blocked, so spread them out.
5. Run `npm run build` again without the variable before uploading the live site.

`npm run dev` shows the screen but cannot make a sketch, because it does not run PHP.

**Suggested pass mark:**
- at least 7 of 10 layouts are a useful start, in the workshop's opinion,
- none covers a window or door,
- every failure leads to the "send to a person" option,
- the real cost per sketch is acceptable to you.

## Launch

1. Pass the test and have the texts checked.
2. Put the live key in `formatka-ustawienia.php` above the live site's folder.
3. Set `szkicAi: true` in `content/integracje.ts`, run `npm run build`, upload `out/`.
4. Make one sketch on the live site and check the cost in the Anthropic console.

**To switch it off:** remove the key from the server; it stops at once and customers are sent to a person. Then set `szkicAi: false` and rebuild, so the screen and policy match.

## Known limits

- Checked only against a stand-in AI server, never the real model. Layout quality is unknown until the test.
- The AI does not measure from the photo. It relies on the size the customer types.
- One wall only. Sloping ceilings and L-shaped kitchens go to a person.
- If the main model declines a photo, Anthropic may answer with a backup model.
