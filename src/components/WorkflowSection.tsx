"use client";

import { useState } from "react";

interface WorkflowNode {
  id: string;
  kind: string;
  title: string;
  subtitle: string;
  dotColor: string;
  positionClass: string;
}

const NODES: WorkflowNode[] = [
  {
    id: "trigger",
    kind: "TRIGGER",
    title: "GitHub Issue",
    subtitle: "issues.opened",
    dotColor: "#FF4500",
    positionClass: "left-[2%] top-1/2 -translate-y-1/2",
  },
  {
    id: "plan",
    kind: "PLAN",
    title: "Spec & DAG",
    subtitle: "radar plan",
    dotColor: "#FFFFFF",
    positionClass: "left-[22%] top-1/2 -translate-y-1/2",
  },
  {
    id: "backend",
    kind: "AGENT",
    title: "Backend Agent",
    subtitle: "claude · wt/api",
    dotColor: "#22C55E",
    positionClass: "left-[42%] top-[26%] -translate-y-1/2",
  },
  {
    id: "frontend",
    kind: "AGENT",
    title: "Frontend Agent",
    subtitle: "opencode · wt/web",
    dotColor: "#22C55E",
    positionClass: "left-[42%] top-[74%] -translate-y-1/2",
  },
  {
    id: "verify",
    kind: "GATE",
    title: "Verify Gate",
    subtitle: "bun test · tsc",
    dotColor: "#FF4500",
    positionClass: "left-[62%] top-1/2 -translate-y-1/2",
  },
  {
    id: "deploy",
    kind: "RELEASE",
    title: "Deploy",
    subtitle: "prod promotion",
    dotColor: "#22C55E",
    positionClass: "left-[82%] top-1/2 -translate-y-1/2",
  },
];

export function WorkflowSection() {
  const [activeId, setActiveId] = useState("verify");
  const [zoom, setZoom] = useState(1);
  const [locked, setLocked] = useState(false);

  const handleSelect = (id: string) => {
    if (!locked) setActiveId(id);
  };

  return (
    <section className="border-b border-[#1E1E1E] bg-black">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2 className="text-2xl font-medium tracking-[-0.03em] text-white sm:text-3xl">
            Visual agent workflows.
          </h2>
          <p className="max-w-md text-sm text-[#888888] lg:text-right">
            Chain triggers, parallel coding agents, verification gates, and
            deployments into repeatable pipelines.
          </p>
        </div>

        {/* n8n-style node graph container */}
        <div className="relative mt-12 overflow-hidden rounded-2xl border border-[#1E1E1E] bg-[#040404]">
          {/* Top-right vertical floating toolbar (as in n8n reference) */}
          <div
            aria-label="Workflow editor tools"
            className="absolute top-3.5 right-3.5 z-20 hidden flex-col items-center gap-1 rounded-full border border-[#262626] bg-[#111111] p-1.5 text-[#CCCCCC] lg:flex"
          >
            <button
              type="button"
              title="Add node"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[#1E1E1E] hover:text-white"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4" aria-hidden="true">
                <path d="M8 3v10M3 8h10" strokeLinecap="round" />
              </svg>
            </button>
            <button
              type="button"
              title="Search nodes"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[#1E1E1E] hover:text-white"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3.5 w-3.5" aria-hidden="true">
                <circle cx="7" cy="7" r="4.25" />
                <path d="m10.2 10.2 3 3" strokeLinecap="round" />
              </svg>
            </button>
            <button
              type="button"
              title="Add note"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[#1E1E1E] hover:text-white"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-3.5 w-3.5" aria-hidden="true">
                <path d="M3 3h10v7l-3 3H3V3Z" strokeLinejoin="round" />
                <path d="M10 13v-3h3" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              title="Toggle split view"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[#1E1E1E] hover:text-white"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-3.5 w-3.5" aria-hidden="true">
                <rect x="2.5" y="3" width="11" height="10" rx="1.2" />
                <line x1="9.5" y1="3" x2="9.5" y2="13" />
              </svg>
            </button>
            <button
              type="button"
              title="Auto arrange"
              onClick={() => setZoom(1)}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[#1E1E1E] hover:text-white"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-3.5 w-3.5" aria-hidden="true">
                <path d="M8 2.5 9.5 6.5 13.5 8 9.5 9.5 8 13.5 6.5 9.5 2.5 8 6.5 6.5 8 2.5Z" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Bottom-left canvas zoom / fit / lock controls */}
          <div
            aria-label="Canvas controls"
            className="absolute bottom-3.5 left-3.5 z-20 hidden items-center gap-1 rounded-xl border border-[#262626] bg-[#111111] p-1 text-[#CCCCCC] lg:flex"
          >
            <button
              type="button"
              title="Zoom in"
              onClick={() => setZoom((z) => Math.min(1.15, Number((z + 0.08).toFixed(2))))}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-[#1E1E1E] hover:text-white"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3.5 w-3.5" aria-hidden="true">
                <path d="M8 3.5v9M3.5 8h9" strokeLinecap="round" />
              </svg>
            </button>
            <button
              type="button"
              title="Zoom out"
              onClick={() => setZoom((z) => Math.max(0.82, Number((z - 0.08).toFixed(2))))}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-[#1E1E1E] hover:text-white"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3.5 w-3.5" aria-hidden="true">
                <path d="M3.5 8h9" strokeLinecap="round" />
              </svg>
            </button>
            <button
              type="button"
              title="Fit view"
              onClick={() => setZoom(1)}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-[#1E1E1E] hover:text-white"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-3.5 w-3.5" aria-hidden="true">
                <path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              title={locked ? "Unlock canvas" : "Lock canvas"}
              onClick={() => setLocked((v) => !v)}
              className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg transition-colors ${
                locked
                  ? "bg-[#242424] text-white"
                  : "hover:bg-[#1E1E1E] hover:text-white"
              }`}
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" className="h-3.5 w-3.5" aria-hidden="true">
                <rect x="3.5" y="7" width="9" height="6.5" rx="1.2" />
                <path d={locked ? "M5.5 7V5a2.5 2.5 0 0 1 5 0v2" : "M5.5 7V5a2.5 2.5 0 0 1 4.7-1.2"} strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Desktop Interactive Canvas */}
          <div
            className="relative hidden h-[410px] w-full overflow-hidden lg:block"
            style={{
              backgroundImage:
                "radial-gradient(#1E1E1E 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          >
            <div
              className="relative h-full w-full transition-transform duration-150"
              style={{ transform: `scale(${zoom})` }}
            >
              {/* Bezier node connectors */}
              <svg
                viewBox="0 0 1000 410"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <path
                  d="M 180 205 L 220 205"
                  stroke="#333333"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M 380 205 C 400 205, 400 107, 420 107"
                  stroke="#333333"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M 380 205 C 400 205, 400 303, 420 303"
                  stroke="#333333"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M 580 107 C 600 107, 600 205, 620 205"
                  stroke="#333333"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M 580 303 C 600 303, 600 205, 620 205"
                  stroke="#333333"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M 780 205 L 820 205"
                  stroke="#444444"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M 700 250 C 700 362, 500 362, 500 344"
                  stroke="#2A2A2A"
                  strokeWidth="1.25"
                  strokeDasharray="4 4"
                  fill="none"
                />
                <text
                  x="600"
                  y="372"
                  textAnchor="middle"
                  fill="#555555"
                  fontSize="10"
                  fontFamily="var(--font-geist-mono)"
                >
                  on verify fail ↺ retry agents
                </text>
              </svg>

              {/* Positioned Nodes */}
              {NODES.map((node) => {
                const selected = node.id === activeId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => handleSelect(node.id)}
                    className={`absolute w-[16%] rounded-xl border bg-[#0A0A0A] p-3.5 text-left transition-colors focus:outline-none ${node.positionClass} ${
                      locked ? "cursor-default" : "cursor-pointer"
                    } ${
                      selected
                        ? "border-white bg-[#101010]"
                        : "border-[#262626] hover:border-[#444444]"
                    }`}
                  >
                    {node.id !== "trigger" && (
                      <span className="absolute top-1/2 -left-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full border border-[#444444] bg-[#040404]" />
                    )}
                    {node.id !== "deploy" && (
                      <span className="absolute top-1/2 -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full border border-[#444444] bg-[#040404]" />
                    )}

                    <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-[#666666]">
                      <span>{node.kind}</span>
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: node.dotColor }}
                      />
                    </div>
                    <div className="mt-2 truncate text-xs font-medium text-white">
                      {node.title}
                    </div>
                    <div className="mt-1 truncate font-mono text-[10px] text-[#777777]">
                      {node.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile / Tablet Compact Node Flow */}
          <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2 lg:hidden">
            {NODES.map((node) => {
              const selected = node.id === activeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleSelect(node.id)}
                  className={`cursor-pointer rounded-xl border bg-[#0A0A0A] p-4 text-left transition-colors ${
                    selected ? "border-white bg-[#101010]" : "border-[#222222]"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#666666]">
                    <span>{node.kind}</span>
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: node.dotColor }}
                    />
                  </div>
                  <div className="mt-2 text-sm font-medium text-white">
                    {node.title}
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[#777777]">
                    {node.subtitle}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
