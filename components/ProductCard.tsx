import Link from "next/link";
import type { Product } from "@/lib/products";
import { categoryName } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import BookCover from "./BookCover";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link href={`/books/${product.slug}`} className="product-card-link">
        <BookCover product={product} />
        <p className="product-category">{categoryName(product.category)}</p>
        <h3 className="product-title">
          {product.title} <span className="product-sub">{product.subtitle}</span>
        </h3>
        <p className="muted small">
          Ages {product.ages} · {product.pages} pages · PDF
        </p>
      </Link>
      <div className="product-card-foot">
        <span className="price">{formatPrice(product.price)}</span>
        <AddToCartButton slug={product.slug} compact />
      </div>
    </article>
  );
}
