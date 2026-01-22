import * as XLSX from "xlsx";
import type { Product } from "../data/products";

export type ProductRow = Partial<{
  id: number | string;
  name: string;
  price: number | string;
  image: string;
  description: string;
  category: string;
}>;

function coerceNumber(value: unknown): number | undefined {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const n = Number(value);
    return Number.isFinite(n) ? n : undefined;
  }
  return undefined;
}

function coerceString(value: unknown): string | undefined {
  if (typeof value === "string") return value.trim();
  return undefined;
}

export function rowsToProducts(rows: ProductRow[]): Product[] {
  const out: Product[] = [];

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i] ?? {};

    const id = coerceNumber(row.id) ?? i + 1;
    const name = coerceString(row.name) ?? "";
    const price = coerceNumber(row.price) ?? 0;
    const image =
      coerceString(row.image) ??
      "https://via.placeholder.com/900x675?text=Product";
    const description = coerceString(row.description) ?? "";
    const category = coerceString(row.category) ?? "General";

    if (!name) continue; // skip empty rows

    out.push({ id, name, price, image, description, category });
  }

  return out;
}

export async function loadProductsFromXlsx(url: string): Promise<Product[]> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.status}`);

  const arrayBuffer = await res.arrayBuffer();
  const workbook = XLSX.read(arrayBuffer, { type: "array" });
  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) return [];

  const sheet = workbook.Sheets[firstSheetName];
  const rows = XLSX.utils.sheet_to_json<ProductRow>(sheet, { defval: "" });

  return rowsToProducts(rows);
}
