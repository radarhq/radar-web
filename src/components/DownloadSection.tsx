"use client";

import { useEffect, useState } from "react";

type InstallTab = "shell" | "bun" | "npm" | "win";

const INSTALL_COMMANDS: { id: InstallTab; label: string; command: string }[] = [
  {
    id: "shell",
    label: "macOS / Linux",
    command: "curl -fsSL https://radar.sh/install.sh | sh",
  },
  {
    id: "bun",
    label: "bun",
    command: "bun add -g @radar-sh/cli",
  },
  {
    id: "npm",
    label: "npm",
    command: "npm install -g @radar-sh/cli",
  },
  {
    id: "win",
    label: "Windows",
    command: "irm https://radar.sh/install.ps1 | iex",
  },
];

export function DownloadSection() {
  const [selected, setSelected] = useState<InstallTab>("shell");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onSelect = (event: Event) => {
      const custom = event as CustomEvent<InstallTab>;
      if (custom.detail) {
        setSelected(custom.detail);
        setCopied(false);
      }
    };
    window.addEventListener("radar:select-install", onSelect);
    return () => window.removeEventListener("radar:select-install", onSelect);
  }, []);

  const active =
    INSTALL_COMMANDS.find((item) => item.id === selected) ?? INSTALL_COMMANDS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(active.command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="download" className="border-b border-[#1E1E1E] bg-black">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-medium tracking-[-0.03em] text-white sm:text-3xl">
              Run Radar locally.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#888888]">
              Available for macOS, Linux, Windows, and CLI. Initialize a
              project in any repository with a single command.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#1E1E1E] bg-[#050505]">
              <div className="flex border-b border-[#1E1E1E] p-1.5 gap-1">
                {INSTALL_COMMANDS.map((item) => {
                  const isActive = item.id === selected;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelected(item.id);
                        setCopied(false);
                      }}
                      className={`cursor-pointer rounded-xl px-4 py-2 font-mono text-xs transition-colors ${
                        isActive
                          ? "bg-[#151515] text-white"
                          : "bg-transparent text-[#666666] hover:text-[#CCCCCC]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-4 px-5 py-4">
                <code className="overflow-x-auto font-mono text-xs text-[#E5E5E5] sm:text-sm">
                  <span className="mr-3 select-none text-[#555555]">$</span>
                  {active.command}
                </code>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="shrink-0 cursor-pointer rounded-full border border-[#2C2C2C] bg-black px-4 py-1.5 font-mono text-[11px] tracking-[0.1em] text-[#CCCCCC] uppercase transition-colors hover:border-white hover:text-white"
                >
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
