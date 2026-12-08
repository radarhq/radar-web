"use client";

import { useEffect, useState } from "react";
import { DottedRadar } from "./DottedRadar";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, 1150);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 1500);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-label="Loading Radar"
      aria-busy={!fading}
      className={`fixed inset-0 z-[100] flex items-end justify-center bg-black px-2 transition-opacity duration-300 sm:px-6 ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-[1360px]">
        <DottedRadar animated label="Loading Radar" />
      </div>
    </div>
  );
}
