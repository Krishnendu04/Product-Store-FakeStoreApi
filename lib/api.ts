import { Product } from "@/types/product";
const API_URL = process.env.NEXT_PUBLIC_PRODUCTS_API!;
export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}
