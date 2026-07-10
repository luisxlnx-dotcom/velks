import Link from "next/link";
import { ShieldCheck, Lock, Users2 } from "lucide-react";
import Logo from "./logo";

const trustPoints = [
  { icon: Lock, text: "We never ask for your platform password" },
  { icon: ShieldCheck, text: "Every case is handled in an encrypted channel" },
  { icon: Users2, text: "12,000+ cases guided since launch" },
];

export default function AuthShell({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="relative min-h-screen bg-ink-950 bg-grid">
      <div className="pointer-events-none absolute inset-0 bg-aurora-radial" />
      <div className="relative mx-auto grid min-h-screen max-w-6xl grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-14 sm:px-10">
          <div className="mx-auto w-full max-w-sm">
            <Logo />
            <h1 className="mt-8 font-display text-2xl font-semibold text-mist-100 sm:text-3xl">
              {title}
            </h1>
            <p className="mt-2 text-sm text-mist-500">{subtitle}</p>

            <div className="mt-8">{children}</div>

            <Link href="/" className="mt-8 inline-block text-xs text-mist-700 hover:text-mist-500">
              ← Back to home
            </Link>
          </div>
        </div>

        <div className="relative hidden overflow-hidden border-l border-white/[0.06] bg-ink-900/40 lg:flex lg:flex-col lg:justify-center lg:px-14">
          <span className="eyebrow">Why people trust Aegis Social</span>
          <h2 className="mt-4 max-w-sm font-display text-2xl font-semibold text-mist-100">
            A documented case, not a cold inbox.
          </h2>
          <div className="mt-8 space-y-4">
            {trustPoints.map(({ icon: Icon, text }) => (
              <div key={text} className="glass-panel flex items-center gap-4 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-signal-violet/30 bg-signal-violet/10">
                  <Icon size={17} className="text-signal-violet" />
                </div>
                <p className="text-sm text-mist-300">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
