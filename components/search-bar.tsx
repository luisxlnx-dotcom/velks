"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { platforms } from "@/lib/data";
import { getIcon } from "./icon-map";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return platforms.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.services.some((s) => s.toLowerCase().includes(q)) ||
        p.tagline.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="glass-panel flex items-center gap-3 px-5 py-3.5">
        <Search size={18} className="shrink-0 text-mist-500" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          placeholder="Search a platform or service — “Instagram recovery”, “verification”…"
          className="w-full bg-transparent text-sm text-mist-100 placeholder:text-mist-700 focus:outline-none"
          aria-label="Search platforms and services"
        />
      </div>

      {focused && results.length > 0 && (
        <div className="glass-panel absolute inset-x-0 top-full z-20 mt-2 max-h-72 overflow-y-auto p-2">
          {results.map((p) => {
            const Icon = getIcon(p.icon);
            return (
              <Link
                key={p.slug}
                href={`/services/${p.slug}`}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-mist-300 hover:bg-white/[0.05] hover:text-mist-100"
              >
                <Icon size={16} className="text-signal-cyan" />
                <span className="font-medium text-mist-100">{p.name}</span>
                <span className="text-xs text-mist-500">{p.tagline}</span>
              </Link>
            );
          })}
        </div>
      )}

      {focused && query.trim() && results.length === 0 && (
        <div className="glass-panel absolute inset-x-0 top-full z-20 mt-2 p-4 text-sm text-mist-500">
          No matches for “{query}”. Try a platform name like “TikTok” or “Discord”.
        </div>
      )}
    </div>
  );
}
