"use client";

import { useState } from "react";

const INSTALL_COMMANDS = [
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
    id: "win",
    label: "Windows",
    command: "irm https://radar.sh/install.ps1 | iex",
  },
];

export function DownloadSection() {
  const [selected, setSelected] = useState("shell");
  const [copied, setCopied] = useState(false);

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
            <div className="font-mono text-[11px] tracking-[0.18em] text-[#666666] uppercase">
              03 / Install
            </div>
            <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-white sm:text-3xl">
              Run Radar locally.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#888888]">
              Available for macOS, Linux, and Windows. Initialize a project in
              any repository with a single command.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-[#1E1E1E] bg-[#050505]">
              <div className="flex border-b border-[#1E1E1E]">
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
                      className={`border-r border-[#1E1E1E] px-5 py-3 font-mono text-xs transition-colors ${
                        isActive
                          ? "bg-[#111111] text-white"
                          : "bg-black text-[#666666] hover:text-[#CCCCCC]"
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
                  className="shrink-0 border border-[#2C2C2C] bg-black px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-[#CCCCCC] uppercase transition-colors hover:border-white hover:text-white"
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
