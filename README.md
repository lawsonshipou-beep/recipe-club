# Recipe Club

Recipe Club is a recipe discovery website with search, categories, favorites, recipe details, and Free/Plus/Premium plan previews.

## Run locally

1. Install Node.js.
2. Run `npm install`.
3. Run `npm start`.
4. Open `http://localhost:3000`.

The website files are served from `public/`. Add the Recipe Club page as `public/index.html` before deployment.

## Payments

The Stripe Checkout route is a starter only. Do not accept real payments until verified Stripe webhooks, authenticated member accounts, server-side subscription checks, cancellation/renewal handling, and privacy/terms are implemented. A parent/guardian or eligible business account owner should manage payment-provider setup. Never commit `.env` or secret keys.
