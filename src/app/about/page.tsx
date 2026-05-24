import Link from "next/link";
import Logo from "@/components/Logo";

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-playfair)] mb-4">
            About <span className="gold-text-gradient">Wintrix CarveX</span>
          </h1>
          <p className="text-[#a0a0a0] max-w-xl mx-auto text-lg">
            Where technology meets timeless craftsmanship
          </p>
        </div>

        {/* Founder Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div className="flex justify-center">
            <div className="w-64 h-64 rounded-full bg-gradient-to-br from-[#d4af37]/20 to-[#1a1a1a] border-2 border-[#d4af37]/30 flex items-center justify-center">
              <Logo size={180} />
            </div>
          </div>
          <div>
            <p className="text-sm text-[#d4af37] tracking-widest uppercase mb-2">Founder</p>
            <h2 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-white mb-4">
              Mohammed Adnan
            </h2>
            <p className="text-[#a0a0a0] leading-relaxed mb-4">
              Passionate about combining cutting-edge laser technology with the timeless beauty
              of natural stone. Wintrix CarveX was born from the vision of creating permanent,
              meaningful art that people can hold, gift, and cherish forever.
            </p>
            <p className="text-[#a0a0a0] leading-relaxed">
              Based in Bangalore, we use state-of-the-art fiber laser technology to engrave
              intricate designs on premium quality stones — delivering precision that
              traditional methods simply cannot match.
            </p>
          </div>
        </div>

        {/* Why Us */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold font-[family-name:var(--font-playfair)] text-center mb-12">
            Why Choose <span className="gold-text-gradient">Us</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Precision Technology",
                desc: "We use advanced fiber laser machines with 0.01mm accuracy — every detail of your design is captured perfectly.",
                icon: "⚡",
              },
              {
                title: "Premium Materials",
                desc: "Only the finest natural stones — granite, marble, slate, basalt — sourced for quality and durability.",
                icon: "💎",
              },
              {
                title: "Forever Lasting",
                desc: "Laser engraving on stone is permanent. Rain, sun, or time — your engraving stays flawless for generations.",
                icon: "♾️",
              },
              {
                title: "100% Customizable",
                desc: "Any text, any image, any design. Send us your idea and we'll make it a reality in stone.",
                icon: "🎨",
              },
              {
                title: "Fast Delivery",
                desc: "Most orders completed within 3-5 days. Express options available for urgent requirements.",
                icon: "🚀",
              },
              {
                title: "All-India Shipping",
                desc: "Carefully packaged and shipped nationwide. Local pickup available in Bangalore.",
                icon: "📦",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl card-hover"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-[#a0a0a0]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center p-10 bg-[#1a1a1a] border border-[#2a2a2a] rounded-3xl">
          <h2 className="text-2xl font-bold text-white mb-4">
            Ready to create something special?
          </h2>
          <p className="text-[#a0a0a0] mb-6">
            Let&apos;s engrave your memories, milestones, and messages in stone.
          </p>
          <Link
            href="/custom-order"
            className="px-8 py-4 gold-gradient text-black font-bold rounded-full inline-block hover:scale-105 transition-transform"
          >
            Start Your Order
          </Link>
        </div>
      </div>
    </div>
  );
}
