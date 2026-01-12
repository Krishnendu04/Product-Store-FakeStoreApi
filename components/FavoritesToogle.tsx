"use client";
import { useProducts } from "@/context/ProductContext";

export default function FavoritesToggle({ id }: { id: number }) {
  const { favorites, toggleFavorite } = useProducts();
  const fav = favorites.includes(id);

  return (
    <button onClick={() => toggleFavorite(id)}>
      {fav ? "❤️" : "🤍"}
    </button>
  );
}
