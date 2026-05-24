export default function Logo({ size = 60 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer ring */}
      <circle
        cx="100"
        cy="100"
        r="95"
        stroke="url(#goldGradient)"
        strokeWidth="3"
      />
      <circle
        cx="100"
        cy="100"
        r="85"
        stroke="url(#goldGradient)"
        strokeWidth="1.5"
        opacity="0.5"
      />

      {/* Inner dark background */}
      <circle cx="100" cy="100" r="82" fill="#0a0a0a" />

      {/* Diamond/gem shape behind W */}
      <path
        d="M100 30 L140 70 L100 170 L60 70 Z"
        fill="url(#darkGold)"
        opacity="0.15"
      />

      {/* W letter - stylized like a crown/carving tool */}
      <path
        d="M55 65 L72 135 L100 90 L128 135 L145 65"
        stroke="url(#goldGradient)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Small X mark (CarveX) */}
      <path
        d="M130 120 L145 135 M145 120 L130 135"
        stroke="url(#goldGradient)"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Stone/rock shape at bottom */}
      <path
        d="M70 155 Q80 148 90 152 Q100 145 110 152 Q120 148 130 155 Q120 162 110 158 Q100 165 90 158 Q80 162 70 155Z"
        fill="url(#goldGradient)"
        opacity="0.6"
      />

      {/* Laser beam lines */}
      <line
        x1="100"
        y1="45"
        x2="100"
        y2="55"
        stroke="#d4af37"
        strokeWidth="2"
        opacity="0.8"
      />
      <line
        x1="85"
        y1="50"
        x2="90"
        y2="58"
        stroke="#d4af37"
        strokeWidth="1.5"
        opacity="0.5"
      />
      <line
        x1="115"
        y1="50"
        x2="110"
        y2="58"
        stroke="#d4af37"
        strokeWidth="1.5"
        opacity="0.5"
      />

      {/* Gradients */}
      <defs>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d4af37" />
          <stop offset="50%" stopColor="#f0d060" />
          <stop offset="100%" stopColor="#d4af37" />
        </linearGradient>
        <linearGradient id="darkGold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#8a6f1a" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function LogoFull({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Logo size={50} />
      <div>
        <h1 className="text-xl font-bold font-[family-name:var(--font-playfair)] leading-tight">
          <span className="gold-text-gradient">WINTRIX</span>{" "}
          <span className="text-white">CARVE</span>
          <span className="gold-text-gradient">X</span>
        </h1>
        <p className="text-[9px] text-[#a0a0a0] tracking-[0.25em] uppercase">
          Built to Leave a Mark
        </p>
      </div>
    </div>
  );
}

export function LogoLarge() {
  return (
    <div className="flex flex-col items-center gap-4">
      <Logo size={150} />
      <div className="text-center">
        <h1 className="text-5xl md:text-7xl font-bold font-[family-name:var(--font-playfair)] leading-tight">
          <span className="gold-text-gradient">WINTRIX</span>{" "}
          <span className="text-white">CARVE</span>
          <span className="gold-text-gradient">X</span>
        </h1>
        <p className="text-sm md:text-base text-[#a0a0a0] tracking-[0.3em] uppercase mt-2">
          Built to Leave a Mark
        </p>
      </div>
    </div>
  );
}
