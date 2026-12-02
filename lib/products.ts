// The book catalog. Prices are in cents (CAD): 499 = $4.99.

export type Category = "coloring" | "arabic" | "english" | "bilingual";

export type Product = {
  slug: string;
  title: string;
  subtitle: string;
  category: Category;
  ages: string;
  pages: number;
  price: number;
  description: string;
  highlights: string[];
  cover: { bg: string; accent: string };
  // File name inside the /private-files folder (never put paid PDFs in /public)
  file: string;
  featured?: boolean;
};

export const CATEGORIES: { id: Category; name: string; blurb: string }[] = [
  { id: "coloring", name: "Coloring Books", blurb: "Big, bold pages for little hands" },
  { id: "arabic", name: "Arabic Learning", blurb: "Letters, tracing and first words" },
  { id: "english", name: "English Learning", blurb: "ABCs, phonics and handwriting" },
  { id: "bilingual", name: "Arabic & English", blurb: "Learn both languages side by side" },
];

// Add your real books here as they are ready. Example:
//
// {
//   slug: "arabic-alphabet-tracing",
//   title: "Arabic Alphabet",
//   subtitle: "Tracing Book",
//   category: "arabic",
//   ages: "4–7",
//   pages: 60,
//   price: 799, // $7.99 CAD
//   description: "…",
//   highlights: ["…", "…"],
//   cover: { bg: "#5AA9B5", accent: "#FFF8EC" },
//   file: "arabic-alphabet-tracing.pdf", // put the PDF in /private-files
//   featured: true,
// },
export const PRODUCTS: Product[] = [
  // TEMPORARY test book for checking Stripe checkout. Delete before launch.
  {
    slug: "test-book",
    title: "Test Book",
    subtitle: "Checkout test",
    category: "coloring",
    ages: "3–6",
    pages: 2,
    price: 100,
    description: "A temporary item for testing payments and downloads. Not a real book.",
    highlights: ["2-page test PDF", "Used to test Stripe checkout"],
    cover: { bg: "#F5B82E", accent: "#1E2A44" },
    file: "test-book.pdf",
    featured: true,
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function categoryName(id: Category): string {
  return CATEGORIES.find((c) => c.id === id)?.name ?? id;
}
