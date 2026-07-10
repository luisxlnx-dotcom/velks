"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";

export default function CaptchaPlaceholder() {
  const [checked, setChecked] = useState(false);

  return (
    <div className="flex items-center justify-between rounded-lg border border-white/10 bg-ink-900/60 px-4 py-3.5">
      <label htmlFor="captcha" className="flex items-center gap-3">
        <input
          id="captcha"
          type="checkbox"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
          className="h-5 w-5 rounded border-white/20 bg-ink-800 accent-signal-violet"
        />
        <span className="text-sm text-mist-300">I'm not a robot</span>
      </label>
      <div className="flex flex-col items-center gap-1 opacity-60">
        <ShieldCheck size={20} className="text-mist-500" />
        <span className="font-mono text-[9px] uppercase tracking-wide text-mist-700">CAPTCHA</span>
      </div>
    </div>
  );
}
