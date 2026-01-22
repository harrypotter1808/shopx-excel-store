import { useEffect, useMemo, useState } from "react";
import type { Product } from "../data/products";
import { products as fallbackProducts } from "../data/products";
import ProductCard from "./ProductCard";
import { loadProductsFromXlsx, rowsToProducts, type ProductRow } from "../utils/loadProductsFromXlsx";
import * as XLSX from "xlsx";

const DEFAULT_XLSX_URL = "/products.xlsx";

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>(fallbackProducts);
  const [status, setStatus] = useState<"idle" | "loading" | "loaded" | "error">("idle");
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      setStatus("loading");
      setMessage("Loading products...");
      try {
        const loaded = await loadProductsFromXlsx(DEFAULT_XLSX_URL);
        if (cancelled) return;

        if (loaded.length > 0) {
          setProducts(loaded);
          setStatus("loaded");
          setMessage("Loaded products from Excel.");
        } else {
          setStatus("error");
          setMessage(
            "products.xlsx was found but had no rows. Using fallback demo products."
          );
        }
      } catch {
        if (cancelled) return;
        setStatus("error");
        setMessage(
          "No products.xlsx found yet. Using fallback demo products. Add public/products.xlsx to load from Excel."
        );
      }
    };

    run();

    return () => {
      cancelled = true;
    };
  }, []);

  const subtitle = useMemo(() => {
    if (status === "loading") return "Loading from Excel...";
    return "Free shipping over $100 Â· 30-day returns";
  }, [status]);

  const onUpload = async (file: File) => {
    setStatus("loading");
    setMessage("Parsing uploaded Excel...");
    try {
      const arrayBuffer = await file.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      if (!sheetName) throw new Error("No sheets found");
      const sheet = workbook.Sheets[sheetName];
      const rows = XLSX.utils.sheet_to_json<ProductRow>(sheet, { defval: "" });
      const parsed = rowsToProducts(rows);

      if (parsed.length === 0) throw new Error("No valid product rows found");

      setProducts(parsed);
      setStatus("loaded");
      setMessage(`Loaded ${parsed.length} products from uploaded Excel.`);
    } catch (e) {
      setStatus("error");
      setMessage(
        `Could not read that Excel file. Make sure the first sheet has columns: id, name, price, image, description, category.`
      );
    }
  };

  return (
    <section id="products" className="products">
      <div className="section-header">
        <div>
          <p className="eyebrow">Curated picks</p>
          <h2>Featured products</h2>
        </div>
        <div className="section-meta">
          <p className="muted">{subtitle}</p>
          <label className="upload">
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void onUpload(file);
              }}
            />
            Upload Excel
          </label>
        </div>
      </div>

      {message ? (
        <p className={status === "error" ? "note warn" : "note"}>{message}</p>
      ) : null}

      <div className="grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductList;
