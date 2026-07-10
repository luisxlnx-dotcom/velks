import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ArrowLeft } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import CtaBanner from "@/components/cta-banner";
import PlatformCard from "@/components/platform-card";
import { platforms } from "@/lib/data";
import { getIcon } from "@/components/icon-map";

export function generateStaticParams() {
  return platforms.map((p) => ({ platform: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ platform: string }>;
}): Promise<Metadata> {
  const { platform: slug } = await params;
  const platform = platforms.find((p) => p.slug === slug);
  if (!platform) return {};
  return {
    title: `${platform.name} account support`,
    description: platform.description,
  };
}

export default async function PlatformPage({
  params,
}: {
  params: Promise<{ platform: string }>;
}) {
  const { platform: slug } = await params;
  const platform = platforms.find((p) => p.slug === slug);
  if (!platform) notFound();

  const Icon = getIcon(platform.icon);
  const otherPlatforms = platforms.filter((p) => p.slug !== platform.slug).slice(0, 4);

  return (
    <>
      <Header />
      <main className="bg-ink-950 bg-grid">
        <section className="relative overflow-hidden px-5 pb-16 pt-14 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute inset-0 bg-aurora-radial" />
          <div className="relative mx-auto max-w-4xl">
            <Link
              href="/#services"
              className="inline-flex items-center gap-1.5 text-xs text-mist-500 hover:text-mist-300"
            >
              <ArrowLeft size={13} /> All platforms
            </Link>

            <div className="mt-6 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl2 border border-white/10 bg-white/[0.04]">
                <Icon size={26} className="text-mist-100" />
              </div>
              <div>
                <span className="eyebrow">{platform.name} support</span>
                <h1 className="mt-1 font-display text-3xl font-semibold text-mist-100 sm:text-4xl">
                  {platform.tagline}
                </h1>
              </div>
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist-500">
              {platform.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/sign-up" className="btn-primary">
                Start a {platform.name} case <ArrowRight size={16} />
              </Link>
              <Link href="/contact" className="btn-secondary">
                Talk to a specialist
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:w-80">
              {platform.stats.map((stat) => (
                <div key={stat.label} className="glass-panel p-4">
                  <p className="font-display text-2xl font-semibold text-mist-100">{stat.value}</p>
                  <p className="mt-1 text-xs text-mist-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <span className="section-label">What's included</span>
            <h2 className="mt-3 font-display text-2xl font-semibold text-mist-100 sm:text-3xl">
              {platform.name} services
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {platform.services.map((service) => (
                <div key={service} className="glass-panel flex items-center gap-3 p-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-signal-violet/10">
                    <Check size={14} className="text-signal-emerald" />
                  </span>
                  <span className="text-sm text-mist-200">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <span className="section-label">Other platforms</span>
            <h2 className="mt-3 font-display text-2xl font-semibold text-mist-100 sm:text-3xl">
              Running into issues elsewhere too?
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {otherPlatforms.map((p, i) => (
                <PlatformCard key={p.slug} platform={p} index={i} />
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <CtaBanner />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
