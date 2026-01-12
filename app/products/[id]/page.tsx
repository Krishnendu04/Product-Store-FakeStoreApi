"use client";

import { use, useEffect, useState } from "react";
import { Product } from "@/types/product";
import Link from "next/link";
import { useProducts } from "@/context/ProductContext";
const API_URL = process.env.NEXT_PUBLIC_PRODUCTS_API!;
export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const { favorites, toggleFavorite } = useProducts();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProduct() {
      try {
        const res = await fetch(`${API_URL}/${id}`);
        if (!res.ok) throw new Error("Failed");
        const data: Product = await res.json();
        setProduct(data);
      } catch {
        setError("Failed to load product details.");
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  if (loading)
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <img
        src="/images/loading.gif"
        alt="Loading"
        className="w-24 h-24"
      />
      <p className="text-lg font-medium text-gray-600">
        Loading product...
      </p>
    </div>
  );
  if (error) return <p className="p-10 text-red-500">{error}</p>;
  if (!product) return null;

  const isFav = favorites.includes(product.id);

  return (
    <div className="max-w-4xl mx-auto p-6 grid md:grid-cols-2 gap-8">
      <img src={product.image} className="h-80 object-contain" />

      <div>
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p className="my-4">{product.description}</p>
        <p className="font-semibold text-lg">${product.price}</p>
        <p className="text-sm text-gray-500">{product.category}</p>

        <div className="flex items-center gap-4 mt-16">
          <Link href="/">
            <button className="px-4 py-2 hover:scale-105 bg-slate-800 text-gray-200 rounded">
              Back
            </button>
          </Link>

          <button
            onClick={() => toggleFavorite(product.id)}
            className={`px-4 py-2 hover:scale-105 rounded border
              ${isFav ? "bg-red-500 text-white" : "bg-white text-gray-700"}`}
          >
            {isFav ? "❤️ Favorited" : "🤍 Add to Favorites"}
          </button>
        </div>
      </div>
    </div>
  );
}
