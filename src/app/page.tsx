import Link from "next/link";
import { categories } from "@/data/categories";
import products from "@/data/products.json";
import Logo from "@/components/Logo";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  const featuredProducts = products.filter((p) => p.featured);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/90 to-[#0a0a0a]" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-[100px]" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto animate-fade-in">
          <div className="mb-8 flex justify-center">
            <Logo size={160} />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold font-[family-name:var(--font-playfair)] mb-4">
            <span className="gold-text-gradient">WINTRIX</span>{" "}
            <span className="text-white">CARVE</span>
            <span className="gold-text-gradient">X</span>
          </h1>
          <p className="text-lg md:text-xl text-[#a0a0a0] tracking-[0.3em] uppercase mb-8">
            Built to Leave a Mark
          </p>
          <p className="text-lg md:text-2xl text-[#d0d0d0] max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-delay">
            Premium laser-engraved stones crafted with precision.
            Transform moments into timeless masterpieces carved in stone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-2">
            <Link
              href="/products"
              className="px-8 py-4 gold-gradient text-black font-bold rounded-full text-lg hover:scale-105 transition-transform shadow-lg shadow-[#d4af37]/30"
            >
              Explore Collection
            </Link>
            <Link
              href="/custom-order"
              className="px-8 py-4 border-2 border-[#d4af37] text-[#d4af37] font-bold rounded-full text-lg hover:bg-[#d4af37]/10 transition-colors"
            >
              Custom Order
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-[#2a2a2a]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-3xl md:text-4xl font-bold gold-text-gradient">500+</p>
            <p className="text-sm text-[#a0a0a0] mt-1">Happy Customers</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold gold-text-gradient">50+</p>
            <p className="text-sm text-[#a0a0a0] mt-1">Stone Varieties</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold gold-text-gradient">100%</p>
            <p className="text-sm text-[#a0a0a0] mt-1">Customizable</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-bold gold-text-gradient">All India</p>
            <p className="text-sm text-[#a0a0a0] mt-1">Shipping Available</p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] mb-4">
              Our <span className="gold-text-gradient">Categories</span>
            </h2>
            <p className="text-[#a0a0a0] max-w-xl mx-auto">
              From memorial tributes to corporate awards, we engrave your stories in stone
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/products?category=${category.id}`}
                className="group p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl card-hover text-center"
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="font-semibold text-white group-hover:text-[#d4af37] transition-colors text-sm md:text-base">
                  {category.name}
                </h3>
                <p className="text-xs text-[#a0a0a0] mt-1 hidden md:block">
                  {category.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-4 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] mb-4">
              Featured <span className="gold-text-gradient">Creations</span>
            </h2>
            <p className="text-[#a0a0a0] max-w-xl mx-auto">
              Each piece is uniquely crafted with precision laser technology
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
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
                      View Details
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/products"
              className="px-8 py-3 border border-[#d4af37] text-[#d4af37] rounded-full hover:bg-[#d4af37]/10 transition-colors inline-block"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] mb-4">
              How It <span className="gold-text-gradient">Works</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Choose", desc: "Select a product or send us your custom design" },
              { step: "02", title: "Customize", desc: "Tell us your text, image, or design preferences" },
              { step: "03", title: "Engrave", desc: "We precision-laser engrave your design on premium stone" },
              { step: "04", title: "Deliver", desc: "Carefully packaged and shipped to your doorstep" },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-[#d4af37] flex items-center justify-center">
                  <span className="text-lg font-bold gold-text-gradient">{item.step}</span>
                </div>
                <h3 className="font-semibold text-white text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-[#a0a0a0]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-[#1a1a1a] to-[#141414] border border-[#2a2a2a] rounded-3xl p-10 md:p-16">
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] mb-4">
            Ready to <span className="gold-text-gradient">Leave Your Mark?</span>
          </h2>
          <p className="text-[#a0a0a0] mb-8 max-w-lg mx-auto">
            Whether it&apos;s a memorial tribute, a wedding gift, or a custom piece of art — 
            let us engrave your story in stone forever.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/custom-order"
              className="px-8 py-4 gold-gradient text-black font-bold rounded-full hover:scale-105 transition-transform"
            >
              Place Custom Order
            </Link>
            <a
              href="https://wa.me/919844942547?text=Hi!%20I'm%20interested%20in%20your%20rock%20engraving%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-green-500 text-green-400 font-bold rounded-full hover:bg-green-500/10 transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
