import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, getProduct, categoryName } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import BookCover from "@/components/BookCover";
import AddToCartButton from "@/components/AddToCartButton";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Book not found" };
  return { title: `${product.title} ${product.subtitle}`, description: product.description };
}

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <section className="section">
      <div className="container">
        <Link href="/shop" className="text-link">
          ← Back to shop
        </Link>
        <div className="book-detail">
          <BookCover product={product} large />
          <div className="book-info">
            <p className="product-category">{categoryName(product.category)}</p>
            <h1>
              {product.title} <span className="product-sub">{product.subtitle}</span>
            </h1>
            <p className="muted">
              Ages {product.ages} · {product.pages} pages · Printable PDF
            </p>
            <p className="price price-large">{formatPrice(product.price)}</p>
            <p>{product.description}</p>
            <ul className="highlights">
              {product.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <AddToCartButton slug={product.slug} />
            <p className="muted small">Instant download after payment. Print on letter or A4 paper.</p>
          </div>
        </div>
        {product.sample && (
          <div className="sample">
            <h2>Look inside</h2>
            <img src={product.sample} alt={`A sample page from ${product.title}`} width={935} height={1210} />
          </div>
        )}
      </div>
    </section>
  );
}
