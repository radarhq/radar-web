"use client";

import { useState } from "react";

interface Stage {
  id: string;
  index: string;
  name: string;
  short: string;
  summary: string;
  input: string;
  mechanism: string;
  handoff: string;
  artifact: string;
}

const STAGES: Stage[] = [
  {
    id: "planning",
    index: "01",
    name: "Planning",
    short: "PLAN",
    summary:
      "Converts raw product intent and repository context into structured requirements, explicit constraints, and a dependency-ordered task graph.",
    input: "Natural language prompt, issues, or existing codebase",
    mechanism: "Requirement synthesis & dependency DAG generation",
    handoff: "Scoped task contracts dispatched to Orchestration",
    artifact: "spec.md → tasks.dag.json",
  },
  {
    id: "orchestration",
    index: "02",
    name: "Agent orchestration",
    short: "ORCHESTRATE",
    summary:
      "Assigns tasks across multiple specialized coding agents, isolating each worker in its own branch or worktree to eliminate merge conflicts.",
    input: "Dependency-ordered task contracts",
    mechanism: "Role routing, context scoping & parallel worktree allocation",
    handoff: "Isolated execution leases handed to Execution",
    artifact: "worktree/agent-01..0n",
  },
  {
    id: "execution",
    index: "03",
    name: "Execution",
    short: "EXECUTE",
    summary:
      "Autonomous agents write application code, update schemas, install dependencies, and run local build loops within bounded workspaces.",
    input: "Task contract + scoped repository snapshot",
    mechanism: "Iterative code generation, refactoring & local compilation",
    handoff: "Candidate diffs streamed to Supervision",
    artifact: "git diff --stat (worktree)",
  },
  {
    id: "supervision",
    index: "04",
    name: "Supervision",
    short: "SUPERVISE",
    summary:
      "Provides continuous visibility into agent tool calls, file mutations, and decision checkpoints without requiring manual micromanagement.",
    input: "Live agent telemetry & intermediate diffs",
    mechanism: "Policy guardrails, progress tracking & human pause gates",
    handoff: "Approved changesets routed to Verification",
    artifact: "trace.jsonl → checkpoint:ok",
  },
  {
    id: "verification",
    index: "05",
    name: "Verification",
    short: "VERIFY",
    summary:
      "Independently validates every changeset against type checks, test suites, and behavioral assertions—catching errors before code lands.",
    input: "Candidate changeset from Execution / Supervision",
    mechanism: "Isolated test runner, static analysis & regression checks",
    handoff: "Pass promotes to Deployment; failure loops back to Execution",
    artifact: "verify: 0 errors · gate:pass",
  },
  {
    id: "deployment",
    index: "06",
    name: "Deployment",
    short: "DEPLOY",
    summary:
      "Packages verified builds, manages release workflows, and maintains deployed software products with continuous health feedback.",
    input: "Verified commit & release manifest",
    mechanism: "Reproducible build promotion & post-deploy monitoring",
    handoff: "Live production artifact + maintenance telemetry",
    artifact: "release/v0.4.2 → production",
  },
];

export function PipelineSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = STAGES[activeIndex];

  return (
    <section id="product" className="border-b border-[#1E1E1E] bg-black">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        {/* Section header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="font-mono text-[11px] tracking-[0.18em] text-[#666666] uppercase">
              01 / Architecture
            </div>
            <h2 className="mt-4 text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl">
              One continuous engineering loop.
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="text-base leading-relaxed text-[#888888] sm:text-lg">
              Autonomous coding fails when planning, execution, and verification
              are disconnected. Radar binds all six stages into a single
              closed-loop workflow where every agent output is independently
              checked before it advances.
            </p>
          </div>
        </div>

        {/* Visual stage relationship bar */}
        <div className="mt-14 border border-[#1E1E1E]">
          <div className="grid grid-cols-2 divide-x divide-y divide-[#1E1E1E] sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
            {STAGES.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex flex-col justify-between p-5 text-left transition-colors focus:outline-none ${
                    isSelected
                      ? "bg-[#0D0D0D] text-white"
                      : "bg-black text-[#777777] hover:bg-[#080808] hover:text-[#CCCCCC]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#555555]">
                      {stage.index}
                    </span>
                    {isSelected && (
                      <span className="h-1.5 w-1.5 bg-[#FF4500]" />
                    )}
                  </div>
                  <div className="mt-6">
                    <div className="text-sm font-medium tracking-tight text-current">
                      {stage.name}
                    </div>
                    <div className="mt-1 font-mono text-[10px] tracking-[0.12em] text-[#555555]">
                      {idx < STAGES.length - 1 ? "→ NEXT" : "↻ MAINTAIN"}
                    </div>
                  </div>
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[2px] bg-white"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active stage detail panel */}
          <div className="grid grid-cols-1 border-t border-[#1E1E1E] lg:grid-cols-12">
            <div className="p-6 sm:p-10 lg:col-span-6 lg:border-r lg:border-[#1E1E1E]">
              <div className="flex items-center gap-3 font-mono text-xs tracking-[0.15em] text-[#666666] uppercase">
                <span>STAGE {active.index}</span>
                <span>/</span>
                <span className="text-white">{active.short}</span>
              </div>
              <h3 className="mt-4 text-2xl font-medium tracking-[-0.02em] text-white sm:text-3xl">
                {active.name}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#999999] sm:text-base">
                {active.summary}
              </p>

              <div className="mt-8 inline-flex items-center border border-[#262626] bg-[#080808] px-3.5 py-2 font-mono text-xs text-[#CCCCCC]">
                <span className="mr-2 text-[#555555]">$</span>
                <span>{active.artifact}</span>
              </div>
            </div>

            <div className="divide-y divide-[#1E1E1E] border-t border-[#1E1E1E] lg:col-span-6 lg:border-t-0">
              <div className="p-6 sm:px-10 sm:py-7">
                <div className="font-mono text-[10px] tracking-[0.18em] text-[#555555] uppercase">
                  Input
                </div>
                <div className="mt-2 text-sm text-[#DDDDDD]">{active.input}</div>
              </div>
              <div className="p-6 sm:px-10 sm:py-7">
                <div className="font-mono text-[10px] tracking-[0.18em] text-[#555555] uppercase">
                  Mechanism
                </div>
                <div className="mt-2 text-sm text-[#DDDDDD]">
                  {active.mechanism}
                </div>
              </div>
              <div className="p-6 sm:px-10 sm:py-7">
                <div className="font-mono text-[10px] tracking-[0.18em] text-[#555555] uppercase">
                  Handoff & Feedback Loop
                </div>
                <div className="mt-2 text-sm text-[#DDDDDD]">
                  {active.handoff}
                </div>
              </div>
            </div>
          </div>

          {/* Closed-loop verification schematic footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1E1E1E] bg-[#050505] px-6 py-4 font-mono text-[11px] text-[#666666]">
            <span>
              FLOW: 01 PLAN → 02 ORCHESTRATE → 03 EXECUTE → 04 SUPERVISE → 05
              VERIFY → 06 DEPLOY
            </span>
            <span className="text-[#888888]">
              ON VERIFY FAIL: 05 VERIFY ↺ 03 EXECUTE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
