"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { categories } from "@/data/categories";
import products from "@/data/products.json";

function CustomOrderContent() {
  const searchParams = useSearchParams();
  const productId = searchParams.get("product");
  const selectedProduct = productId
    ? products.find((p) => p.id === productId)
    : null;

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    category: "",
    description: "",
    stoneType: "granite",
    size: "medium",
    quantity: "1",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedProduct) {
      setFormData((prev) => ({
        ...prev,
        category: categories.find((c) => c.id === selectedProduct.category)?.name || "",
        description: `I'd like to order: ${selectedProduct.name}`,
      }));
    }
  }, [selectedProduct]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "🪨 *New Custom Order - Wintrix CarveX*",
      "",
      `*Name:* ${formData.name}`,
      `*Phone:* ${formData.phone}`,
      `*Email:* ${formData.email || "Not provided"}`,
      `*Category:* ${formData.category}`,
      `*Stone Type:* ${formData.stoneType}`,
      `*Size:* ${formData.size}`,
      `*Quantity:* ${formData.quantity}`,
      `*Design Details:* ${formData.description}`,
    ];
    if (selectedProduct) {
      lines.push("", `*Selected Product:* ${selectedProduct.name} (₹${selectedProduct.price})`);
    }
    const message = encodeURIComponent(lines.join("\n"));
    window.open(`https://wa.me/919844942547?text=${message}`, "_blank");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-24 pb-20 px-4">
        <div className="max-w-xl mx-auto text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
            <svg className="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">Order Sent!</h1>
          <p className="text-[#a0a0a0] mb-8">
            Your order details have been sent via WhatsApp. We&apos;ll get back to you within 2 hours with a quote and design preview.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-6 py-3 border border-[#d4af37] text-[#d4af37] rounded-full hover:bg-[#d4af37]/10 transition-colors"
          >
            Place Another Order
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-playfair)] mb-4">
            Custom <span className="gold-text-gradient">Order</span>
          </h1>
          <p className="text-[#a0a0a0] max-w-xl mx-auto">
            Tell us what you want and we&apos;ll bring your vision to life in stone
          </p>
        </div>

        {selectedProduct && (
          <div className="mb-8 p-4 bg-[#1a1a1a] border border-[#d4af37]/30 rounded-xl flex items-center gap-4">
            <div className="w-16 h-16 bg-[#141414] rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">🪨</span>
            </div>
            <div>
              <p className="text-sm text-[#d4af37]">Ordering:</p>
              <p className="text-white font-semibold">{selectedProduct.name}</p>
              <p className="text-[#a0a0a0] text-sm">₹{selectedProduct.price.toLocaleString()}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-2">Your Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#555] focus:border-[#d4af37] focus:outline-none transition-colors"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-2">Phone Number *</label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#555] focus:border-[#d4af37] focus:outline-none transition-colors"
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-[#a0a0a0] mb-2">Email (optional)</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#555] focus:border-[#d4af37] focus:outline-none transition-colors"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-sm text-[#a0a0a0] mb-2">Category *</label>
            <select
              required
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:border-[#d4af37] focus:outline-none transition-colors"
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.icon} {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-2">Stone Type</label>
              <select
                value={formData.stoneType}
                onChange={(e) => setFormData({ ...formData, stoneType: e.target.value })}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:border-[#d4af37] focus:outline-none transition-colors"
              >
                <option value="granite">Granite</option>
                <option value="marble">Marble</option>
                <option value="slate">Slate</option>
                <option value="basalt">Basalt</option>
                <option value="river_rock">River Rock</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-2">Size</label>
              <select
                value={formData.size}
                onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:border-[#d4af37] focus:outline-none transition-colors"
              >
                <option value="small">Small (4x4 inch)</option>
                <option value="medium">Medium (6x6 inch)</option>
                <option value="large">Large (8x8 inch)</option>
                <option value="xlarge">X-Large (12x12 inch)</option>
                <option value="custom">Custom Size</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-2">Quantity</label>
              <input
                type="number"
                min="1"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white focus:border-[#d4af37] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-[#a0a0a0] mb-2">
              Design Details * (describe what you want engraved)
            </label>
            <textarea
              required
              rows={5}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-white placeholder-[#555] focus:border-[#d4af37] focus:outline-none transition-colors resize-none"
              placeholder="Describe what you want engraved — text, design ideas, or reference. You can share images on WhatsApp after submitting."
            />
          </div>

          <button
            type="submit"
            className="w-full px-8 py-4 gold-gradient text-black font-bold rounded-full text-lg hover:scale-[1.02] transition-transform shadow-lg shadow-[#d4af37]/30"
          >
            Send Order via WhatsApp
          </button>

          <p className="text-center text-xs text-[#a0a0a0]">
            Your order details will be sent to our WhatsApp. We&apos;ll reply with a quote within 2 hours.
          </p>
        </form>

        {/* Payment Info */}
        <div className="mt-16 p-8 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl">
          <h3 className="text-xl font-bold text-white mb-6 text-center">
            Payment <span className="gold-text-gradient">Options</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-[#141414] border border-[#2a2a2a] rounded-xl">
              <p className="text-sm text-[#d4af37] font-semibold mb-2">UPI Payment</p>
              <p className="text-white font-mono">adnanrockstar@ybl</p>
            </div>
            <div className="p-4 bg-[#141414] border border-[#2a2a2a] rounded-xl">
              <p className="text-sm text-[#d4af37] font-semibold mb-2">PhonePe / Google Pay</p>
              <p className="text-white font-mono">9844942547</p>
            </div>
          </div>
          <p className="text-xs text-[#a0a0a0] text-center mt-4">
            50% advance payment required to start production. Balance on delivery.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function CustomOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-24 pb-20 px-4 text-center">
          <div className="animate-pulse">
            <div className="h-10 bg-[#1a1a1a] rounded w-64 mx-auto mb-4" />
            <div className="h-4 bg-[#1a1a1a] rounded w-48 mx-auto" />
          </div>
        </div>
      }
    >
      <CustomOrderContent />
    </Suspense>
  );
}
