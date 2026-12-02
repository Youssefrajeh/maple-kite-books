import type { Product } from "@/lib/products";

// A simple drawn cover used until you add real cover images.
export default function BookCover({ product, large = false }: { product: Product; large?: boolean }) {
  return (
    <div
      className={large ? "book-cover book-cover-large" : "book-cover"}
      style={{ background: product.cover.bg, color: product.cover.accent }}
      aria-hidden="true"
    >
      <span className="book-cover-ages">Ages {product.ages}</span>
      <span className="book-cover-title">{product.title}</span>
      <span className="book-cover-sub">{product.subtitle}</span>
      <span className="book-cover-brand">Maple Kite Books</span>
    </div>
  );
}
