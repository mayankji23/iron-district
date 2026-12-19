# Iron District

A Next.js landing-page **template** for a gym / strength-and-performance
studio, designed with Mumbai gyms in mind. It is a single-page marketing
site with program and pricing sections, coach profiles, and a working
lead-capture form that forwards enquiries to a Formspree form, with
WhatsApp click-to-chat as a fallback contact channel.

**Live demo:** https://iron-district-mayank-db9f.vercel.app

> **Template / demo note:** Iron District is not a real gym. The coaches,
> stats, testimonial, pricing, contact details, address, and hours shown
> in the demo are sample placeholder data, included so the layout can be
> evaluated as a finished page. They do not describe real people, real
> clients, or real results. Replace all of it with a real business's own
> details before using this template for one — see
> [Customization](#customization).

## Features

- **Single-page landing layout** (`app/page.tsx`): fixed header with
  desktop and mobile navigation, hero, stats strip, philosophy section,
  programs, pricing tiers, coaches, a results/testimonial section, a
  contact section, and a footer.
- **Lead-capture form** (`app/components/lead-form.tsx`): collects name,
  phone number, program of interest, and preferred time slot. Indian
  mobile numbers are validated on both the client and the server
  (10 digits, starting with 6–9).
- **Lead API route** (`app/api/lead/route.ts`): `POST /api/lead`
  re-validates the submission and forwards it to a Formspree form when
  the `FORMSPREE_ENDPOINT` environment variable is set. Without it,
  submissions are appended to `data/leads.csv` as a local-development
  fallback (that file does not persist on serverless hosts such as
  Vercel, so set the environment variable in production).
- **WhatsApp click-to-chat**: pre-filled `wa.me` links in the contact
  section, footer, and the form's success state, plus `tel:` / `mailto:`
  links and a Google Maps directions link.
- **Centralized content config** (`site.config.ts`): business name,
  contact details, address, hours, socials, programs, pricing tiers,
  coaches, and image paths all live in one file, so rebranding the
  template for a different gym mostly means editing that file.
- **Responsive design**: Tailwind CSS layouts that adapt from mobile
  (including a scrollable mobile nav) to large desktop screens.
- **SEO and structured data** (`app/layout.tsx`): page metadata with
  keywords and a canonical URL, Open Graph and Twitter card tags,
  robots directives, and schema.org `ExerciseGym` JSON-LD (address,
  opening hours, phone) for local search.
- **Typography**: Geist and Geist Mono loaded via `next/font`.

## Tech stack

Versions are taken from `package.json`:

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16.3.6 (App Router) |
| UI | React 19.2.8, React DOM 19.2.8 |
| Language | TypeScript ^5 |
| Styling | Tailwind CSS ^4 (via `@tailwindcss/postcss` ^4) |
| Linting | ESLint ^9 with `eslint-config-next` 16.3.6 |
| Lead delivery | Formspree (via environment variable), CSV fallback locally |

## Project structure

```text
iron-district/
├── app/
│   ├── api/
│   │   └── lead/
│   │       └── route.ts        # POST /api/lead — validates and forwards leads
│   ├── components/
│   │   └── lead-form.tsx       # Lead-capture form (client component)
│   ├── globals.css             # Tailwind import and site styles
│   ├── layout.tsx              # Metadata, fonts, JSON-LD structured data
│   └── page.tsx                # Landing page sections
├── data/
│   └── .gitignore              # Keeps local lead captures out of git
├── site.config.ts              # All business content: contact, programs,
│                               # pricing, coaches, image paths (sample data)
├── .env.example                # Template for FORMSPREE_ENDPOINT (no secrets)
├── CONTRIBUTING.md             # Forking vs. improving the template
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── package.json
├── package-lock.json
├── LICENSE
└── README.md
```

## Getting started

Prerequisites: Node.js and npm.

```bash
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # run ESLint
```

### Connecting the lead form to Formspree

The form works locally without any configuration (submissions are
appended to `data/leads.csv`). For production, connect your own
Formspree form so enquiries land in a real inbox:

1. Create a form at [formspree.io](https://formspree.io) and copy its
   endpoint URL.
2. Copy `.env.example` to `.env.local` and set the endpoint:

   ```bash
   FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
   ```

3. On your hosting platform (for example Vercel), add the same
   `FORMSPREE_ENDPOINT` environment variable and redeploy.

The API route forwards the visitor's name, phone, chosen program, and
preferred time slot. If the forward fails, the visitor is shown an
error and prompted to use WhatsApp instead, so an enquiry is not
silently lost.

## Customization

To adapt this template for a real gym:

1. **Edit `site.config.ts`** — replace the sample business name, email,
   phone / WhatsApp number, address, opening hours, `siteUrl`, social
   links, programs, pricing tiers, and coach profiles with real ones.
2. **Replace the remaining sample content in `app/page.tsx`** — the
   stats strip figures and the results/testimonial section are defined
   there and are placeholder demo content.
3. **Add your own images.** Image files are not included in this
   repository. The template references these paths (configurable in
   `site.config.ts`), so add your own photos at:
   - `public/images/hero.jpg` — hero background (also the Open Graph image)
   - `public/images/coach-arjun.jpg` — first sample coach / results section
   - `public/images/coach-maya.jpg` — second sample coach / contact background

   Rename them and update the paths in `site.config.ts` to match your
   own coaches and branding.
4. **Connect your own Formspree form** as described above, and confirm
   the WhatsApp number in `site.config.ts` is the business's real one.
5. **Update the SEO fields** in `app/layout.tsx` (title, description,
   keywords) if the business name or city changes; the structured data
   is generated from `site.config.ts`.

## Project status

A finished template / portfolio demo, not a live business site. The
deployed demo linked above runs with the sample data and sample images;
this repository intentionally ships without image files, so a fresh
clone shows missing images until you add your own (see
[Customization](#customization)). There is no automated test suite —
`npm run lint` and `npm run build` are the checks, plus clicking through
the page and lead form locally. In production the lead form needs
`FORMSPREE_ENDPOINT` set, as described above; without it, submissions
only land in a local CSV that does not persist on serverless hosts.

Contributions to the template itself are welcome — see
[CONTRIBUTING.md](CONTRIBUTING.md). Forking and rebranding it for a real
gym needs no permission beyond the license below.

## Author

Built by Mayank as a portfolio project and a reusable starting point for
gym landing pages.

## License

Released under the [MIT License](LICENSE).
