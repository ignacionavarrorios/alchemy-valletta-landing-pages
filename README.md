# Alchemy Valletta landing pages

Two lead-generation landing pages for Alchemy Valletta (AdCulture client):

- `facials/index.html`: New Year Glow Up, free skin analysis + tailored facial
- `massage/index.html`: Holiday Reset, the Alchemy Signature Massage

Each page is a single self-contained HTML file (CSS and JS inline). Photos and the logo live in `public/images/`.

## How the form works
2 quiz questions, then name + mobile (email optional). On submit the lead is posted as JSON to `WEBHOOK_URL`, then the visitor sees a booking step with the Fresha link.

**To do before launch:** set `WEBHOOK_URL` in the `<script>` at the bottom of each page to the Growth Apex inbound webhook. It is empty for now, so leads are only logged to the browser console.

UTM parameters and `fbclid` are passed through with every lead. Each page sends its own `source` (`alchemy-facials-glow-reset`, `alchemy-massage-holiday-reset`).

## Run locally
```
npm install
npm run dev
```

## Deploy
Any static host works (Vercel, Netlify, Lovable). Build with `npm run build` and serve `dist/`.
