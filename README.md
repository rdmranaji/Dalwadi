# Dalwadi & Associates website

Home page for Dalwadi & Associates, Cost Accountants. Next.js, pre-built as a static page.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

- Live preview: https://rdmranaji.github.io/Dalwadi/ (every push to `main` updates it)
- Firm details, partners, services and form dates: `lib/site.ts`
- Knowledge bank documents: `lib/knowledge.ts` (one line per document)
- Cost audit limits: `lib/cost-audit.ts`
- Partner photos: `public/partners/`. Firm logo: `public/logo.png`

## Before launch

- [ ] Firm confirms names, offices, services and all wording
- [ ] A partner checks the cost audit limits and CRA form dates
- [ ] Connect the enquiry form to email (it sends nothing now)
- [ ] Add the privacy policy page
- [ ] Set `live: true` in `lib/site.ts` (the site is hidden from Google until then)

## Content rules (ICMAI)

No fees or "free". No "best", "leading", "expert" or "specialist". No guarantees, testimonials or client names
without written consent. Keep the disclaimer, firm name, registration number and address in the footer.
