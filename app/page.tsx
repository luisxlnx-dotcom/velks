import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import SearchBar from "@/components/search-bar";
import VerificationConsole from "@/components/verification-console";
import PlatformCard from "@/components/platform-card";
import ServiceCategoryCard from "@/components/service-category-card";
import ProcessSteps from "@/components/process-steps";
import PricingCard from "@/components/pricing-card";
import TestimonialCard from "@/components/testimonial-card";
import FaqAccordion from "@/components/faq-accordion";
import CtaBanner from "@/components/cta-banner";
import {
  platforms,
  serviceCategories,
  pricingPlans,
  testimonials,
  faqs,
} from "@/lib/data";

export default function Home() {
  return (
    <>
      <Header />
      <main className="bg-ink-950 bg-grid">
        {/* Hero */}
        <section className="relative overflow-hidden px-5 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8">
          <div className="pointer-events-none absolute inset-0 bg-aurora-radial" />
          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
                Trusted case guidance since 2022
              </span>
              <h1 className="mt-6 max-w-xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-mist-100 sm:text-5xl lg:text-[3.4rem]">
                Your social accounts, verified, recovered, and{" "}
                <span className="bg-gradient-to-r from-signal-cyan to-signal-violet bg-clip-text text-transparent">
                  growing on solid ground.
                </span>
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-mist-500">
                Aegis Social pairs a documented case console with human specialists to guide you
                through verification, account recovery, security hardening, and growth — across
                every platform you run.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/sign-up" className="btn-primary">
                  Get started <ArrowRight size={16} />
                </Link>
                <Link href="/#demo" className="btn-secondary">
                  <PlayCircle size={16} /> Watch demo
                </Link>
              </div>

              <div className="mt-9">
                <SearchBar />
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mist-700">
                <span>20,000+ accounts guided</span>
                <span className="hidden h-3 w-px bg-white/10 sm:block" />
                <span>8 platforms supported</span>
                <span className="hidden h-3 w-px bg-white/10 sm:block" />
                <span>Avg. 2h specialist response</span>
              </div>
            </div>

            <div id="demo" className="flex scroll-mt-24 justify-center lg:justify-end">
              <div className="animate-float">
                <VerificationConsole />
              </div>
            </div>
          </div>
        </section>

        {/* Platforms */}
        <section id="services" className="px-5 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-xl">
              <span className="section-label">Platforms we support</span>
              <h2 className="mt-3 font-display text-3xl font-semibold text-mist-100 sm:text-4xl">
                One case console for every platform you run.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-mist-500">
                Pick a platform to see the specific recovery, verification, and growth support we
                offer for it.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {platforms.map((platform, i) => (
                <PlatformCard key={platform.slug} platform={platform} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Service categories */}
        <section className="px-5 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-xl">
              <span className="section-label">What we do</span>
              <h2 className="mt-3 font-display text-3xl font-semibold text-mist-100 sm:text-4xl">
                Four kinds of help, one specialist per case.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {serviceCategories.map((service, i) => (
                <ServiceCategoryCard key={service.title} service={service} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="px-5 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-xl">
              <span className="section-label">How it works</span>
              <h2 className="mt-3 font-display text-3xl font-semibold text-mist-100 sm:text-4xl">
                A structured path from problem to resolution.
              </h2>
            </div>
            <div className="mt-10">
              <ProcessSteps />
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="px-5 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-xl">
              <span className="section-label">Pricing</span>
              <h2 className="mt-3 font-display text-3xl font-semibold text-mist-100 sm:text-4xl">
                Simple plans, cancel anytime.
              </h2>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {pricingPlans.map((plan, i) => (
                <PricingCard key={plan.name} plan={plan} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="px-5 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-xl">
              <span className="section-label">Client stories</span>
              <h2 className="mt-3 font-display text-3xl font-semibold text-mist-100 sm:text-4xl">
                Real cases, resolved with a clear paper trail.
              </h2>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {testimonials.map((t, i) => (
                <TestimonialCard key={t.name} item={t} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="px-5 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <span className="section-label">FAQ</span>
              <h2 className="mt-3 font-display text-3xl font-semibold text-mist-100 sm:text-4xl">
                Questions, answered plainly.
              </h2>
            </div>
            <div className="mt-10">
              <FaqAccordion items={faqs} />
            </div>
          </div>
        </section>

        {/* CTA */}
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
