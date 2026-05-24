"use client";

import { useState } from "react";
import Image from "next/image";
import { categories } from "@/data/categories";

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

const galleryItems: GalleryItem[] = [
  { id: "1", title: "Memorial Stone - In Loving Memory", category: "memorial", image: "", description: "Custom memorial with dates and heartfelt message on black granite" },
  { id: "2", title: "Wedding Date Stone", category: "wedding", image: "", description: "Couple's names and wedding date engraved on white marble" },
  { id: "3", title: "Pet Paw Print Memorial", category: "pet", image: "", description: "Pet name with paw print design on river rock" },
  { id: "4", title: "Motivational Quote Stone", category: "home_decor", image: "", description: "\"Be the change\" quote engraved on polished slate" },
  { id: "5", title: "Om Symbol Prayer Stone", category: "religious", image: "", description: "Sacred Om symbol deep-engraved on basalt stone" },
  { id: "6", title: "Employee of the Year Award", category: "corporate", image: "", description: "Corporate recognition plaque on premium black granite" },
  { id: "7", title: "Garden Welcome Stone", category: "home_decor", image: "", description: "\"Welcome\" with floral design on natural garden stone" },
  { id: "8", title: "Anniversary Milestone", category: "wedding", image: "", description: "25th anniversary celebration engraved on golden marble" },
  { id: "9", title: "Custom Family Name", category: "home_decor", image: "", description: "Family surname with established year on slate" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div className="pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-playfair)] mb-4">
            Our <span className="gold-text-gradient">Gallery</span>
          </h1>
          <p className="text-[#a0a0a0] max-w-xl mx-auto">
            Browse our portfolio of precision laser-engraved stones. Each piece is unique and crafted with care.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-full text-sm transition-all ${
              activeCategory === "all"
                ? "bg-[#d4af37] text-black font-semibold"
                : "border border-[#2a2a2a] text-[#a0a0a0] hover:border-[#d4af37] hover:text-[#d4af37]"
            }`}
          >
            All Work
          </button>
          {categories.filter(c => c.id !== "custom").map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                activeCategory === cat.id
                  ? "bg-[#d4af37] text-black font-semibold"
                  : "border border-[#2a2a2a] text-[#a0a0a0] hover:border-[#d4af37] hover:text-[#d4af37]"
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group relative aspect-square bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl overflow-hidden card-hover text-left"
            >
              {item.image ? (
                <Image src={item.image} alt={item.title} fill className="object-cover" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="shimmer absolute inset-0" />
                  <div className="text-6xl opacity-20">🪨</div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all">
                <div className="px-2 py-1 bg-[#d4af37]/20 border border-[#d4af37]/40 rounded-full w-fit mb-2">
                  <span className="text-xs text-[#d4af37] capitalize">
                    {item.category.replace("_", " ")}
                  </span>
                </div>
                <h3 className="text-white font-semibold">{item.title}</h3>
                <p className="text-sm text-[#a0a0a0] mt-1">{item.description}</p>
              </div>
            </button>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <p className="text-[#a0a0a0]">No items in this category yet.</p>
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 text-center p-10 bg-[#1a1a1a] border border-[#2a2a2a] rounded-3xl">
          <h2 className="text-2xl font-bold text-white mb-3">
            Want something like this?
          </h2>
          <p className="text-[#a0a0a0] mb-6">
            Every piece in our gallery started as an idea. Share yours and we&apos;ll bring it to life.
          </p>
          <a
            href="/custom-order"
            className="px-8 py-4 gold-gradient text-black font-bold rounded-full inline-block hover:scale-105 transition-transform"
          >
            Place Your Custom Order
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl max-w-lg w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-square bg-[#141414] flex items-center justify-center relative">
              {selectedItem.image ? (
                <Image src={selectedItem.image} alt={selectedItem.title} fill className="object-cover" />
              ) : (
                <div className="text-8xl opacity-20">🪨</div>
              )}
            </div>
            <div className="p-6">
              <div className="px-3 py-1 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-full w-fit mb-3">
                <span className="text-xs text-[#d4af37] capitalize">
                  {selectedItem.category.replace("_", " ")}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{selectedItem.title}</h3>
              <p className="text-[#a0a0a0]">{selectedItem.description}</p>
              <div className="mt-4 flex gap-3">
                <a
                  href={`/custom-order`}
                  className="flex-1 px-4 py-3 gold-gradient text-black font-bold rounded-full text-center text-sm"
                >
                  Order Similar
                </a>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="px-4 py-3 border border-[#2a2a2a] text-[#a0a0a0] rounded-full text-sm hover:border-[#d4af37]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
