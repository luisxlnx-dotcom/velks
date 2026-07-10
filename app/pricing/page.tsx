import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import PricingCard from "@/components/pricing-card";
import FaqAccordion from "@/components/faq-accordion";
import CtaBanner from "@/components/cta-banner";
import { pricingPlans, faqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing for verification, recovery, and growth support.",
};

const pricingFaqs = faqs.filter((f) =>
  ["Can I cancel anytime?", "Do you guarantee account verification?"].includes(f.question)
);

export default function PricingPage() {
  return (
    <>
      <Header />
      <main className="bg-ink-950 bg-grid">
        <section className="relative overflow-hidden px-5 pb-16 pt-16 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute inset-0 bg-aurora-radial" />
          <div className="relative mx-auto max-w-2xl text-center">
            <span className="eyebrow inline-block">Pricing</span>
            <h1 className="mt-4 font-display text-4xl font-semibold text-mist-100 sm:text-5xl">
              One plan for every case you open.
            </h1>
            <p className="mt-5 text-base text-mist-500">
              Month-to-month, no lock-in. Upgrade, downgrade, or cancel from your account settings
              whenever you need to.
            </p>
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan, i) => (
              <PricingCard key={plan.name} plan={plan} index={i} />
            ))}
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center font-display text-2xl font-semibold text-mist-100">
              Pricing questions
            </h2>
            <div className="mt-8">
              <FaqAccordion items={pricingFaqs} />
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
