"use client";
import { useProducts } from "@/context/ProductContext";

export default function CategoryFilter({ categories }: { categories: string[] }) {
  const { category, setCategory } = useProducts();

  return (
    <select
      value={category}
      onChange={e => setCategory(e.target.value)}
      className="border p-2 rounded"
    >
      <option value="all">All</option>
      {categories.map(c => (
        <option key={c} value={c}>{c}</option>
      ))}
    </select>
  );
}
