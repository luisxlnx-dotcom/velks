"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import type { Testimonial } from "@/lib/data";

export default function TestimonialCard({ item, index = 0 }: { item: Testimonial; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className="glass-panel flex h-full flex-col p-6"
    >
      <Quote size={20} className="text-signal-violet/60" />
      <p className="mt-4 flex-1 text-sm leading-relaxed text-mist-300">“{item.quote}”</p>
      <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
        <div>
          <p className="text-sm font-medium text-mist-100">{item.name}</p>
          <p className="text-xs text-mist-500">{item.role}</p>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-wide text-signal-cyan/80">
          {item.platform}
        </span>
      </div>
    </motion.div>
  );
}
