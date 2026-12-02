"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { getProduct, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import BookCover from "@/components/BookCover";

export default function CartPage() {
  const { items, remove, ready } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const products = items.map((slug) => getProduct(slug)).filter((p): p is Product => Boolean(p));
  const total = products.reduce((sum, p) => sum + p.price, 0);

  async function checkout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slugs: products.map((p) => p.slug) }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error ?? "Checkout failed. Please try again.");
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout failed. Please try again.");
      setLoading(false);
    }
  }

  return (
    <section className="section">
      <div className="container cart">
        <h1>Your cart</h1>

        {!ready ? (
          <p className="muted">Loading your cart…</p>
        ) : products.length === 0 ? (
          <div className="empty">
            <p>Your cart is empty.</p>
            <Link href="/shop" className="btn btn-primary">
              Browse books
            </Link>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {products.map((p) => (
                <li key={p.slug} className="cart-row">
                  <div className="cart-thumb">
                    <BookCover product={p} />
                  </div>
                  <div className="cart-info">
                    <Link href={`/books/${p.slug}`} className="cart-title">
                      {p.title} {p.subtitle}
                    </Link>
                    <p className="muted small">Printable PDF · {p.pages} pages</p>
                  </div>
                  <span className="price">{formatPrice(p.price)}</span>
                  <button type="button" className="btn btn-ghost btn-small" onClick={() => remove(p.slug)}>
                    Remove
                  </button>
                </li>
              ))}
            </ul>
            <div className="cart-summary">
              <p className="cart-total">
                Total <strong>{formatPrice(total)}</strong> <span className="muted small">CAD</span>
              </p>
              {error && (
                <p className="error" role="alert">
                  {error}
                </p>
              )}
              <button type="button" className="btn btn-primary btn-large" onClick={checkout} disabled={loading}>
                {loading ? "Opening secure checkout…" : "Checkout"}
              </button>
              <p className="muted small">Secure payment by Stripe. Download links appear right after payment.</p>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
