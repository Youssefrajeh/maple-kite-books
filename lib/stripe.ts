import Stripe from "stripe";

let stripe: Stripe | null = null;

export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error("STRIPE_SECRET_KEY is not set. Add it to .env.local (see .env.example).");
  }
  if (!stripe) stripe = new Stripe(key);
  return stripe;
}

// Checks a Checkout Session and returns the book slugs it paid for (empty if not paid).
export async function getPaidSlugs(sessionId: string): Promise<string[]> {
  const session = await getStripe().checkout.sessions.retrieve(sessionId);
  if (session.payment_status !== "paid") return [];
  const raw = session.metadata?.slugs ?? "";
  return raw.split(",").filter(Boolean);
}
