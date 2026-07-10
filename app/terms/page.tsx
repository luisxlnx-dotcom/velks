import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that govern your use of Aegis Social.",
};

const sections = [
  {
    title: "1. What Aegis Social is",
    body: "Aegis Social is an independent guidance service. We help you prepare, document, and file requests through the official tools each social media platform already provides. We are not affiliated with, endorsed by, or operated by Instagram, WhatsApp, Telegram, Facebook, TikTok, YouTube, X, Discord, or any other platform named on this site.",
  },
  {
    title: "2. No outcome guarantee",
    body: "Final decisions on verification, account recovery, and appeals are made solely by the platform in question. We cannot guarantee any specific outcome, and no communication from us should be read as a promise that a request will be approved.",
  },
  {
    title: "3. Your responsibilities",
    body: "You agree to provide accurate information, to only submit cases for accounts you own or are authorized to represent, and to never share your platform password with us or anyone claiming to be us.",
  },
  {
    title: "4. Subscriptions and billing",
    body: "Paid plans renew automatically each billing cycle until cancelled. You can cancel from your account settings at any time; access continues through the end of the paid period.",
  },
  {
    title: "5. Acceptable use",
    body: "You may not use Aegis Social to attempt to gain unauthorized access to an account, to impersonate another person, or to submit fraudulent documentation. Violations may result in immediate account termination.",
  },
  {
    title: "6. Limitation of liability",
    body: "Aegis Social provides guidance on a best-effort basis and is not liable for actions taken by third-party platforms, including account suspension, removal, or denial of verification.",
  },
  {
    title: "7. Changes to these terms",
    body: "We may update these terms from time to time. Continued use of the service after an update constitutes acceptance of the revised terms.",
  },
  {
    title: "8. Contact",
    body: "Questions about these terms can be sent to legal@aegissocial.example.",
  },
];

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="bg-ink-950 bg-grid px-5 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <span className="eyebrow inline-block">Legal</span>
          <h1 className="mt-4 font-display text-4xl font-semibold text-mist-100">Terms of Service</h1>
          <p className="mt-3 text-sm text-mist-500">Last updated June 1, 2026</p>

          <div className="mt-10 space-y-8">
            {sections.map((s) => (
              <div key={s.title} className="glass-panel p-6">
                <h2 className="font-display text-lg font-semibold text-mist-100">{s.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-mist-500">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
