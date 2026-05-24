"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#2a2a2a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3">
            <Logo size={45} />
            <div>
              <h1 className="text-lg font-bold font-[family-name:var(--font-playfair)] leading-tight">
                <span className="gold-text-gradient">WINTRIX</span>{" "}
                <span className="text-white text-sm">CARVE</span>
                <span className="gold-text-gradient text-sm">X</span>
              </h1>
              <p className="text-[9px] text-[#a0a0a0] tracking-[0.2em] uppercase">
                Built to Leave a Mark
              </p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm text-[#a0a0a0] hover:text-[#d4af37] transition-colors"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="text-sm text-[#a0a0a0] hover:text-[#d4af37] transition-colors"
            >
              Products
            </Link>
            <Link
              href="/gallery"
              className="text-sm text-[#a0a0a0] hover:text-[#d4af37] transition-colors"
            >
              Gallery
            </Link>
            <Link
              href="/customize"
              className="text-sm text-[#a0a0a0] hover:text-[#d4af37] transition-colors"
            >
              Customize
            </Link>
            <Link
              href="/custom-order"
              className="text-sm text-[#a0a0a0] hover:text-[#d4af37] transition-colors"
            >
              Order
            </Link>
            <Link
              href="/contact"
              className="text-sm text-[#a0a0a0] hover:text-[#d4af37] transition-colors"
            >
              Contact
            </Link>
            <Link
              href="/custom-order"
              className="px-5 py-2 bg-[#d4af37] text-black text-sm font-semibold rounded-full hover:bg-[#f0d060] transition-colors"
            >
              Order Now
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 border-t border-[#2a2a2a] pt-4">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                className="text-[#a0a0a0] hover:text-[#d4af37]"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/products"
                className="text-[#a0a0a0] hover:text-[#d4af37]"
                onClick={() => setIsOpen(false)}
              >
                Products
              </Link>
              <Link
                href="/gallery"
                className="text-[#a0a0a0] hover:text-[#d4af37]"
                onClick={() => setIsOpen(false)}
              >
                Gallery
              </Link>
              <Link
                href="/customize"
                className="text-[#a0a0a0] hover:text-[#d4af37]"
                onClick={() => setIsOpen(false)}
              >
                Customize
              </Link>
              <Link
                href="/custom-order"
                className="text-[#a0a0a0] hover:text-[#d4af37]"
                onClick={() => setIsOpen(false)}
              >
                Order
              </Link>
              <Link
                href="/contact"
                className="text-[#a0a0a0] hover:text-[#d4af37]"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
              <Link
                href="/custom-order"
                className="px-5 py-2 bg-[#d4af37] text-black text-sm font-semibold rounded-full text-center hover:bg-[#f0d060]"
                onClick={() => setIsOpen(false)}
              >
                Order Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
