import { readFile } from "node:fs/promises";
import path from "node:path";
import { getPaidSlugs } from "@/lib/stripe";
import { getProduct } from "@/lib/products";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const sessionId = url.searchParams.get("session_id");
  const slug = url.searchParams.get("slug");

  if (!sessionId || !slug) {
    return new Response("Missing order details.", { status: 400 });
  }

  const product = getProduct(slug);
  if (!product) return new Response("Book not found.", { status: 404 });

  // Only send the file if this Stripe order is paid AND included this book.
  let paid: string[] = [];
  try {
    paid = await getPaidSlugs(sessionId);
  } catch {
    return new Response("Could not verify your order.", { status: 400 });
  }
  if (!paid.includes(slug)) {
    return new Response("This download isn't part of a paid order.", { status: 403 });
  }

  const filePath = path.join(process.cwd(), "private-files", path.basename(product.file));
  try {
    const data = await readFile(filePath);
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${path.basename(product.file)}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    console.error(`Missing PDF for ${slug}: ${filePath}`);
    return new Response("Sorry, this file isn't available yet. Please contact us.", { status: 404 });
  }
}
