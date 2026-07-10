import type { Metadata } from "next";
import { Mail, Clock, MapPin } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ContactForm from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with an Aegis Social specialist about your account.",
};

const details = [
  { icon: Mail, label: "Email", value: "hello@aegissocial.example" },
  { icon: Clock, label: "Response time", value: "Under 1 business day" },
  { icon: MapPin, label: "Based in", value: "Remote-first, worldwide" },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="bg-ink-950 bg-grid">
        <section className="relative overflow-hidden px-5 py-16 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute inset-0 bg-aurora-radial" />
          <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="eyebrow inline-block">Contact</span>
              <h1 className="mt-4 font-display text-4xl font-semibold text-mist-100 sm:text-5xl">
                Tell us what's happening.
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-mist-500">
                Describe your situation and we'll route it to a specialist for your platform. No
                credentials needed — ever.
              </p>

              <div className="mt-10 space-y-4">
                {details.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="glass-panel flex items-center gap-4 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-signal-cyan/30 bg-signal-cyan/10">
                      <Icon size={16} className="text-signal-cyan" />
                    </div>
                    <div>
                      <p className="text-xs text-mist-500">{label}</p>
                      <p className="text-sm text-mist-100">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
