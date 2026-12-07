const CAPABILITIES = [
  {
    index: "01",
    tag: "REQUIREMENTS",
    title: "Turn ideas into structured tasks",
    description:
      "Translate high-level product goals into unambiguous specifications, acceptance criteria, and dependency-ordered engineering tasks.",
  },
  {
    index: "02",
    tag: "ORCHESTRATION",
    title: "Coordinate multiple AI coding agents",
    description:
      "Run specialized agents in parallel across isolated branches and workspaces without state collisions or manual handoffs.",
  },
  {
    index: "03",
    tag: "AUTONOMY",
    title: "Build applications end to end",
    description:
      "Agents implement features, wire integrations, refactor existing modules, and resolve build errors autonomously.",
  },
  {
    index: "04",
    tag: "SUPERVISION",
    title: "Monitor and supervise execution",
    description:
      "Inspect live execution traces, review intermediate diffs, and intervene at deterministic checkpoints whenever human judgment is needed.",
  },
  {
    index: "05",
    tag: "VERIFICATION",
    title: "Independently verify and catch errors",
    description:
      "Every change is tested by an independent verification pass—running type checks, test suites, and static analysis before acceptance.",
  },
  {
    index: "06",
    tag: "OPERATIONS",
    title: "Manage workflows and ship to production",
    description:
      "Standardize engineering workflows from branch to release, deploy verified builds, and maintain software products continuously.",
  },
];

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="border-b border-[#1E1E1E] bg-black">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#1E1E1E] pb-12 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[11px] tracking-[0.18em] text-[#666666] uppercase">
              02 / Capabilities
            </div>
            <h2 className="mt-4 max-w-2xl text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl">
              Built for teams shipping real software with autonomous agents.
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs leading-relaxed text-[#666666]">
            No black-box magic. Every requirement, agent action, and
            verification check is inspectable.
          </p>
        </div>

        <div className="grid grid-cols-1 border-l border-[#1E1E1E] md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap) => (
            <article
              key={cap.index}
              className="flex flex-col justify-between border-r border-b border-[#1E1E1E] p-8 transition-colors hover:bg-[#070707] sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.16em]">
                  <span className="text-[#555555]">{cap.index}</span>
                  <span className="text-[#666666]">{cap.tag}</span>
                </div>
                <h3 className="mt-8 text-xl font-medium tracking-[-0.02em] text-white">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#888888]">
                  {cap.description}
                </p>
              </div>
              <div className="mt-10 h-px w-8 bg-[#2A2A2A]" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
