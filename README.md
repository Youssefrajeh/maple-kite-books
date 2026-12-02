# Maple Kite Books — online store

Online store for printable children's coloring books and Arabic & English learning books.
Customers add books to a cart, pay with Stripe Checkout, and download the PDFs right after payment.

Built with **Next.js 15 (App Router) + TypeScript + Stripe**. No database yet: the catalog lives in `lib/products.ts`.

## Run it on your computer

1. Install the packages:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and add your **Stripe test secret key**
   (Stripe Dashboard → Developers → API keys, the one starting with `sk_test_`).
3. Start the site:
   ```bash
   npm run dev
   ```
4. Open http://localhost:3000

To test a payment, use Stripe's test card `4242 4242 4242 4242`, any future date, any CVC.

## Add your real books

1. Add each book to `PRODUCTS` in `lib/products.ts` (there's an example in the comments):
   title, price (in cents, CAD), description, ages, page count. Until you add one, the site shows "coming soon".
2. Put each book's PDF in `private-files/`, named exactly like its `file` value.
   Files there are never public: `/api/download` only sends them after Stripe confirms the order is paid.

## Logo

`public/brand/logo.png` is the logo shown in the header and the hero.
Download the full-size 3D logo from Canva and save it over that file (keep the same name).

## How it is organised

```
app/
  page.tsx               Home: hero, popular books, categories, how it works
  shop/page.tsx          All books, filter by category (?category=coloring)
  books/[slug]/page.tsx  One book's page
  cart/page.tsx          Cart + checkout button
  success/page.tsx       After payment: download links
  api/checkout/route.ts  Creates the Stripe Checkout session (prices come from the server)
  api/download/route.ts  Checks the paid order, then sends the PDF
components/              Header, Footer, cart (localStorage), cards, covers
lib/products.ts          The catalog
lib/stripe.ts            Stripe client + "is this order paid?" check
private-files/           Paid PDFs (not public)
public/brand/            Logo
```

## Going live (later)

- Hosted on Render (see `render.yaml`). In the Render dashboard, set `STRIPE_SECRET_KEY` (live key) and `NEXT_PUBLIC_SITE_URL` in the project settings.
- When the catalog grows, move books to Supabase (a `books` table) and the PDFs to a private Supabase Storage bucket.
- Add a Stripe webhook to email customers their download links.
