import Link from "next/link";

const HERO_SPECS = [
  { label: "INPUT", value: "Product intent & repository context" },
  { label: "EXECUTION", value: "Coordinated multi-agent worktrees" },
  { label: "VERIFICATION", value: "Independent test & static checks" },
  { label: "DELIVERY", value: "Supervised production deployment" },
];

export function Hero() {
  return (
    <section className="relative border-b border-[#1E1E1E] bg-black">
      {/* Top technical metadata strip */}
      <div className="border-b border-[#1E1E1E]">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-2 px-5 py-3 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.16em] text-[#666666] uppercase">
            <span className="inline-block h-1.5 w-1.5 bg-[#FF4500]" />
            <span>Autonomous Software Engineering Platform</span>
          </div>
          <div className="font-mono text-[11px] tracking-[0.16em] text-[#555555] uppercase">
            SPEC → AGENTS → VERIFY → PROD
          </div>
        </div>
      </div>

      {/* Main editorial hero grid */}
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left editorial column */}
          <div className="py-16 sm:py-24 lg:col-span-8 lg:border-r lg:border-[#1E1E1E] lg:py-28 lg:pr-12">
            <h1 className="max-w-3xl text-4xl font-medium tracking-[-0.04em] text-white sm:text-6xl lg:text-[72px] lg:leading-[0.98]">
              From idea to production.
              <span className="mt-2 block text-[#777777]">
                Fully autonomous.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-[#999999] sm:text-lg">
              Radar turns product ideas into structured requirements, coordinates
              parallel AI coding agents, supervises execution in real time, and
              independently verifies every change before shipping.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="#download"
                className="inline-flex h-11 items-center justify-center bg-white px-6 font-mono text-xs font-medium tracking-[0.12em] text-black uppercase transition-colors hover:bg-[#E0E0E0]"
              >
                Download
              </Link>
              <a
                href="https://github.com/radar-sh/radar"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center border border-[#333333] bg-black px-6 font-mono text-xs tracking-[0.12em] text-white uppercase transition-colors hover:border-white"
              >
                Explore GitHub
                <span className="ml-2 text-[#666666]">↗</span>
              </a>
            </div>
          </div>

          {/* Right schematic column */}
          <div className="flex flex-col justify-between border-t border-[#1E1E1E] py-12 lg:col-span-4 lg:border-t-0 lg:py-16 lg:pl-10">
            <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-[#555555] uppercase">
              <span>SYSTEM TOPOLOGY</span>
              <span>6 STAGES</span>
            </div>

            <div className="my-8 flex items-center justify-center">
              <svg
                viewBox="-24 0 368 320"
                className="h-64 w-full max-w-[300px] sm:h-72 sm:max-w-[320px]"
                role="img"
                aria-label="Radar autonomous engineering loop diagram"
              >
                {/* Orthogonal crosshairs */}
                <line
                  x1="160"
                  y1="16"
                  x2="160"
                  y2="304"
                  stroke="#1A1A1A"
                  strokeWidth="1"
                />
                <line
                  x1="16"
                  y1="160"
                  x2="304"
                  y2="160"
                  stroke="#1A1A1A"
                  strokeWidth="1"
                />

                {/* Concentric hairline rings */}
                <circle
                  cx="160"
                  cy="160"
                  r="128"
                  fill="none"
                  stroke="#242424"
                  strokeWidth="1"
                />
                <circle
                  cx="160"
                  cy="160"
                  r="86"
                  fill="none"
                  stroke="#1B1B1B"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                <circle
                  cx="160"
                  cy="160"
                  r="42"
                  fill="none"
                  stroke="#1F1F1F"
                  strokeWidth="1"
                />

                {/* Sweep vector */}
                <line
                  x1="160"
                  y1="160"
                  x2="250"
                  y2="70"
                  stroke="#FFFFFF"
                  strokeWidth="1.25"
                />

                {/* Center origin */}
                <rect x="157" y="157" width="6" height="6" fill="#FFFFFF" />

                {/* Stage nodes on outer ring */}
                {/* 01 Plan (top) */}
                <circle cx="160" cy="32" r="3" fill="#FFFFFF" />
                <text
                  x="160"
                  y="20"
                  textAnchor="middle"
                  fill="#888888"
                  fontSize="9"
                  fontFamily="var(--font-geist-mono)"
                  letterSpacing="1.5"
                >
                  01 PLAN
                </text>

                {/* 02 Orchestrate (top-right) */}
                <circle cx="271" cy="96" r="3" fill="#FFFFFF" />
                <text
                  x="278"
                  y="86"
                  textAnchor="start"
                  fill="#888888"
                  fontSize="9"
                  fontFamily="var(--font-geist-mono)"
                  letterSpacing="1.5"
                >
                  02 ORCH
                </text>

                {/* 03 Execute (bottom-right) */}
                <circle cx="271" cy="224" r="3" fill="#FFFFFF" />
                <text
                  x="278"
                  y="240"
                  textAnchor="start"
                  fill="#888888"
                  fontSize="9"
                  fontFamily="var(--font-geist-mono)"
                  letterSpacing="1.5"
                >
                  03 EXEC
                </text>

                {/* 04 Supervise (bottom) */}
                <circle cx="160" cy="288" r="3" fill="#FFFFFF" />
                <text
                  x="160"
                  y="308"
                  textAnchor="middle"
                  fill="#888888"
                  fontSize="9"
                  fontFamily="var(--font-geist-mono)"
                  letterSpacing="1.5"
                >
                  04 SUPERVISE
                </text>

                {/* 05 Verify (bottom-left) */}
                <circle cx="49" cy="224" r="3.5" fill="#FF4500" />
                <text
                  x="42"
                  y="240"
                  textAnchor="end"
                  fill="#FFFFFF"
                  fontSize="9"
                  fontFamily="var(--font-geist-mono)"
                  letterSpacing="1.5"
                >
                  05 VERIFY
                </text>

                {/* 06 Deploy (top-left) */}
                <circle cx="49" cy="96" r="3" fill="#FFFFFF" />
                <text
                  x="42"
                  y="86"
                  textAnchor="end"
                  fill="#888888"
                  fontSize="9"
                  fontFamily="var(--font-geist-mono)"
                  letterSpacing="1.5"
                >
                  06 DEPLOY
                </text>
              </svg>
            </div>

            <div className="border-t border-[#1E1E1E] pt-4 font-mono text-[11px] leading-relaxed text-[#666666]">
              <div className="flex justify-between">
                <span>VERIFICATION GATE</span>
                <span className="text-white">ACTIVE</span>
              </div>
              <div className="mt-1 flex justify-between">
                <span>RUNTIME</span>
                <span className="text-[#999999]">ISOLATED WORKTREES</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-column specification bar */}
      <div className="border-t border-[#1E1E1E]">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 divide-y divide-[#1E1E1E] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {HERO_SPECS.map((spec) => (
            <div key={spec.label} className="px-5 py-5 sm:px-8">
              <div className="font-mono text-[10px] tracking-[0.18em] text-[#555555] uppercase">
                {spec.label}
              </div>
              <div className="mt-1.5 text-sm text-[#CCCCCC]">{spec.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
