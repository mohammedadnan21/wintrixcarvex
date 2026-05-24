import Link from "next/link";
import Logo from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="pt-24 pb-20 px-4 min-h-[80vh] flex flex-col items-center justify-center text-center">
      <Logo size={80} />
      <h1 className="text-6xl font-bold gold-text-gradient mt-8 mb-4">404</h1>
      <h2 className="text-2xl font-bold text-white mb-2">Page Not Found</h2>
      <p className="text-[#a0a0a0] mb-8 max-w-md">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/"
          className="px-6 py-3 gold-gradient text-black font-semibold rounded-full hover:scale-105 transition-transform"
        >
          Go Home
        </Link>
        <Link
          href="/products"
          className="px-6 py-3 border border-[#d4af37] text-[#d4af37] rounded-full hover:bg-[#d4af37]/10 transition-colors"
        >
          Browse Products
        </Link>
      </div>
    </div>
  );
}
