"use client";

import { useEffect, useState } from "react";

type OSKey = "mac" | "windows" | "linux";

function detectOS(): OSKey {
  if (typeof navigator === "undefined") return "mac";
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("win")) return "windows";
  if (ua.includes("linux") && !ua.includes("android")) return "linux";
  return "mac";
}

function OsIcon({ os }: { os: OSKey }) {
  if (os === "windows") {
    return (
      <svg
        viewBox="0 0 16 16"
        fill="currentColor"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M1 2.5 7.2 1.6v6H1v-5.1Zm7.2-1L15 .5v7.1H8.2V1.5ZM1 8.4h6.2v6L1 13.5V8.4Zm7.2 0H15v7.1l-6.8-1V8.4Z" />
      </svg>
    );
  }
  if (os === "linux") {
    return (
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <rect x="1.5" y="2.5" width="13" height="11" rx="2" />
        <path d="M4.5 6.5 7 8.5l-2.5 2M8.5 10.5h3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M11.18 8.33c-.02-1.8 1.47-2.67 1.54-2.71-.84-1.23-2.15-1.4-2.61-1.42-1.1-.11-2.17.66-2.73.66-.57 0-1.43-.64-2.36-.62-1.21.02-2.33.71-2.95 1.8-1.27 2.2-.33 5.45.9 7.23.61.88 1.32 1.86 2.26 1.83.91-.04 1.26-.58 2.36-.58 1.09 0 1.41.58 2.36.56.98-.02 1.6-.89 2.2-1.77.7-1.02.98-2.01 1-2.06-.02-.01-1.95-.75-1.97-2.92ZM9.4 3.05c.5-.61.84-1.45.75-2.3-.72.03-1.6.48-2.12 1.09-.46.53-.87 1.4-.76 2.22.81.06 1.63-.41 2.13-1.01Z" />
    </svg>
  );
}

const OS_LABEL: Record<OSKey, string> = {
  mac: "Download for macOS",
  windows: "Download for Windows",
  linux: "Download for Linux",
};

interface SmartDownloadButtonProps {
  showSublinks?: boolean;
  showSecondaryGithub?: boolean;
}

export function SmartDownloadButton({
  showSublinks = true,
  showSecondaryGithub = false,
}: SmartDownloadButtonProps) {
  const [os, setOs] = useState<OSKey>("mac");

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setOs(detectOS());
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const jumpToCli = (target?: "shell" | "bun" | "win") => {
    if (target) {
      window.dispatchEvent(
        new CustomEvent("radar:select-install", { detail: target })
      );
    }
    const el = document.getElementById("download");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const primaryTarget = os === "windows" ? "win" : "shell";

  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-wrap items-center justify-center gap-3.5">
        <button
          type="button"
          onClick={() => jumpToCli(primaryTarget)}
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-white px-6 font-sans text-xs font-medium tracking-[0.02em] text-black transition-colors hover:bg-[#E4E4E4]"
        >
          <OsIcon os={os} />
          <span>{OS_LABEL[os]}</span>
        </button>

        {showSecondaryGithub && (
          <a
            href="https://github.com/radarhq/radar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#2F2F2F] bg-[#090909] px-6 font-sans text-xs font-medium text-white transition-colors hover:border-white hover:bg-[#141414]"
          >
            <span>Explore GitHub</span>
            <span className="text-[#666666]">↗</span>
          </a>
        )}
      </div>

      {showSublinks && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 font-mono text-[11px] text-[#666666]">
          <span>Also available for</span>
          <button
            type="button"
            onClick={() => jumpToCli("shell")}
            className="cursor-pointer text-[#AAAAAA] underline decoration-[#333333] underline-offset-4 transition-colors hover:text-white"
          >
            Mac
          </button>
          <span>,</span>
          <button
            type="button"
            onClick={() => jumpToCli("shell")}
            className="cursor-pointer text-[#AAAAAA] underline decoration-[#333333] underline-offset-4 transition-colors hover:text-white"
          >
            Linux
          </button>
          <span>,</span>
          <button
            type="button"
            onClick={() => jumpToCli("bun")}
            className="cursor-pointer text-[#AAAAAA] underline decoration-[#333333] underline-offset-4 transition-colors hover:text-white"
          >
            CLI
          </button>
        </div>
      )}
    </div>
  );
}
