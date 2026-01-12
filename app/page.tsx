"use client";

import { useProducts } from "@/context/ProductContext";
import ProductGrid from "@/components/ProductGrid";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";

export default function Home() {
  const { filtered, products, loading, error, category } = useProducts();
  const categories = Array.from(new Set(products.map((p) => p.category)));
  if (loading)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <img src="/images/loading.gif" alt="Loading" className="w-24 h-24" />
        <p className="text-lg font-medium text-gray-600">Loading product...</p>
      </div>
    );
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <main className="p-6 space-y-4">
      <div className="flex flex-col md:flex-row gap-4">
        <SearchBar />
        <CategoryFilter categories={categories} />
      </div>

      {category === "favorites" && filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-500 text-lg flex flex-col gap-10">
          No products present in favorites.
        </div>
      ) : (
        <ProductGrid products={filtered} />
      )}
    </main>
  );
}
