# Mercado’s Market

A **fictional** neighborhood grocery store, built as a portfolio project with React and Vite.
No real products, orders or payments. Every product, price and stock count is made up.

## Status

- [x] Storefront: home page, shop by aisle, search, sort, product pages, 404 page
- [x] Unit and data tests, run in CI before every deploy
- [ ] API and database (Node/Express + PostgreSQL)
- [ ] Cart and checkout screens
- [ ] Checkout with Stripe in **test mode** (no real cards)
- [ ] Order confirmation and error states

## What to look at

- **Hash router with untrusted-input handling** ([`src/lib/router.js`](src/lib/router.js)).
  Anyone can craft a link, so every value read from the URL is decoded safely, length-capped,
  and checked against an allow-list (categories, sort options) or a strict pattern (product slugs).
- **Money as integer cents** ([`src/lib/money.js`](src/lib/money.js)), never floating-point dollars.
- **Pure catalog logic** ([`src/lib/catalog.js`](src/lib/catalog.js)): filtering, accent-insensitive
  search ("maiz" finds "maíz"), sorting and stock levels, all easy to unit test and ready to move
  to the API.
- **Mock data shaped like the future API** ([`src/data/catalog.js`](src/data/catalog.js)), so the
  backend can replace it with a fetch without touching the pages.

- **Tests** ([`tests/`](tests/)): `npm test` covers the router (including hostile links), money,
  catalog logic, and data checks on the catalog that mirror the database constraints to come:
  unique ids and slugs, no orphaned products, whole non-negative prices and stock.
  Products whose category is missing are dropped before any page sees them, like an inner join.

## Security and privacy

- No accounts, tracking, third-party scripts or fonts, and no network requests yet.
- All text is rendered by React (escaped); there is no `dangerouslySetInnerHTML`.
- The production build sets a strict Content-Security-Policy (`script-src 'self'`, no inline
  scripts or styles) and `referrer: no-referrer` ([`vite.config.js`](vite.config.js)).
- Display settings are stored in this browser only and validated against an allow-list.
- `.env` files are gitignored; future API and Stripe keys will live only on the server.

## Accessibility

- WCAG AA contrast in dark, light and high-contrast themes; text size and reduce-motion settings.
- Stock level is shown with an icon, words and color, never color alone.
- Skip link, visible focus, and focus moves to the new page heading on every navigation.
- Touch targets are at least 44px.

## Run locally

Requires Node 20 or newer.

```bash
npm install
npm run dev
npm test
```
