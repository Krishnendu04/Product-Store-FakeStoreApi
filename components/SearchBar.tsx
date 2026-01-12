"use client";
import { useProducts } from "@/context/ProductContext";

export default function SearchBar() {
  const { search, setSearch } = useProducts();

  return (
    <input
      value={search}
      onChange={e => setSearch(e.target.value)}
      className="border p-2 rounded w-full"
      placeholder="Search products..."
    />
  );
}
