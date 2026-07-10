import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="Aegis Social — home"
    >
      <span className="relative flex h-9 w-9 items-center justify-center">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-9 w-9"
        >
          <defs>
            <linearGradient id="logoGrad" x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
              <stop stopColor="#22D3EE" />
              <stop offset="1" stopColor="#6C5CE7" />
            </linearGradient>
          </defs>
          <path
            d="M20 2.5L34.5 8V19.2C34.5 27.9 28.6 35.1 20 37.5C11.4 35.1 5.5 27.9 5.5 19.2V8L20 2.5Z"
            stroke="url(#logoGrad)"
            strokeWidth="2"
            fill="rgba(108,92,231,0.08)"
          />
          <path
            d="M13.5 20.2L18 24.6L27 14.8"
            stroke="url(#logoGrad)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="font-display text-[1.05rem] font-semibold tracking-tight text-mist-100">
        Aegis<span className="text-signal-cyan">Social</span>
      </span>
    </Link>
  );
}
