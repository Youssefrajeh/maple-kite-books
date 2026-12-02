"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export default function Header() {
  const { items, ready } = useCart();
  const count = ready ? items.length : 0;

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Maple Kite Books home">
          <img src="/brand/logo.png" alt="" width={44} height={44} className="brand-logo" />
          <span className="brand-name">
            Maple <span className="brand-accent">Kite</span>
          </span>
        </Link>
        <nav className="main-nav" aria-label="Main">
          <Link href="/shop">Shop</Link>
          <Link href="/#how-it-works">How it works</Link>
          <Link href="/cart" className="cart-link">
            Cart
            <span className="cart-count" aria-label={`${count} items in cart`}>
              {count}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
