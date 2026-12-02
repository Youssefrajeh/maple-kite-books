import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-brand">Maple Kite Books</p>
          <p className="muted-light">Printable coloring and learning books in Arabic and English.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <Link href="/shop">Shop</Link>
          <Link href="/#how-it-works">How it works</Link>
          <Link href="/cart">Cart</Link>
        </nav>
      </div>
      <div className="container">
        <p className="muted-light small">© {new Date().getFullYear()} Maple Kite Books. For personal and classroom use.</p>
      </div>
    </footer>
  );
}
