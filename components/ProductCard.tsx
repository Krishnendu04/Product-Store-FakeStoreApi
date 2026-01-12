import Link from "next/link";
import { Product } from "@/types/product";
import FavoritesToggle from "./FavoritesToogle";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="border border-gray-400 hover:scale-105 rounded-xl p-4 hover:shadow transition">
      <Link href={`/products/${product.id}`}>
        <img src={product.image} className="h-40 mx-auto object-contain" />
        <h3 className="mt-2 font-semibold line-clamp-1">{product.title}</h3>
        <p className="text-gray-500">${product.price}</p>
        <p className="text-xs">{product.category}</p>
      </Link>
      <FavoritesToggle id={product.id} />
    </div>
  );
}
