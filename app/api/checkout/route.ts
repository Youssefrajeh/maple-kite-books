import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { getProduct, type Product } from "@/lib/products";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const raw = (body as { slugs?: unknown })?.slugs;
  if (!Array.isArray(raw) || raw.length === 0) {
    return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
  }

  // Prices always come from the server catalog, never from the browser.
  const unique = Array.from(new Set(raw.filter((s): s is string => typeof s === "string")));
  const products = unique.map((s) => getProduct(s)).filter((p): p is Product => Boolean(p));
  if (products.length === 0) {
    return NextResponse.json({ error: "Those books are no longer available." }, { status: 400 });
  }

  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? request.headers.get("origin") ?? "http://localhost:3000";

  try {
    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      line_items: products.map((p) => ({
        quantity: 1,
        price_data: {
          currency: "cad",
          unit_amount: p.price,
          product_data: {
            name: `${p.title} ${p.subtitle} (PDF)`,
            description: `Printable PDF · ${p.pages} pages · Ages ${p.ages}`,
          },
        },
      })),
      metadata: { slugs: products.map((p) => p.slug).join(",") },
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    return NextResponse.json({ error: "Checkout is not available right now. Please try again." }, { status: 500 });
  }
}
