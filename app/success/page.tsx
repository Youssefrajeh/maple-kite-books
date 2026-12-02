import type { Metadata } from "next";
import Link from "next/link";
import { getPaidSlugs } from "@/lib/stripe";
import { getProduct, type Product } from "@/lib/products";
import ClearCart from "@/components/ClearCart";

export const metadata: Metadata = { title: "Thank you", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;

  let books: Product[] = [];
  let problem: string | null = null;

  if (!session_id) {
    problem = "We couldn't find your order.";
  } else {
    try {
      const slugs = await getPaidSlugs(session_id);
      books = slugs.map((s) => getProduct(s)).filter((p): p is Product => Boolean(p));
      if (books.length === 0) problem = "Your payment hasn't been confirmed yet. Please refresh this page in a moment.";
    } catch {
      problem = "We couldn't check your order right now. Please refresh this page.";
    }
  }

  return (
    <section className="section">
      <div className="container narrow">
        {problem ? (
          <>
            <h1>Almost there</h1>
            <p>{problem}</p>
            <Link href="/shop" className="btn btn-primary">
              Back to shop
            </Link>
          </>
        ) : (
          <>
            <ClearCart />
            <h1>Thank you! 🎉</h1>
            <p>Your books are ready. Download them below and print at home.</p>
            <ul className="download-list">
              {books.map((b) => (
                <li key={b.slug}>
                  <span>
                    {b.title} {b.subtitle}
                  </span>
                  <a
                    className="btn btn-primary btn-small"
                    href={`/api/download?session_id=${encodeURIComponent(session_id!)}&slug=${encodeURIComponent(b.slug)}`}
                  >
                    Download PDF
                  </a>
                </li>
              ))}
            </ul>
            <p className="muted small">Keep this page bookmarked: the links keep working for this order.</p>
          </>
        )}
      </div>
    </section>
  );
}
