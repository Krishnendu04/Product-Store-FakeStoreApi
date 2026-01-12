"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Product } from "@/types/product";
import { fetchProducts } from "@/lib/api";

interface ProductContextType {
  products: Product[];
  filtered: Product[];
  favorites: number[];
  search: string;
  category: string;
  loading: boolean;
  error: string;
  page: number;

  setPage: React.Dispatch<React.SetStateAction<number>>;
  setSearch: (v: string) => void;
  setCategory: (v: string) => void;
  toggleFavorite: (id: number) => void;
}

const ProductContext = createContext<ProductContextType | null>(null);

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const stored = localStorage.getItem("favorites");
    if (stored) {
      setFavorites(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(() => setError("Failed to load products"))
      .finally(() => setLoading(false));
  }, []);

  function toggleFavorite(id: number) {
    setFavorites((prev) => {
      const updated = prev.includes(id)
        ? prev.filter((f) => f !== id)
        : [...prev, id];

      localStorage.setItem("favorites", JSON.stringify(updated));
      return updated;
    });
  }

  const filtered = products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "all" ||
      (category === "favorites" && favorites.includes(p.id)) ||
      p.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <ProductContext.Provider
      value={{
        products,
        filtered,
        favorites,
        search,
        category,
        loading,
        error,
        page,
        setPage,
        setSearch,
        setCategory,
        toggleFavorite,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error("useProducts must be used inside ProductProvider");
  return ctx;
}
