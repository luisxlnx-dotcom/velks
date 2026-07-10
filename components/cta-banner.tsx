import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CtaBanner() {
  return (
    <div className="relative overflow-hidden rounded-xl2 border border-white/[0.08] bg-ink-800/60 p-10 text-center backdrop-blur-xl sm:p-14">
      <div className="pointer-events-none absolute inset-0 bg-aurora-radial" />
      <div className="relative">
        <span className="eyebrow">Ready when you are</span>
        <h2 className="mx-auto mt-4 max-w-xl font-display text-3xl font-semibold text-mist-100 sm:text-4xl">
          Open a case in minutes. Keep control the whole way through.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm text-mist-500">
          No credential requests. No guesswork. Just a documented plan for your account, built
          around the platform's own process.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/sign-up" className="btn-primary">
            Get started <ArrowRight size={16} />
          </Link>
          <Link href="/pricing" className="btn-secondary">
            View pricing
          </Link>
        </div>
      </div>
    </div>
  );
}
