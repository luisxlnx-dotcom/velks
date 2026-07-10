"use client";

import { motion } from "framer-motion";

const steps = [
  {
    n: "01",
    title: "Submit your case",
    description:
      "Tell us the platform, the issue, and what you've already tried. Takes under three minutes.",
  },
  {
    n: "02",
    title: "Specialist review",
    description:
      "A human specialist checks eligibility criteria and flags missing evidence before anything is filed.",
  },
  {
    n: "03",
    title: "Guided filing",
    description:
      "We walk you through the platform's own recovery or application flow, step by step, in your session.",
  },
  {
    n: "04",
    title: "Track to resolution",
    description:
      "Follow live status in your case console until the platform responds — with next steps if it's declined.",
  },
];

export default function ProcessSteps() {
  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl2 border border-white/[0.08] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <motion.div
          key={step.n}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.45, delay: i * 0.08 }}
          className="relative bg-ink-900 p-6"
        >
          <span className="font-mono text-xs text-signal-cyan/70">{step.n}</span>
          <h3 className="mt-3 font-display text-base font-semibold text-mist-100">{step.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-mist-500">{step.description}</p>
        </motion.div>
      ))}
    </div>
  );
}
