interface TreeNode {
  name: string;
  depth: number;
  kind: "folder" | "file";
  open?: boolean;
  active?: boolean;
}

const EXPLORER_TREE: TreeNode[] = [
  { name: "src", depth: 0, kind: "folder", open: true },
  { name: "app", depth: 1, kind: "folder", open: true },
  { name: "layout.tsx", depth: 2, kind: "file" },
  { name: "page.tsx", depth: 2, kind: "file", active: true },
  { name: "globals.css", depth: 2, kind: "file" },
  { name: "api", depth: 1, kind: "folder", open: true },
  { name: "auth", depth: 2, kind: "folder", open: true },
  { name: "route.ts", depth: 3, kind: "file" },
  { name: "webhooks", depth: 2, kind: "folder", open: false },
  { name: "components", depth: 1, kind: "folder", open: true },
  { name: "auth.tsx", depth: 2, kind: "file" },
  { name: "ratelimit.ts", depth: 2, kind: "file" },
  { name: "tests", depth: 0, kind: "folder", open: true },
  { name: "ratelimit.test.ts", depth: 1, kind: "file" },
  { name: "package.json", depth: 0, kind: "file" },
  { name: "radar.config.json", depth: 0, kind: "file" },
];

interface TerminalPane {
  id: string;
  agent: string;
  path: string;
  active?: boolean;
  command: string;
  lines: string[];
}

const TERMINALS: TerminalPane[] = [
  {
    id: "claude-backend",
    agent: "claude-backend",
    path: "~/Downloads/radar/api",
    command: "claude --worktree wt/api-auth",
    lines: [
      "scanning src/app/api/auth/route.ts",
      "added token rotation + rate guard (+42 -6)",
      "bunx tsc --noEmit -> 0 errors",
      "diff staged for verification",
    ],
  },
  {
    id: "opencode-frontend",
    agent: "opencode-frontend",
    path: "~/Downloads/radar/web",
    active: true,
    command: "opencode run --task ui-shell",
    lines: [
      "reading src/app/page.tsx + components/*",
      "updated session handler & workspace layout",
      "turbopack incremental build -> 412ms",
      "awaiting parallel worker handoff...",
    ],
  },
  {
    id: "codex-tests",
    agent: "codex-tests",
    path: "~/Downloads/radar/tests",
    command: "codex exec --verify spec#412",
    lines: [
      "running tests/ratelimit.test.ts",
      "pass rate-limit burst window (14ms)",
      "pass expired session rejection (9ms)",
      "14/14 assertions passing",
    ],
  },
  {
    id: "grok-qa",
    agent: "grok-qa",
    path: "~/Downloads/radar/verify",
    command: "radar verify --strict --isolated",
    lines: [
      "eslint: 0 errors, 0 warnings",
      "next build: static routes generated",
      "security & schema checks passed",
      "ready for production promotion",
    ],
  },
];

export function MultiTerminalSection() {
  return (
    <section className="border-b border-[#1E1E1E] bg-black">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2 className="text-2xl font-medium tracking-[-0.03em] text-white sm:text-3xl">
            Multiple terminals. Parallel agents.
          </h2>
          <p className="max-w-md text-sm text-[#888888] lg:text-right">
            Run isolated agent terminals side by side with live repository
            navigation.
          </p>
        </div>

        {/* Spacious workspace frame: VS Code folder tree left, 2x2 terminals right */}
        <div className="mt-12 grid min-h-[580px] grid-cols-1 overflow-hidden rounded-2xl border border-[#1E1E1E] bg-[#040404] lg:grid-cols-12">
          {/* Left Sidebar: Folder structure */}
          <aside className="border-b border-[#1E1E1E] bg-[#050505] lg:col-span-3 lg:border-r lg:border-b-0">
            <div className="border-b border-[#161616] px-4 py-3.5 font-mono text-[11px] tracking-[0.14em] text-[#666666] uppercase">
              Explorer
            </div>
            <div className="py-3 font-mono text-xs">
              {EXPLORER_TREE.map((node, i) => (
                <div
                  key={`${node.name}-${i}`}
                  className={`flex items-center gap-2 py-1.5 pr-3 ${
                    node.active
                      ? "bg-[#121212] text-white"
                      : node.kind === "folder"
                        ? "text-[#9A9A9A]"
                        : "text-[#666666]"
                  }`}
                  style={{ paddingLeft: `${16 + node.depth * 14}px` }}
                >
                  <span className="w-3 text-center text-[10px] text-[#555555]">
                    {node.kind === "folder" ? (node.open ? "▾" : "▸") : "·"}
                  </span>
                  <span className="truncate">{node.name}</span>
                </div>
              ))}
            </div>
          </aside>

          {/* Right Area: Larger 2x2 Simultaneous Open Terminals */}
          <div className="grid grid-cols-1 gap-1.5 bg-black p-1.5 sm:grid-cols-2 lg:col-span-9">
            {TERMINALS.map((term) => (
              <div
                key={term.id}
                className={`flex min-h-[280px] flex-col rounded-xl border bg-[#060606] p-5 font-mono sm:p-6 ${
                  term.active ? "border-[#4A4A4A]" : "border-[#1A1A1A]"
                }`}
              >
                <div className="flex items-center gap-2 border-b border-[#141414] pb-3 text-xs">
                  <span className="text-[#666666]">&gt;_</span>
                  <span
                    className={
                      term.active ? "font-medium text-white" : "text-[#AAAAAA]"
                    }
                  >
                    {term.agent}
                  </span>
                  <span className="truncate text-[#555555]">{term.path}</span>
                </div>

                <div className="mt-5 space-y-2.5 text-xs leading-relaxed">
                  <div className="flex items-center gap-2 text-white">
                    <span className="text-[#555555]">$</span>
                    <span className="truncate">{term.command}</span>
                    {term.active && (
                      <span className="inline-block h-3.5 w-1.5 bg-white" />
                    )}
                  </div>
                  <div className="space-y-1.5 pt-1 text-[#7A7A7A]">
                    {term.lines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
