import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import FaqAccordion from "@/components/faq-accordion";
import CtaBanner from "@/components/cta-banner";
import { faqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about verification, recovery, and account security support.",
};

export default function FaqPage() {
  return (
    <>
      <Header />
      <main className="bg-ink-950 bg-grid">
        <section className="relative overflow-hidden px-5 pb-16 pt-16 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute inset-0 bg-aurora-radial" />
          <div className="relative mx-auto max-w-2xl text-center">
            <span className="eyebrow inline-block">FAQ</span>
            <h1 className="mt-4 font-display text-4xl font-semibold text-mist-100 sm:text-5xl">
              Questions, answered plainly.
            </h1>
            <p className="mt-5 text-base text-mist-500">
              Can't find what you're looking for? Reach out and a specialist will get back to you.
            </p>
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <FaqAccordion items={faqs} />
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
