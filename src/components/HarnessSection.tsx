interface HarnessItem {
  name: string;
  command: string;
  color: string;
  icon: "claude" | "codex" | "opencode" | "cursor" | "gemini" | "local";
}

const HARNESSES: HarnessItem[] = [
  {
    name: "Claude Code",
    command: "claude auth login",
    color: "#D97757",
    icon: "claude",
  },
  {
    name: "Codex CLI",
    command: "codex login",
    color: "#E5E5E5",
    icon: "codex",
  },
  {
    name: "OpenCode",
    command: "opencode auth",
    color: "#CCCCCC",
    icon: "opencode",
  },
  {
    name: "Cursor Agent",
    command: "@cursor/sdk",
    color: "#FFFFFF",
    icon: "cursor",
  },
  {
    name: "Gemini CLI",
    command: "gemini auth",
    color: "#4E8CFF",
    icon: "gemini",
  },
  {
    name: "Local Model",
    command: "ollama serve",
    color: "#999999",
    icon: "local",
  },
];

const GUARANTEES = [
  "No keys resold. No quota caps.",
  "Switch agents per task.",
  "Isolated worktrees by default.",
];

function HarnessIcon({
  type,
  color,
}: {
  type: HarnessItem["icon"];
  color: string;
}) {
  if (type === "claude") {
    return (
      <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0" aria-hidden="true">
        <g stroke={color} strokeWidth="1.6" strokeLinecap="round">
          <line x1="10" y1="2.5" x2="10" y2="17.5" />
          <line x1="2.5" y1="10" x2="17.5" y2="10" />
          <line x1="4.7" y1="4.7" x2="15.3" y2="15.3" />
          <line x1="15.3" y1="4.7" x2="4.7" y2="15.3" />
        </g>
      </svg>
    );
  }
  if (type === "codex") {
    return (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke={color}
        strokeWidth="1.4"
        className="h-5 w-5 shrink-0"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="7" />
        <path d="M6.5 10c0-2 1.5-3.5 3.5-3.5s3.5 1.5 3.5 3.5-1.5 3.5-3.5 3.5" />
      </svg>
    );
  }
  if (type === "opencode") {
    return (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke={color}
        strokeWidth="1.6"
        className="h-5 w-5 shrink-0"
        aria-hidden="true"
      >
        <rect x="4.5" y="3" width="11" height="14" rx="1.5" />
        <rect x="8" y="6.5" width="4" height="7" fill={color} stroke="none" />
      </svg>
    );
  }
  if (type === "cursor") {
    return (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        className="h-5 w-5 shrink-0"
        aria-hidden="true"
      >
        <polygon points="10,2.5 16.5,6.25 16.5,13.75 10,17.5 3.5,13.75 3.5,6.25" />
        <polyline points="3.5,6.25 10,10 16.5,6.25" />
        <line x1="10" y1="10" x2="10" y2="17.5" />
      </svg>
    );
  }
  if (type === "gemini") {
    return (
      <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0" aria-hidden="true">
        <path
          d="M10 2c.6 4.2 3.8 7.4 8 8-4.2.6-7.4 3.8-8 8-.6-4.2-3.8-7.4-8-8 4.2-.6 7.4-3.8 8-8Z"
          fill={color}
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="14" height="12" rx="2" />
      <path d="M6.5 8.5 9 10.5l-2.5 2M10.5 12.5h3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HarnessSection() {
  return (
    <section className="border-b border-[#1E1E1E] bg-black">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2 className="text-2xl font-medium tracking-[-0.03em] text-white sm:text-3xl">
            Bring your own Keys
          </h2>
          <p className="max-w-md text-sm text-[#888888] lg:text-right">
            Plug in your existing coding CLI plans and API keys with zero
            markup.
          </p>
        </div>

        {/* Horizontal provider strip */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-[#181818] overflow-hidden rounded-2xl border border-[#1E1E1E] bg-[#040404] sm:grid-cols-2 sm:divide-x lg:grid-cols-6 lg:divide-y-0">
          {HARNESSES.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-3.5 px-5 py-6 transition-colors hover:bg-[#090909]"
            >
              <HarnessIcon type={item.icon} color={item.color} />
              <div className="min-w-0">
                <div className="truncate text-sm font-medium text-white">
                  {item.name}
                </div>
                <div className="mt-1 truncate font-mono text-[11px] text-[#666666]">
                  {item.command}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom guarantees row */}
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#161616] pt-6">
          {GUARANTEES.map((text) => (
            <div
              key={text}
              className="flex items-center gap-2 text-xs text-[#888888] sm:text-sm"
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="#22C55E"
                strokeWidth="1.75"
                className="h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              >
                <path
                  d="M3.5 8.5 6.5 11.5 12.5 4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
