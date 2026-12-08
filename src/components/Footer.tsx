import { PixelText } from "./PixelText";
import { SmartDownloadButton } from "./SmartDownloadButton";

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto flex max-w-[1320px] flex-col items-center px-5 pt-24 pb-4 sm:px-8 sm:pt-32 sm:pb-6 lg:px-12 lg:pt-36">
        {/* Minimal technical telemetry line */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.2em] text-[#555555] uppercase">
          <span>06 PIPELINE STAGES</span>
          <span aria-hidden="true">·</span>
          <span>00 MANUAL HANDOFFS</span>
          <span aria-hidden="true">·</span>
          <span>INDEPENDENT VERIFICATION</span>
        </div>

        {/* Centered OS-aware Download button above pixel headline */}
        <div className="mt-10 sm:mt-12">
          <SmartDownloadButton showSublinks={false} />
        </div>

        {/* Large solid bitmap typography, muted light grey, fully visible */}
        <div className="mt-16 w-full max-w-[1260px] text-[#9E9E9E] sm:mt-20">
          <PixelText
            lines={["If it's autonomous,", "it's on Radar."]}
            className="h-auto w-full text-[#9E9E9E]"
            gap={1}
            lineGap={3}
          />
        </div>
      </div>
    </footer>
  );
}
