import Link from "next/link";
import { CATEGORIES, PRODUCTS } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const featured = (PRODUCTS.some((p) => p.featured) ? PRODUCTS.filter((p) => p.featured) : PRODUCTS).slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <h1>
              Coloring and learning books <span className="hl-orange">for little hands</span>
            </h1>
            <p className="hero-lead">
              Printable books in Arabic and English. Buy, download the PDF, and start coloring and learning today.
            </p>
            <div className="hero-actions">
              <Link href="/shop" className="btn btn-primary btn-large">
                Shop books
              </Link>
              <Link href="/#how-it-works" className="btn btn-outline-light btn-large">
                How it works
              </Link>
            </div>
          </div>
          <div className="hero-art">
            <img src="/brand/logo.png" alt="Maple Kite Books logo: a smiling kite with a book, over a maple leaf" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {featured.length > 0 ? (
            <>
              <div className="section-head">
                <h2>Popular books</h2>
                <Link href="/shop" className="text-link">
                  See all books →
                </Link>
              </div>
              <div className="product-grid">
                {featured.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            </>
          ) : (
            <div className="coming-soon">
              <h2>Our first books are on the way</h2>
              <p className="muted">
                We're drawing coloring books and writing Arabic and English learning books right now. Check back soon.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <h2>Find the right book</h2>
          <div className="category-grid">
            {CATEGORIES.map((c) => (
              <Link key={c.id} href={`/shop?category=${c.id}`} className={`category-card cat-${c.id}`}>
                <span className="category-name">{c.name}</span>
                <span className="category-blurb">{c.blurb}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="how-it-works">
        <div className="container">
          <h2>How it works</h2>
          <ol className="steps">
            <li>
              <span className="step-num">1</span>
              <h3>Choose your books</h3>
              <p>Pick coloring books or learning books for your child's age.</p>
            </li>
            <li>
              <span className="step-num">2</span>
              <h3>Download the PDF</h3>
              <p>Pay securely with Stripe and get your download links right away.</p>
            </li>
            <li>
              <span className="step-num">3</span>
              <h3>Print at home</h3>
              <p>Print on regular letter or A4 paper, as many times as your family needs.</p>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
