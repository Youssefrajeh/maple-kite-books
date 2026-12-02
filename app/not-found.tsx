import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container narrow">
        <h1>Page not found</h1>
        <p>This page flew away like a kite.</p>
        <Link href="/shop" className="btn btn-primary">
          Go to the shop
        </Link>
      </div>
    </section>
  );
}
