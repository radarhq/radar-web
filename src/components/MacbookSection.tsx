"use client";

import { useEffect, useRef, useState } from "react";

export function MacbookSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openProgress, setOpenProgress] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateProgress = () => {
      if (mediaQuery.matches) {
        setOpenProgress(1);
        return;
      }
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.9;
      const end = vh * 0.42;
      const raw = (start - rect.top) / (start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      // Lock open: once lid opens, never animate closed again
      setOpenProgress((prev) => Math.max(prev, clamped));
    };

    const rafId = window.requestAnimationFrame(updateProgress);
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const lidAngle = -68 * (1 - openProgress);

  return (
    <section
      ref={sectionRef}
      id="product"
      className="border-b border-[#1E1E1E] bg-black"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl">
            Every agent, diff, and verification gate in one view.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#888888] sm:text-base">
            From planning and orchestration to execution, supervision,
            verification, and deployment—supervise autonomous engineering
            without losing control.
          </p>
        </div>

        {/* MacBook Pro matching reference silhouette, joined cleanly to base */}
        <div className="mx-auto mt-14 max-w-[920px] sm:mt-16">
          <div style={{ perspective: "2000px" }}>
            {/* Display Lid joined flush to base (no bottom gap) */}
            <div
              className="relative mx-auto w-[84%] rounded-t-[16px] border border-b-0 border-[#3A3A3E] bg-[#0B0B0C] p-[6px] pb-[4px] sm:rounded-t-[20px] sm:p-[9px] sm:pb-[6px]"
              style={{
                transformOrigin: "bottom center",
                transform: `rotateX(${lidAngle.toFixed(2)}deg)`,
                transition: "transform 60ms linear",
              }}
            >
              {/* Screen viewport seamlessly joined to top bezel and notch */}
              <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden rounded-[6px] bg-[#060608] sm:rounded-[8px]">
                {/* MacBook Pro Camera Notch — exact same color as lid body */}
                <div className="pointer-events-none absolute top-0 left-1/2 z-20 flex h-3.5 w-20 -translate-x-1/2 items-center justify-center rounded-b-[5px] bg-[#0B0B0C] sm:h-4 sm:w-28 sm:rounded-b-[6px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#191E28]" />
                </div>

                {/* Dashboard image placeholder */}
                <div className="flex flex-col items-center justify-center px-6 text-center">
                  <div className="rounded-lg border border-[#242428] bg-black px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-[#999999] uppercase">
                    Radar Dashboard
                  </div>
                  <p className="mt-3 font-mono text-[11px] text-[#555555]">
                    Place{" "}
                    <span className="text-[#999999]">public/dashboard.png</span>{" "}
                    inside this display frame
                  </p>
                </div>
              </div>
            </div>

            {/* Joined Unibody Base (flush directly under lid) */}
            <div className="relative mx-auto w-full overflow-hidden rounded-b-[10px] border border-t-[#3A3A3E] border-x-[#2A2A2E] border-b-[#1E1E22] bg-[#1F1F23] sm:rounded-b-[12px]">
              {/* Top lip highlight + centered thumb-scoop matching base color */}
              <div className="relative flex h-3.5 items-start justify-center bg-[#1F1F23] sm:h-4">
                <div className="h-1.5 w-24 rounded-b-[4px] bg-[#1A1A1E] ring-1 ring-inset ring-[#2E2E34] sm:h-2 sm:w-32" />
              </div>
              {/* Bottom chamfer */}
              <div className="h-1 w-full bg-[#131316]" />
            </div>

            {/* Low-profile rubber feet */}
            <div className="mx-auto flex w-[92%] justify-between px-3">
              <span className="h-1 w-9 rounded-b-full bg-[#1B1B1E]" />
              <span className="h-1 w-9 rounded-b-full bg-[#1B1B1E]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
