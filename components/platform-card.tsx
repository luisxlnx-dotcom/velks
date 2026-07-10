"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { getIcon } from "./icon-map";
import type { Platform } from "@/lib/data";

export default function PlatformCard({ platform, index = 0 }: { platform: Platform; index?: number }) {
  const Icon = getIcon(platform.icon);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/services/${platform.slug}`}
        className="glass-panel glass-panel-hover group relative block overflow-hidden p-5"
      >
        <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20" style={{ backgroundColor: platform.color }} />

        <div className="relative flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-transform duration-300 group-hover:scale-110 group-hover:border-signal-cyan/40">
            <Icon size={19} className="text-mist-100" />
          </div>
          <ArrowUpRight
            size={16}
            className="text-mist-700 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-cyan group-hover:opacity-100"
          />
        </div>

        <h3 className="relative mt-4 font-display text-base font-semibold text-mist-100">
          {platform.name}
        </h3>
        <p className="relative mt-1.5 text-sm leading-relaxed text-mist-500">{platform.tagline}</p>

        <div className="relative mt-4 h-px w-full scale-x-0 bg-gradient-to-r from-signal-cyan to-signal-violet transition-transform duration-500 group-hover:scale-x-100" />
      </Link>
    </motion.div>
  );
}
