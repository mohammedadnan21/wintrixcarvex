"use client";

import { useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Bangalore",
    rating: 5,
    text: "Ordered a memorial stone for my grandfather. The engraving quality is incredible — every letter is crisp and clear. Delivered in just 3 days. Highly recommended!",
    product: "Memorial Stone",
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    location: "Chennai",
    rating: 5,
    text: "Got a custom wedding anniversary stone for my parents' 25th anniversary. They were moved to tears. The attention to detail is amazing.",
    product: "Anniversary Stone",
  },
  {
    id: 3,
    name: "Aisha Fatima",
    location: "Hyderabad",
    rating: 5,
    text: "Beautiful pet memorial stone for my dog. The paw print design came out perfect. Thank you for handling this with such care during a difficult time.",
    product: "Pet Memorial",
  },
  {
    id: 4,
    name: "Vikram Patel",
    location: "Mumbai",
    rating: 5,
    text: "Ordered 50 corporate award stones for our company event. Bulk order was handled professionally. Great quality and on-time delivery.",
    product: "Corporate Awards",
  },
  {
    id: 5,
    name: "Sneha Reddy",
    location: "Bangalore",
    rating: 5,
    text: "The customization tool on the website let me see exactly how my quote would look before ordering. What I received was even better than the preview!",
    product: "Home Decor Stone",
  },
  {
    id: 6,
    name: "Mohammed Farhan",
    location: "Mysore",
    rating: 5,
    text: "Fantastic quality Islamic calligraphy engraving on marble. The depth and precision of the laser work is outstanding. Will order again.",
    product: "Religious Stone",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? "text-[#d4af37]" : "text-[#2a2a2a]"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const visibleCount = 3;
  const maxStart = testimonials.length - visibleCount;

  return (
    <section className="py-20 px-4 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-playfair)] mb-4">
            What Our Customers <span className="gold-text-gradient">Say</span>
          </h2>
          <p className="text-[#a0a0a0] max-w-xl mx-auto">
            Real reviews from real people who trusted us with their memories
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.slice(current, current + visibleCount).map((review) => (
            <div
              key={review.id}
              className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl"
            >
              <StarRating rating={review.rating} />
              <p className="text-[#d0d0d0] mt-4 text-sm leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#d4af37]/20 flex items-center justify-center">
                  <span className="text-[#d4af37] font-bold text-sm">
                    {review.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{review.name}</p>
                  <p className="text-xs text-[#a0a0a0]">
                    {review.location} &middot; {review.product}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {testimonials.length > visibleCount && (
          <div className="flex justify-center gap-2 mt-8">
            <button
              onClick={() => setCurrent(Math.max(0, current - 1))}
              disabled={current === 0}
              className="w-10 h-10 rounded-full border border-[#2a2a2a] flex items-center justify-center text-[#a0a0a0] hover:border-[#d4af37] hover:text-[#d4af37] disabled:opacity-30 disabled:hover:border-[#2a2a2a] disabled:hover:text-[#a0a0a0] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => setCurrent(Math.min(maxStart, current + 1))}
              disabled={current >= maxStart}
              className="w-10 h-10 rounded-full border border-[#2a2a2a] flex items-center justify-center text-[#a0a0a0] hover:border-[#d4af37] hover:text-[#d4af37] disabled:opacity-30 disabled:hover:border-[#2a2a2a] disabled:hover:text-[#a0a0a0] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
