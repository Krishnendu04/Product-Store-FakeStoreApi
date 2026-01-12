"use client";

import Link from "next/link";
import { useProducts } from "@/context/ProductContext";

export default function Navbar() {
  const { favorites, setCategory, setSearch, setPage } = useProducts();

  function showAll() {
    setSearch("");
    setCategory("all");
    setPage(1);
  }

  function showFavorites() {
    setSearch("");
    setCategory("favorites");
    setPage(1);
  }
  return (
    <nav className="flex items-center justify-between px-6 py-4 shadow bg-white sticky top-0 z-50">
      <Link href="/" className="text-xl font-bold">
        🛒 ProductStore
      </Link>

      <div className="flex gap-4">
        <button onClick={showAll} className="hover:scale-105">All Products</button>

        <button onClick={showFavorites} className="flex gap-1 hover:scale-105">
          ❤️ Favorites
          <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs">
            {favorites.length}
          </span>
        </button>
      </div>
    </nav>
  );
}
