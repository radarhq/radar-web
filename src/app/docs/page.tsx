import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const DOC_SECTIONS = [
  {
    index: "01",
    title: "Initialize a workspace",
    command: "radar init",
    description:
      "Scans the repository structure, detects build and test toolchains, and writes a minimal radar.config.json manifest.",
  },
  {
    index: "02",
    title: "Plan from intent",
    command: 'radar plan "Add rate-limited webhook ingestion"',
    description:
      "Transforms natural language requirements into a structured specification and a dependency-ordered task graph.",
  },
  {
    index: "03",
    title: "Execute & supervise",
    command: "radar run --parallel 4",
    description:
      "Spawns isolated agent worktrees, streams diffs and tool calls in real time, and pauses at configured supervision gates.",
  },
  {
    index: "04",
    title: "Verify & deploy",
    command: "radar verify && radar deploy",
    description:
      "Runs independent test suites, type checks, and static analysis before promoting verified builds to production.",
  },
];

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main className="border-b border-[#1E1E1E]">
        <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#666666] transition-colors hover:text-white"
          >
            <span>←</span>
            <span>BACK TO RADAR</span>
          </Link>

          <div className="mt-10 border-b border-[#1E1E1E] pb-12">
            <div className="font-mono text-[11px] tracking-[0.18em] text-[#666666] uppercase">
              Documentation
            </div>
            <h1 className="mt-4 max-w-2xl text-4xl font-medium tracking-[-0.03em] text-white sm:text-5xl">
              Quickstart & CLI Reference
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#888888]">
              From repository initialization to independent verification and
              production deployment.
            </p>
          </div>

          <div className="divide-y divide-[#1E1E1E] border-b border-[#1E1E1E]">
            {DOC_SECTIONS.map((item) => (
              <div
                key={item.index}
                className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-5">
                  <div className="font-mono text-[11px] tracking-[0.16em] text-[#555555]">
                    {item.index}
                  </div>
                  <h2 className="mt-2 text-xl font-medium tracking-[-0.02em] text-white">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#888888]">
                    {item.description}
                  </p>
                </div>
                <div className="lg:col-span-6 lg:col-start-7">
                  <div className="rounded-xl border border-[#1E1E1E] bg-[#050505] px-5 py-4 font-mono text-xs text-[#E5E5E5] sm:text-sm">
                    <span className="mr-3 select-none text-[#555555]">$</span>
                    {item.command}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
