import { DottedRadar } from "./DottedRadar";
import { SmartDownloadButton } from "./SmartDownloadButton";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#1E1E1E] bg-black">
      {/* Centered editorial content */}
      <div className="mx-auto flex max-w-[1320px] flex-col items-center px-5 pt-20 text-center sm:px-8 sm:pt-28 lg:px-12 lg:pt-32">
        <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] text-[#777777] uppercase">
          <span className="inline-block h-1.5 w-1.5 bg-[#FF4500]" />
          <span>Autonomous Software Engineering Platform</span>
        </div>

        <h1 className="mt-7 max-w-4xl text-4xl font-medium tracking-[-0.04em] text-white sm:text-6xl lg:text-[76px] lg:leading-[0.98]">
          From idea to production.
          <span className="mt-2 block text-[#777777]">Fully autonomous.</span>
        </h1>

        <p className="mt-7 max-w-xl text-base leading-relaxed text-[#999999] sm:text-lg">
          Radar turns product ideas into structured requirements, coordinates
          parallel AI coding agents, supervises execution in real time, and
          independently verifies every change before shipping.
        </p>

        <div className="mt-10">
          <SmartDownloadButton showSublinks showSecondaryGithub />
        </div>

        {/* Big white-dot semicircular radar attached to the bottom with slow stepped animation and bottom fade */}
        <div className="mt-16 w-full max-w-[980px] sm:mt-20">
          <DottedRadar
            animated
            speed="slow"
            fadeBottom
            className="h-auto w-full"
            label="Radar semicircular dot-matrix mark"
          />
        </div>
      </div>
    </section>
  );
}
