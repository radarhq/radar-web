import Link from "next/link";
import { PixelText } from "./PixelText";
import { RadarLogo } from "./Navbar";

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-[1320px] px-5 pt-24 pb-12 sm:px-8 sm:pt-32 lg:px-12 lg:pt-36">
        {/* Minimal technical telemetry line */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.2em] text-[#555555] uppercase">
          <span>06 PIPELINE STAGES</span>
          <span aria-hidden="true">·</span>
          <span>00 MANUAL HANDOFFS</span>
          <span aria-hidden="true">·</span>
          <span>INDEPENDENT VERIFICATION</span>
        </div>

        {/* Large pixelated typography statement */}
        <div className="mx-auto mt-10 max-w-5xl text-white sm:mt-14">
          <PixelText
            lines={["If it's autonomous,", "it's on Radar."]}
            className="h-auto w-full text-white"
            gap={1}
            lineGap={3}
          />
        </div>

        {/* Minimal centered call-to-action */}
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:mt-16">
          <Link
            href="#download"
            className="inline-flex h-12 items-center justify-center bg-white px-8 font-mono text-xs font-medium tracking-[0.16em] text-black uppercase transition-colors hover:bg-[#E0E0E0]"
          >
            Download
          </Link>
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#555555] uppercase">
            macOS · Linux · Windows
          </span>
        </div>

        {/* Minimal bottom technical bar */}
        <div className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-[#1A1A1A] pt-8 sm:flex-row">
          <div className="flex items-center gap-2.5 text-[#777777]">
            <RadarLogo className="h-4 w-4 text-white" />
            <span className="font-mono text-xs tracking-[0.18em] text-[#888888] uppercase">
              Radar
            </span>
          </div>

          <div className="flex items-center gap-7 font-mono text-xs text-[#666666]">
            <Link href="/#product" className="transition-colors hover:text-white">
              Product
            </Link>
            <Link href="/docs" className="transition-colors hover:text-white">
              Documentation
            </Link>
            <a
              href="https://github.com/radar-sh/radar"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              GitHub ↗
            </a>
          </div>

          <div className="font-mono text-[11px] text-[#555555]">
            © 2026 Radar
          </div>
        </div>
      </div>
    </footer>
  );
}
