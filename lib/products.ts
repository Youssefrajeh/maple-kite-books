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
  // Optional real cover and sample page images (paths under /public)
  image?: string;
  sample?: string;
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
  {
    slug: "arabic-alphabet-tracing",
    title: "My Arabic Alphabet",
    subtitle: "Trace & Learn",
    category: "arabic",
    ages: "4–7",
    pages: 32,
    price: 699,
    description:
      "A friendly first Arabic letters book. Each of the 28 letters gets its own page: a big letter to look at, a word with full vowel marks (with English meaning), the letter's four shapes, three rows of tracing, and the word to trace. Kids draw the word in their own picture box.",
    highlights: [
      "All 28 Arabic letters, one page each",
      "Beginning, middle and end letter shapes",
      "Tracing rows and a word to trace on every page",
      "Alphabet chart, parent tips and a completion certificate",
      "Printable PDF, US Letter (also prints fine on A4)",
    ],
    cover: { bg: "#1E2A44", accent: "#F5B82E" },
    image: "/covers/arabic-alphabet-tracing.png",
    sample: "/covers/arabic-alphabet-tracing-sample.png",
    file: "arabic-alphabet-tracing.pdf",
    featured: true,
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function categoryName(id: Category): string {
  return CATEGORIES.find((c) => c.id === id)?.name ?? id;
}
