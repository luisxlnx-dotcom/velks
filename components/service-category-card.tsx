"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { getIcon } from "./icon-map";
import type { ServiceCategory } from "@/lib/data";

export default function ServiceCategoryCard({
  service,
  index = 0,
}: {
  service: ServiceCategory;
  index?: number;
}) {
  const Icon = getIcon(service.icon);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel glass-panel-hover relative p-6"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-signal-violet/30 bg-signal-violet/10">
        <Icon size={20} className="text-signal-violet" />
      </div>
      <h3 className="mt-5 font-display text-lg font-semibold text-mist-100">{service.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-mist-500">{service.description}</p>
      <ul className="mt-5 space-y-2.5">
        {service.points.map((point) => (
          <li key={point} className="flex items-center gap-2.5 text-sm text-mist-300">
            <Check size={14} className="shrink-0 text-signal-emerald" />
            {point}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
