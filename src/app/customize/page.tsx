"use client";

import { useState } from "react";
import Link from "next/link";

const fonts = [
  { id: "serif", name: "Classic Serif", style: "font-serif" },
  { id: "sans", name: "Modern Sans", style: "font-sans" },
  { id: "playfair", name: "Elegant", style: "font-[family-name:var(--font-playfair)]" },
  { id: "mono", name: "Monospace", style: "font-mono" },
];

const stoneColors = [
  { id: "black", name: "Black Granite", bg: "bg-[#1a1a1a]", text: "text-[#d4af37]" },
  { id: "dark_grey", name: "Dark Slate", bg: "bg-[#2d2d2d]", text: "text-white" },
  { id: "marble", name: "White Marble", bg: "bg-[#e8e4de]", text: "text-[#2a2a2a]" },
  { id: "blue_grey", name: "Blue Stone", bg: "bg-[#3a4a5a]", text: "text-[#e0e0e0]" },
];

export default function CustomizePage() {
  const [text, setText] = useState("In Loving Memory\nof\nJohn Doe\n1950 - 2024");
  const [selectedFont, setSelectedFont] = useState(fonts[0]);
  const [selectedStone, setSelectedStone] = useState(stoneColors[0]);
  const [fontSize, setFontSize] = useState(18);
  const [textAlign, setTextAlign] = useState<"text-left" | "text-center" | "text-right">("text-center");

  const handleOrder = () => {
    const message = encodeURIComponent(
      `Hi! I designed a custom stone on your website:\n\nText: ${text}\nFont: ${selectedFont.name}\nStone: ${selectedStone.name}\nSize: ${fontSize}px\nAlignment: ${textAlign.replace("text-", "")}\n\nPlease send me a quote!`
    );
    window.open(`https://wa.me/919844942547?text=${message}`, "_blank");
  };

  return (
    <div className="pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-playfair)] mb-4">
            Design Your <span className="gold-text-gradient">Stone</span>
          </h1>
          <p className="text-[#a0a0a0] max-w-xl mx-auto">
            Preview how your engraving will look. Customize text, font, stone type, and more.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Preview */}
          <div className="order-1 lg:order-2">
            <div className="sticky top-24">
              <p className="text-sm text-[#a0a0a0] mb-3 text-center">Live Preview</p>
              <div
                className={`aspect-square ${selectedStone.bg} rounded-3xl border-2 border-[#3a3a3a] flex items-center justify-center p-10 relative overflow-hidden shadow-2xl`}
              >
                {/* Stone texture overlay */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_40%,rgba(255,255,255,0.1),transparent_50%)]" />
                <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIj48ZmlsdGVyIGlkPSJuIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMC44IiBudW1PY3RhdmVzPSI0Ii8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbHRlcj0idXJsKCNuKSIgb3BhY2l0eT0iMC41Ii8+PC9zdmc+')]" />

                <div
                  className={`relative z-10 w-full ${selectedStone.text} ${selectedFont.style} ${textAlign} whitespace-pre-line break-words leading-relaxed`}
                  style={{ fontSize: `${fontSize}px` }}
                >
                  {text || "Your text here..."}
                </div>
              </div>
              <div className="mt-4 flex gap-3">
                <button
                  onClick={handleOrder}
                  className="flex-1 px-6 py-3 gold-gradient text-black font-bold rounded-full hover:scale-[1.02] transition-transform"
                >
                  Order This Design
                </button>
                <Link
                  href="/custom-order"
                  className="px-6 py-3 border border-[#2a2a2a] text-[#a0a0a0] rounded-full hover:border-[#d4af37] hover:text-[#d4af37] transition-colors"
                >
                  Full Form
                </Link>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="order-2 lg:order-1 space-y-6">
            {/* Text Input */}
            <div className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl">
              <label className="block text-sm text-[#d4af37] font-semibold mb-3">
                Engraving Text
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={5}
                className="w-full px-4 py-3 bg-[#141414] border border-[#2a2a2a] rounded-xl text-white placeholder-[#555] focus:border-[#d4af37] focus:outline-none resize-none"
                placeholder="Type what you want engraved..."
              />
            </div>

            {/* Font Selection */}
            <div className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl">
              <label className="block text-sm text-[#d4af37] font-semibold mb-3">
                Font Style
              </label>
              <div className="grid grid-cols-2 gap-3">
                {fonts.map((font) => (
                  <button
                    key={font.id}
                    onClick={() => setSelectedFont(font)}
                    className={`p-3 rounded-xl border text-sm transition-all ${
                      selectedFont.id === font.id
                        ? "border-[#d4af37] bg-[#d4af37]/10 text-[#d4af37]"
                        : "border-[#2a2a2a] text-[#a0a0a0] hover:border-[#555]"
                    }`}
                  >
                    <span className={font.style}>{font.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Stone Type */}
            <div className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl">
              <label className="block text-sm text-[#d4af37] font-semibold mb-3">
                Stone Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                {stoneColors.map((stone) => (
                  <button
                    key={stone.id}
                    onClick={() => setSelectedStone(stone)}
                    className={`p-3 rounded-xl border flex items-center gap-3 transition-all ${
                      selectedStone.id === stone.id
                        ? "border-[#d4af37] bg-[#d4af37]/10"
                        : "border-[#2a2a2a] hover:border-[#555]"
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full ${stone.bg} border border-[#3a3a3a]`} />
                    <span className="text-sm text-[#a0a0a0]">{stone.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Font Size */}
            <div className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl">
              <label className="block text-sm text-[#d4af37] font-semibold mb-3">
                Font Size: {fontSize}px
              </label>
              <input
                type="range"
                min="12"
                max="36"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full accent-[#d4af37]"
              />
              <div className="flex justify-between text-xs text-[#555] mt-1">
                <span>Small</span>
                <span>Large</span>
              </div>
            </div>

            {/* Text Alignment */}
            <div className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl">
              <label className="block text-sm text-[#d4af37] font-semibold mb-3">
                Text Alignment
              </label>
              <div className="grid grid-cols-3 gap-3">
                {([["text-left", "Left"], ["text-center", "Center"], ["text-right", "Right"]] as const).map(([align, label]) => (
                  <button
                    key={align}
                    onClick={() => setTextAlign(align)}
                    className={`p-3 rounded-xl border text-sm transition-all ${
                      textAlign === align
                        ? "border-[#d4af37] bg-[#d4af37]/10 text-[#d4af37]"
                        : "border-[#2a2a2a] text-[#a0a0a0] hover:border-[#555]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
