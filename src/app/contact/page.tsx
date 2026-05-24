export default function ContactPage() {
  return (
    <div className="pt-24 pb-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-playfair)] mb-4">
            Get In <span className="gold-text-gradient">Touch</span>
          </h1>
          <p className="text-[#a0a0a0] max-w-xl mx-auto">
            Have questions or ready to order? We&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl">
              <h3 className="text-lg font-semibold text-[#d4af37] mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#d4af37]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-[#a0a0a0]">Phone / WhatsApp</p>
                    <a href="tel:+919844942547" className="text-white font-semibold hover:text-[#d4af37]">
                      +91 98449 42547
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#d4af37]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-[#a0a0a0]">Email</p>
                    <a href="mailto:muhammedadnan50007@gmail.com" className="text-white font-semibold hover:text-[#d4af37] break-all">
                      muhammedadnan50007@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#d4af37]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-[#a0a0a0]">Location</p>
                    <p className="text-white font-semibold">Bangalore, Karnataka, India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Info */}
            <div className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl">
              <h3 className="text-lg font-semibold text-[#d4af37] mb-4">Payment Details</h3>
              <div className="space-y-3">
                <div className="p-3 bg-[#141414] rounded-lg">
                  <p className="text-xs text-[#a0a0a0]">UPI ID</p>
                  <p className="text-white font-mono font-semibold">adnanrockstar@ybl</p>
                </div>
                <div className="p-3 bg-[#141414] rounded-lg">
                  <p className="text-xs text-[#a0a0a0]">PhonePe / Google Pay</p>
                  <p className="text-white font-mono font-semibold">9844942547</p>
                </div>
              </div>
            </div>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/919844942547?text=Hi!%20I'm%20interested%20in%20your%20rock%20engraving%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full px-6 py-4 bg-green-600 text-white font-bold rounded-2xl text-center hover:bg-green-500 transition-colors"
            >
              <div className="flex items-center justify-center gap-3">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat on WhatsApp
              </div>
            </a>
          </div>

          {/* Business Hours & FAQ */}
          <div className="space-y-6">
            <div className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl">
              <h3 className="text-lg font-semibold text-[#d4af37] mb-4">Business Hours</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-[#a0a0a0]">Monday - Saturday</span>
                  <span className="text-white">9:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#a0a0a0]">Sunday</span>
                  <span className="text-white">10:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#a0a0a0]">WhatsApp</span>
                  <span className="text-green-400">24/7</span>
                </div>
              </div>
            </div>

            <div className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl">
              <h3 className="text-lg font-semibold text-[#d4af37] mb-4">FAQ</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-white font-medium text-sm">How long does an order take?</p>
                  <p className="text-[#a0a0a0] text-sm mt-1">Most orders are completed within 3-5 business days.</p>
                </div>
                <div>
                  <p className="text-white font-medium text-sm">Do you ship all over India?</p>
                  <p className="text-[#a0a0a0] text-sm mt-1">Yes! We ship nationwide. Local pickup is also available in Bangalore.</p>
                </div>
                <div>
                  <p className="text-white font-medium text-sm">Can I send my own design?</p>
                  <p className="text-[#a0a0a0] text-sm mt-1">Absolutely! Send any image, text, or design via WhatsApp and we&apos;ll engrave it.</p>
                </div>
                <div>
                  <p className="text-white font-medium text-sm">What&apos;s the minimum order?</p>
                  <p className="text-[#a0a0a0] text-sm mt-1">No minimum! We happily accept single piece orders.</p>
                </div>
                <div>
                  <p className="text-white font-medium text-sm">How do I pay?</p>
                  <p className="text-[#a0a0a0] text-sm mt-1">UPI, PhonePe, Google Pay, or bank transfer. 50% advance, balance on delivery.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
