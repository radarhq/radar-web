import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#1E1E1E] bg-black/95">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="cursor-pointer font-sans text-2xl font-medium tracking-[-0.03em] lowercase text-white transition-opacity hover:opacity-80 focus:outline-none sm:text-[26px]"
        >
          radar
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-5 sm:gap-8">
          <Link
            href="/#download"
            className="cursor-pointer text-xs text-[#888888] transition-colors hover:text-white sm:text-sm"
          >
            Download
          </Link>
          <Link
            href="/docs"
            className="cursor-pointer text-xs text-[#888888] transition-colors hover:text-white sm:text-sm"
          >
            Documentation
          </Link>
          <a
            href="https://github.com/radarhq/radar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-full border border-[#2C2C2C] bg-[#0B0B0B] px-3.5 font-sans text-xs font-medium text-white transition-colors hover:border-white hover:bg-[#141414]"
          >
            <svg
              viewBox="0 0 16 16"
              fill="currentColor"
              className="h-3.5 w-3.5 text-[#CCCCCC]"
              aria-hidden="true"
            >
              <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
            </svg>
            <span>Star GitHub</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
