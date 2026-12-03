# The Baraati Club: Website

Astro static site for The Baraati Club, a wedding planning studio in Mumbai and Navi Mumbai.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs static files to dist/
npm run preview   # serves dist/
```

Deploy the `dist/` folder to any static host (Netlify, Vercel, Cloudflare Pages).

## Before launch: replace these placeholders

All in `src/data/site.ts` unless noted.

- [ ] `contact.phoneDisplay`, `contact.phoneHref`: real phone number
- [ ] `contact.whatsapp`: WhatsApp number, digits only with country code (e.g. `919820012345`)
- [ ] `contact.email`: real email address
- [ ] `contact.instagram`, `contact.instagramHandle`: real Instagram profile
- [ ] `enquirySheetUrl` (optional): the Google Apps Script Web app URL from `scripts/enquiries-sheet.gs` (setup steps are at the top of that file). Every enquiry is then saved to a Google Sheet and emailed as an alert. The form always opens WhatsApp with the details pre-filled as well.
- [ ] `astro.config.mjs` → `site`: the real domain (used for the sitemap, canonical URLs and social previews)
- [ ] When real events happen, replace the mood photographs in `src/assets/mood/` with your own work and drop the "Mood" labels.

Nothing on the site claims past events, clients, testimonials or numbers. Keep it that way until they are real.

## Editing content

All copy lives in `src/data/site.ts`: the six functions (haldi, mehndi, sangeet, baraat & pheras, reception, decor), services, process, promises, ways of working, areas served and FAQs. Pages read from it, so one edit updates everywhere.

## Photo credits (mood references, Unsplash License)

| File | Photo | Photographer |
|---|---|---|
| hero.jpg | https://unsplash.com/photos/BEdxXAiRfRM | AMISH THAKKAR |
| pheras.jpg | https://unsplash.com/photos/7O422yG_b80 | AMISH THAKKAR |
| bridal.jpg | https://unsplash.com/photos/riV3lfWZoOg | AMISH THAKKAR |
| haldi.jpg | https://unsplash.com/photos/CwQH94nSarc | Arun Prakash |
| haldi-bowls.jpg | https://unsplash.com/photos/eSflvcBdC8c | Amit Rana |
| mehndi.jpg | https://unsplash.com/photos/ZVRwm75I4S8 | Rejaul Karim |
| decor.jpg | https://unsplash.com/photos/EEeGY0XgNSw | Sangram Rakate |
| petals.jpg | https://unsplash.com/photos/eeHR9Il2lts | Kruti Mehta |
| reception.jpg | https://unsplash.com/photos/ykcXm_u84sg | shades by 43 |
| rituals.jpg | https://unsplash.com/photos/FuRnvLJCz_I | Anmol Gadataranavar |

The footer states that photographs are mood references, not the studio's own events.
