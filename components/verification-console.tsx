"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BadgeCheck, ShieldCheck, Lock } from "lucide-react";

const logLines = [
  "Checking eligibility criteria…",
  "Cross-referencing account history…",
  "Preparing document checklist…",
  "Validating profile completeness…",
  "Case ready for specialist review.",
];

export default function VerificationConsole() {
  const [lineIndex, setLineIndex] = useState(0);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setLineIndex((i) => (i + 1) % logLines.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setChecked(lineIndex === logLines.length - 1);
  }, [lineIndex]);

  return (
    <div className="glass-panel relative w-full max-w-md overflow-hidden p-6 sm:p-7">
      {/* Sweeping scan beam */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 animate-scan bg-beam-gradient opacity-70" />

      <div className="relative flex items-center justify-between">
        <span className="eyebrow">Live case preview</span>
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-mist-500">
          <span className="h-1.5 w-1.5 rounded-full bg-signal-emerald" />
          scanning
        </span>
      </div>

      <div className="relative mt-6 flex items-center gap-4 rounded-xl border border-white/[0.06] bg-ink-900/60 p-4">
        <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/10 bg-ink-800">
          <span className="absolute inset-0 rounded-full border border-signal-cyan/40 animate-pulse-ring" />
          {checked ? (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
            >
              <BadgeCheck size={26} className="text-signal-emerald" />
            </motion.div>
          ) : (
            <Lock size={20} className="text-mist-500" />
          )}
        </div>
        <div>
          <p className="font-mono text-sm text-mist-100">@yourhandle</p>
          <p className="text-xs text-mist-500">
            {checked ? "Verification-ready" : "Under specialist review"}
          </p>
        </div>
      </div>

      <div className="relative mt-5 space-y-2 rounded-xl border border-white/[0.06] bg-ink-900/40 p-4 font-mono text-[12px] leading-relaxed">
        {logLines.map((line, i) => (
          <motion.p
            key={line}
            animate={{
              opacity: i === lineIndex ? 1 : i < lineIndex ? 0.35 : 0.15,
              color: i === lineIndex ? "#22D3EE" : "#8B93A7",
            }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2"
          >
            <span className="text-mist-700">{String(i + 1).padStart(2, "0")}</span>
            {line}
          </motion.p>
        ))}
      </div>

      <div className="relative mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
        <div className="flex items-center gap-2 text-xs text-mist-500">
          <ShieldCheck size={14} className="text-signal-violet" />
          Encrypted case channel
        </div>
        <span className="font-mono text-[11px] text-mist-700">ID · AGS-90214</span>
      </div>
    </div>
  );
}
