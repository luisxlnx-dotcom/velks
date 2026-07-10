"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";

const platformOptions = [
  "Instagram",
  "WhatsApp",
  "Telegram",
  "Facebook",
  "TikTok",
  "YouTube",
  "X",
  "Discord",
  "Other",
];

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1100);
  }

  if (status === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel flex flex-col items-center gap-3 p-10 text-center"
      >
        <CheckCircle2 size={32} className="text-signal-emerald" />
        <h3 className="font-display text-lg font-semibold text-mist-100">Message sent</h3>
        <p className="max-w-sm text-sm text-mist-500">
          A specialist will reply to your email within one business day. Your case reference will
          follow in a separate confirmation.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel space-y-5 p-7">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-mist-500">
            Full name
          </label>
          <input
            id="name"
            required
            type="text"
            placeholder="Jordan Lee"
            className="w-full rounded-lg border border-white/10 bg-ink-900/60 px-4 py-2.5 text-sm text-mist-100 placeholder:text-mist-700 focus:border-signal-violet/50 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-mist-500">
            Email address
          </label>
          <input
            id="email"
            required
            type="email"
            placeholder="you@example.com"
            className="w-full rounded-lg border border-white/10 bg-ink-900/60 px-4 py-2.5 text-sm text-mist-100 placeholder:text-mist-700 focus:border-signal-violet/50 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="platform" className="mb-1.5 block text-xs font-medium text-mist-500">
          Platform
        </label>
        <select
          id="platform"
          required
          defaultValue=""
          className="w-full rounded-lg border border-white/10 bg-ink-900/60 px-4 py-2.5 text-sm text-mist-100 focus:border-signal-violet/50 focus:outline-none"
        >
          <option value="" disabled>
            Select a platform
          </option>
          {platformOptions.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-mist-500">
          What's going on?
        </label>
        <textarea
          id="message"
          required
          rows={5}
          placeholder="Describe your situation — what happened, and what you've already tried."
          className="w-full resize-none rounded-lg border border-white/10 bg-ink-900/60 px-4 py-2.5 text-sm text-mist-100 placeholder:text-mist-700 focus:border-signal-violet/50 focus:outline-none"
        />
      </div>

      <button type="submit" disabled={status === "sending"} className="btn-primary w-full">
        {status === "sending" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending…
          </>
        ) : (
          "Send message"
        )}
      </button>
      <p className="text-center text-xs text-mist-700">
        We'll never ask for your password. See our{" "}
        <a href="/privacy" className="text-mist-500 underline underline-offset-2 hover:text-mist-300">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}
