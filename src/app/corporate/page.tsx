"use client";

import { useState } from "react";

export default function CorporatePage() {
  const [formData, setFormData] = useState({
    company: "",
    name: "",
    phone: "",
    email: "",
    quantity: "",
    purpose: "",
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `🏢 *Bulk/Corporate Inquiry - Wintrix CarveX*\n\n*Company:* ${formData.company}\n*Contact Person:* ${formData.name}\n*Phone:* ${formData.phone}\n*Email:* ${formData.email}\n*Quantity:* ${formData.quantity}\n*Purpose:* ${formData.purpose}\n*Details:* ${formData.details}`
    );
    window.open(`https://wa.me/919844942547?text=${message}`, "_blank");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-24 pb-20 px-4 text-center">
        <div className="max-w-xl mx-auto">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
            <svg className="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">Inquiry Sent!</h1>
          <p className="text-[#a0a0a0] mb-8">
            Our team will prepare a custom quote for your bulk order and reach out within 24 hours.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-6 py-3 border border-[#d4af37] text-[#d4af37] rounded-full hover:bg-[#d4af37]/10"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-playfair)] mb-4">
            Corporate &amp; <span className="gold-text-gradient">Bulk Orders</span>
          </h1>
          <p className="text-[#a0a0a0] max-w-xl mx-auto">
            Premium engraved stones for corporate events, awards, and large orders with special pricing.
          </p>
        </div>

        {/* Pricing Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl text-center">
            <p className="text-3xl font-bold gold-text-gradient mb-2">10-25</p>
            <p className="text-sm text-[#a0a0a0] mb-4">pieces</p>
            <p className="text-2xl font-bold text-white mb-1">15% OFF</p>
            <p className="text-xs text-[#a0a0a0]">on total order value</p>
          </div>
          <div className="p-6 bg-[#1a1a1a] border border-[#d4af37]/50 rounded-2xl text-center relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#d4af37] text-black text-xs font-bold rounded-full">
              POPULAR
            </div>
            <p className="text-3xl font-bold gold-text-gradient mb-2">25-100</p>
            <p className="text-sm text-[#a0a0a0] mb-4">pieces</p>
            <p className="text-2xl font-bold text-white mb-1">25% OFF</p>
            <p className="text-xs text-[#a0a0a0]">on total order value</p>
          </div>
          <div className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl text-center">
            <p className="text-3xl font-bold gold-text-gradient mb-2">100+</p>
            <p className="text-sm text-[#a0a0a0] mb-4">pieces</p>
            <p className="text-2xl font-bold text-white mb-1">Custom Quote</p>
            <p className="text-xs text-[#a0a0a0]">best price guaranteed</p>
          </div>
        </div>

        {/* Use Cases */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { icon: "🏆", label: "Employee Awards" },
            { icon: "🎓", label: "Graduation Gifts" },
            { icon: "🏢", label: "Office Decor" },
            { icon: "🎁", label: "Client Gifts" },
            { icon: "🎉", label: "Event Souvenirs" },
            { icon: "🏅", label: "Achievement Plaques" },
            { icon: "💼", label: "Brand Merchandise" },
            { icon: "🙏", label: "Charity Events" },
          ].map((item) => (
            <div
              key={item.label}
              className="p-4 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl text-center"
            >
              <div className="text-2xl mb-2">{item.icon}</div>
              <p className="text-xs text-[#a0a0a0]">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Inquiry Form */}
        <div className="p-8 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Request a <span className="gold-text-gradient">Quote</span>
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">Company Name *</label>
                <input
                  type="text"
                  required
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-4 py-3 bg-[#141414] border border-[#2a2a2a] rounded-xl text-white placeholder-[#555] focus:border-[#d4af37] focus:outline-none"
                  placeholder="Your company"
                />
              </div>
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">Contact Person *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-[#141414] border border-[#2a2a2a] rounded-xl text-white placeholder-[#555] focus:border-[#d4af37] focus:outline-none"
                  placeholder="Your name"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">Phone *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-[#141414] border border-[#2a2a2a] rounded-xl text-white placeholder-[#555] focus:border-[#d4af37] focus:outline-none"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-[#141414] border border-[#2a2a2a] rounded-xl text-white placeholder-[#555] focus:border-[#d4af37] focus:outline-none"
                  placeholder="company@email.com"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">Quantity *</label>
                <select
                  required
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  className="w-full px-4 py-3 bg-[#141414] border border-[#2a2a2a] rounded-xl text-white focus:border-[#d4af37] focus:outline-none"
                >
                  <option value="">Select quantity</option>
                  <option value="10-25">10 - 25 pieces</option>
                  <option value="25-50">25 - 50 pieces</option>
                  <option value="50-100">50 - 100 pieces</option>
                  <option value="100-500">100 - 500 pieces</option>
                  <option value="500+">500+ pieces</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-[#a0a0a0] mb-2">Purpose</label>
                <select
                  value={formData.purpose}
                  onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                  className="w-full px-4 py-3 bg-[#141414] border border-[#2a2a2a] rounded-xl text-white focus:border-[#d4af37] focus:outline-none"
                >
                  <option value="">Select purpose</option>
                  <option value="awards">Employee Awards</option>
                  <option value="gifts">Corporate Gifts</option>
                  <option value="events">Event Souvenirs</option>
                  <option value="decor">Office Decor</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm text-[#a0a0a0] mb-2">Additional Details</label>
              <textarea
                rows={4}
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                className="w-full px-4 py-3 bg-[#141414] border border-[#2a2a2a] rounded-xl text-white placeholder-[#555] focus:border-[#d4af37] focus:outline-none resize-none"
                placeholder="Describe your requirements, timeline, or any specific designs..."
              />
            </div>
            <button
              type="submit"
              className="w-full px-8 py-4 gold-gradient text-black font-bold rounded-full text-lg hover:scale-[1.02] transition-transform"
            >
              Get Custom Quote via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
