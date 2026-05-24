import Link from "next/link";
import products from "@/data/products.json";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export const dynamicParams = true;

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="pt-24 pb-20 px-4 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <div className="text-6xl mb-6 opacity-30">🪨</div>
        <h1 className="text-2xl font-bold text-white mb-2">Product Not Found</h1>
        <p className="text-[#a0a0a0] mb-6">This product may have been removed or doesn&apos;t exist.</p>
        <Link
          href="/products"
          className="px-6 py-3 bg-[#d4af37] text-black font-semibold rounded-full hover:bg-[#f0d060] transition-colors"
        >
          Browse All Products
        </Link>
      </div>
    );
  }

  const whatsappMessage = encodeURIComponent(
    `Hi! I'm interested in "${product.name}" (₹${product.price}). Can you share more details?`
  );

  return (
    <div className="pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/products"
          className="text-[#a0a0a0] hover:text-[#d4af37] text-sm mb-8 inline-flex items-center gap-2 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Products
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-6">
          {/* Product Image */}
          <div className="aspect-square bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 shimmer" />
            <div className="text-8xl opacity-30">🪨</div>
            <div className="absolute bottom-4 left-4 px-4 py-2 bg-[#d4af37]/20 border border-[#d4af37]/40 rounded-full">
              <span className="text-sm text-[#d4af37] capitalize">
                {product.category.replace("_", " ")}
              </span>
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-center">
            <div className="px-3 py-1 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-full w-fit mb-4">
              <span className="text-xs text-[#d4af37] capitalize">
                {product.category.replace("_", " ")}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] text-white mb-4">
              {product.name}
            </h1>
            <p className="text-[#a0a0a0] text-lg leading-relaxed mb-6">
              {product.description}
            </p>
            <div className="text-4xl font-bold gold-text-gradient mb-8">
              ₹{product.price.toLocaleString()}
            </div>

            <div className="space-y-4">
              <Link
                href={`/custom-order?product=${product.id}`}
                className="block w-full px-8 py-4 gold-gradient text-black font-bold rounded-full text-center text-lg hover:scale-[1.02] transition-transform"
              >
                Order This Design
              </Link>
              <a
                href={`https://wa.me/919844942547?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full px-8 py-4 border border-green-500 text-green-400 font-bold rounded-full text-center hover:bg-green-500/10 transition-colors"
              >
                Enquire on WhatsApp
              </a>
            </div>

            <div className="mt-8 p-5 bg-[#141414] border border-[#2a2a2a] rounded-xl">
              <h3 className="font-semibold text-[#d4af37] mb-3">Includes:</h3>
              <ul className="space-y-2 text-sm text-[#a0a0a0]">
                <li className="flex items-center gap-2">
                  <span className="text-[#d4af37]">&#10003;</span> Premium quality natural stone
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#d4af37]">&#10003;</span> High-precision laser engraving
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#d4af37]">&#10003;</span> Custom text &amp; design
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#d4af37]">&#10003;</span> Protective packaging
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#d4af37]">&#10003;</span> All-India shipping available
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
