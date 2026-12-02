"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export default function AddToCartButton({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const { add, has, ready } = useCart();
  const inCart = ready && has(slug);

  if (inCart) {
    return (
      <Link href="/cart" className={compact ? "btn btn-ghost btn-small" : "btn btn-ghost"}>
        In cart ✓
      </Link>
    );
  }

  return (
    <button type="button" className={compact ? "btn btn-primary btn-small" : "btn btn-primary"} onClick={() => add(slug)}>
      Add to cart
    </button>
  );
}
