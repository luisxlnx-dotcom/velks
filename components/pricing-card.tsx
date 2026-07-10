"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import type { PricingPlan } from "@/lib/data";

export default function PricingCard({ plan, index = 0 }: { plan: PricingPlan; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`relative flex flex-col rounded-xl2 border p-7 ${
        plan.highlighted
          ? "border-signal-violet/50 bg-ink-800/80 shadow-glow"
          : "border-white/[0.08] bg-ink-800/40"
      } backdrop-blur-xl`}
    >
      {plan.highlighted && (
        <span className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-signal-violet px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
          <Sparkles size={12} /> Most chosen
        </span>
      )}

      <h3 className="font-display text-lg font-semibold text-mist-100">{plan.name}</h3>
      <p className="mt-1.5 text-sm text-mist-500">{plan.description}</p>

      <div className="mt-6 flex items-baseline gap-1">
        <span className="font-display text-4xl font-semibold text-mist-100">{plan.price}</span>
        {plan.cadence && <span className="text-sm text-mist-500">{plan.cadence}</span>}
      </div>

      <ul className="mt-7 flex-1 space-y-3">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-mist-300">
            <Check size={15} className="mt-0.5 shrink-0 text-signal-cyan" />
            {f}
          </li>
        ))}
      </ul>

      <Link
        href="/sign-up"
        className={`mt-8 w-full text-center ${plan.highlighted ? "btn-primary" : "btn-secondary"}`}
      >
        {plan.price === "Custom" ? "Talk to us" : "Choose plan"}
      </Link>
    </motion.div>
  );
}
