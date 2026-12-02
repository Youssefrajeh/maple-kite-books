import type { Product } from "@/lib/products";

// Shows the real cover image when there is one, otherwise a simple drawn cover.
export default function BookCover({ product, large = false }: { product: Product; large?: boolean }) {
  if (product.image) {
    return (
      <img
        src={product.image}
        alt={`Cover of ${product.title} ${product.subtitle}`}
        className={large ? "book-cover-img book-cover-large" : "book-cover-img"}
        width={935}
        height={1210}
      />
    );
  }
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
