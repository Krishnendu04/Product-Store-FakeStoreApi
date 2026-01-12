"use client"
import { Product } from "@/types/product";
import ProductCard from "./ProductCard";
import { useProducts } from "@/context/ProductContext";

export default function ProductGrid({ products }: { products: Product[] }) {

  const { page, setPage } = useProducts();
  const itemsPerPage=8;
  const totalPages=Math.ceil(products.length/itemsPerPage);
  const startIndex=(page-1)*itemsPerPage;
  const endIndex=startIndex+itemsPerPage;
  const currentProducts=products.slice(startIndex,endIndex);
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {currentProducts.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <div className="flex justify-center items-center gap-4">
        <button
          onClick={() => setPage(p => Math.max(p - 1, 1))}
          disabled={page === 1}
          className="px-4 py-2 hover:scale-105 bg-slate-800 text-gray-200 rounded disabled:opacity-40"
        >
          Prev
        </button>

        <span className="text-sm">
          Page {page} of {totalPages}
        </span>

        <button
          onClick={() => setPage(p => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
          className="px-4 py-2 hover:scale-105 bg-slate-800 text-gray-200 rounded disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}
