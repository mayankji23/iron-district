# Contributing

Iron District is a landing-page template. There are two ways to use it,
and both are fine:

- **Fork it and make it yours** — rebrand it for a real gym by editing
  `site.config.ts` and the sample sections in `app/page.tsx`, as described
  in the README's "Customization" section. No need to send those changes
  back.
- **Improve the template itself** — layout, accessibility, form handling,
  documentation. Pull requests for these are welcome.

## Getting set up

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # ESLint
npm run build      # production build
```

Image files are not included in this repository, so a fresh clone will
show missing images until you add your own at the paths listed in the
README. The page layout and lead form work without them.

To test lead delivery end to end, copy `.env.example` to `.env.local` and
set your own `FORMSPREE_ENDPOINT`. Without it, submissions are appended
to `data/leads.csv` locally.

## Ground rules

- **Keep sample data labelled as sample data.** The coaches, stats,
  testimonial, pricing, and contact details in this repo are fictional
  placeholders. If you touch that content, keep the "sample" labelling
  visible in the UI and the README — the template must never look like a
  real gym with real results.
- **Never commit real lead data.** `data/leads.csv`, real phone numbers,
  and private outreach notes must stay out of git. The `.gitignore`
  already excludes lead captures; please don't work around it.
- **Never commit secrets.** `.env.local` and any real Formspree endpoint
  stay local or in your hosting platform's environment variables.
- **Only add images you have the rights to use**, and think twice before
  adding large binaries — the template is deliberately image-free so
  forks supply their own photography.
- **Keep content config-driven.** Business details belong in
  `site.config.ts`, not hardcoded in components, so rebranding stays a
  one-file job.
- **Check both layouts.** Verify your change at a mobile width and on
  desktop, and keep the lead form's client- and server-side validation
  in sync if you touch either.

## Checking your change

There is no automated test suite. Before opening a pull request, please
run `npm run lint` and `npm run build`, and click through the page and
the lead form (including an invalid phone number) in `npm run dev`.
