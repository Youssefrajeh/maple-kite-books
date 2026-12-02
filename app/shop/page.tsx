import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, PRODUCTS, type Category } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export const metadata: Metadata = { title: "Shop" };

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const active = CATEGORIES.find((c) => c.id === category)?.id as Category | undefined;
  const list = active ? PRODUCTS.filter((p) => p.category === active) : PRODUCTS;

  return (
    <section className="section">
      <div className="container">
        <h1>Shop books</h1>
        <nav className="filters" aria-label="Filter by category">
          <Link href="/shop" className={!active ? "chip chip-active" : "chip"} aria-current={!active ? "page" : undefined}>
            All books
          </Link>
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              href={`/shop?category=${c.id}`}
              className={active === c.id ? "chip chip-active" : "chip"}
              aria-current={active === c.id ? "page" : undefined}
            >
              {c.name}
            </Link>
          ))}
        </nav>
        {list.length === 0 ? (
          <div className="coming-soon">
            <h2>{PRODUCTS.length === 0 ? "Our first books are on the way" : "No books in this category yet"}</h2>
            <p className="muted">We're making new coloring and learning books. Check back soon.</p>
          </div>
        ) : (
          <div className="product-grid">
            {list.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
