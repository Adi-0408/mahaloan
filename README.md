# MahaLoan Finance — React + Vite

Modular React 19 + Vite + Tailwind CSS v4 rewrite of the MahaLoan Finance Nova application (`nova-loan`).

## Run locally

```sh
npm install
npm run dev
```

## Build & test

```sh
npm test
npm run build
```

## Architecture

- `src/context/LoanContext.jsx` — Shared state (`lang`, `loanProducts`, `applications`, `faqs`, `testimonials`, `siteSettings`, modal visibility, and `localStorage` persistence under `mahaloan_nova_*`).
- `src/data/` — Default bilingual Marathi/English loan schemes, demo applications, FAQs, customer testimonials, and site configuration.
- `src/utils/` — Tested EMI & FOIR eligibility calculators (`finance.js`) and WhatsApp deep-link builders (`whatsapp.js`).
- `src/hooks/useDialogAccessibility.js` — Modal focus trapping, Escape dismissal, body scroll lock, and focus restoration.
- `src/components/` — Modular React components for each page section, multi-step loan application modal, status tracker modal, and floating support widgets.
- `src/styles/` — Tailwind CSS v4 entry (`index.css`) and Nova warm ivory/tan visual system (`nova.css`).
