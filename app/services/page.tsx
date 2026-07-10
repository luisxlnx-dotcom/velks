import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";
import PlatformCard from "@/components/platform-card";
import ServiceCategoryCard from "@/components/service-category-card";
import { platforms, serviceCategories } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description: "Verification guidance, account recovery, security hardening, and growth strategy across every platform we support.",
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="bg-ink-950 bg-grid px-5 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <span className="eyebrow inline-block">Services</span>
          <h1 className="mt-4 font-display text-4xl font-semibold text-mist-100 sm:text-5xl">
            Choose a platform to get started.
          </h1>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {platforms.map((platform, i) => (
              <PlatformCard key={platform.slug} platform={platform} index={i} />
            ))}
          </div>

          <h2 className="mt-20 font-display text-2xl font-semibold text-mist-100 sm:text-3xl">
            What we do, regardless of platform
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {serviceCategories.map((service, i) => (
              <ServiceCategoryCard key={service.title} service={service} index={i} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
