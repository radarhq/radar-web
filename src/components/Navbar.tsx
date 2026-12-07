import Link from "next/link";

export function RadarLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.25" />
      <circle
        cx="12"
        cy="12"
        r="5.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      <line
        x1="12"
        y1="12"
        x2="19.5"
        y2="4.5"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <circle cx="16.5" cy="7.5" r="1.75" fill="#FF4500" />
    </svg>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#1E1E1E] bg-black/95 backdrop-blur-none">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-white focus:outline-none"
        >
          <RadarLogo className="h-5 w-5 text-white transition-transform duration-300 group-hover:rotate-45" />
          <span className="font-mono text-sm font-medium tracking-[0.22em] uppercase">
            Radar
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-6 sm:gap-9">
          <Link
            href="/#product"
            className="text-xs sm:text-sm text-[#888888] transition-colors hover:text-white"
          >
            Product
          </Link>
          <Link
            href="/docs"
            className="text-xs sm:text-sm text-[#888888] transition-colors hover:text-white"
          >
            Documentation
          </Link>
          <a
            href="https://github.com/radar-sh/radar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#888888] transition-colors hover:text-white"
          >
            <span>GitHub</span>
            <span className="font-mono text-[10px] text-[#555555]">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
