"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import products from "@/data/products.json";
import { categories } from "@/data/categories";

function ProductsContent() {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-playfair)] mb-4">
            Our <span className="gold-text-gradient">Collection</span>
          </h1>
          <p className="text-[#a0a0a0] max-w-xl mx-auto">
            Each piece is handpicked and laser-engraved with care
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <Link
            href="/products"
            className={`px-4 py-2 rounded-full text-sm transition-all ${
              activeCategory === "all"
                ? "bg-[#d4af37] text-black font-semibold"
                : "border border-[#2a2a2a] text-[#a0a0a0] hover:border-[#d4af37] hover:text-[#d4af37]"
            }`}
          >
            All
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.id}`}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                activeCategory === cat.id
                  ? "bg-[#d4af37] text-black font-semibold"
                  : "border border-[#2a2a2a] text-[#a0a0a0] hover:border-[#d4af37] hover:text-[#d4af37]"
              }`}
            >
              {cat.icon} {cat.name}
            </Link>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl overflow-hidden card-hover"
            >
              <div className="aspect-square bg-[#141414] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 shimmer" />
                <div className="text-6xl opacity-30">🪨</div>
                <div className="absolute bottom-3 left-3 px-3 py-1 bg-[#d4af37]/20 border border-[#d4af37]/40 rounded-full">
                  <span className="text-xs text-[#d4af37] capitalize">
                    {product.category.replace("_", " ")}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-white group-hover:text-[#d4af37] transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-[#a0a0a0] mt-1 line-clamp-2">
                  {product.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xl font-bold gold-text-gradient">
                    ₹{product.price.toLocaleString()}
                  </span>
                  <span className="text-xs text-[#a0a0a0] border border-[#2a2a2a] px-3 py-1 rounded-full group-hover:border-[#d4af37] transition-colors">
                    Order Now
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-[#a0a0a0] text-lg">
              No products in this category yet. Check back soon!
            </p>
            <Link
              href="/custom-order"
              className="mt-4 inline-block px-6 py-3 bg-[#d4af37] text-black font-semibold rounded-full"
            >
              Place Custom Order Instead
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-24 pb-20 px-4 text-center">
          <p className="text-[#a0a0a0]">Loading...</p>
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
