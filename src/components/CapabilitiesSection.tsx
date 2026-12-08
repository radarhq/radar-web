const CAPABILITIES = [
  {
    title: "Turn ideas into structured tasks",
    description:
      "Translate high-level product goals into unambiguous specifications, acceptance criteria, and dependency-ordered engineering tasks.",
  },
  {
    title: "Coordinate multiple AI coding agents",
    description:
      "Run specialized agents in parallel across isolated branches and workspaces without state collisions or manual handoffs.",
  },
  {
    title: "Build applications end to end",
    description:
      "Agents implement features, wire integrations, refactor existing modules, and resolve build errors autonomously.",
  },
  {
    title: "Monitor and supervise execution",
    description:
      "Inspect live execution traces, review intermediate diffs, and intervene at deterministic checkpoints whenever human judgment is needed.",
  },
  {
    title: "Independently verify and catch errors",
    description:
      "Every change is tested by an independent verification pass—running type checks, test suites, and static analysis before acceptance.",
  },
  {
    title: "Manage workflows and ship to production",
    description:
      "Standardize engineering workflows from branch to release, deploy verified builds, and maintain software products continuously.",
  },
];

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="border-b border-[#1E1E1E] bg-black">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2 className="max-w-xl text-2xl font-medium tracking-[-0.03em] text-white sm:text-3xl">
            Built for teams shipping real software.
          </h2>
          <p className="max-w-md text-sm text-[#888888] lg:text-right">
            Every requirement, agent action, and verification check stays
            inspectable.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap) => (
            <article
              key={cap.title}
              className="flex flex-col justify-between rounded-2xl border border-[#1E1E1E] bg-[#050505] p-8 transition-colors hover:border-[#2F2F2F] hover:bg-[#090909] sm:p-9"
            >
              <div>
                <h3 className="text-xl font-medium tracking-[-0.02em] text-white">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#888888]">
                  {cap.description}
                </p>
              </div>
              <div className="mt-8 h-px w-8 bg-[#2A2A2A]" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
