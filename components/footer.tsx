import Link from "next/link";
import Logo from "./logo";
import { platforms } from "@/lib/data";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Services", href: "/#services" },
      { label: "Pricing", href: "/pricing" },
      { label: "How it works", href: "/#process" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
      { label: "Sign in", href: "/sign-in" },
      { label: "Create account", href: "/sign-up" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of service", href: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07] bg-ink-900">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist-500">
              Digital trust infrastructure for social accounts — verification guidance, recovery
              assistance, and growth strategy, backed by a documented case console.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {platforms.map((p) => (
                <Link
                  key={p.slug}
                  href={`/services/${p.slug}`}
                  className="rounded-full border border-white/[0.08] px-3 py-1.5 text-xs text-mist-500 transition-colors hover:border-signal-violet/40 hover:text-mist-100"
                >
                  {p.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="section-label mb-4">{col.title}</h4>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-mist-500 transition-colors hover:text-mist-100"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-mist-700">
            © {new Date().getFullYear()} Aegis Social. All rights reserved. Independent support
            service — not affiliated with, endorsed by, or operated by any social media platform.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist-700">
            Status: <span className="text-signal-emerald">All systems operational</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
