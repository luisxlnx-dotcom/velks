import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Aegis Social collects, uses, and protects your information.",
};

const sections = [
  {
    title: "1. What we collect",
    body: "When you create an account or open a case, we collect your name, email address, the platform and issue you describe, and any files you choose to upload as evidence. We do not collect platform passwords or ask you to share them at any point.",
  },
  {
    title: "2. How we use it",
    body: "We use your information to staff your case with a specialist, communicate updates, prepare the checklists and documents referenced in your case console, and improve our guidance materials. We do not sell personal information to third parties.",
  },
  {
    title: "3. Who can see your case",
    body: "Your case file is visible to you and the specialist assigned to it, plus a small operations team for quality and billing support. We do not share case details with the platform you're seeking help on, or with anyone else, without your consent.",
  },
  {
    title: "4. Data retention",
    body: "We retain case data for as long as your account is active and for a limited period afterward to handle disputes or legal requirements. You can request deletion of your account and associated case data from your settings at any time.",
  },
  {
    title: "5. Cookies and analytics",
    body: "We use a small number of first-party cookies to keep you signed in and to understand aggregate usage of the site. These do not track you across other websites.",
  },
  {
    title: "6. Security",
    body: "Case data is encrypted in transit and at rest. Access to case files is limited to staff who need it to do their job, and all access is logged.",
  },
  {
    title: "7. Your rights",
    body: "Depending on where you live, you may have the right to access, correct, export, or delete your personal data. Contact us and we'll respond within a reasonable timeframe.",
  },
  {
    title: "8. Changes to this policy",
    body: "If we make material changes to this policy, we'll notify active account holders by email before the changes take effect.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="bg-ink-950 bg-grid px-5 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <span className="eyebrow inline-block">Legal</span>
          <h1 className="mt-4 font-display text-4xl font-semibold text-mist-100">Privacy Policy</h1>
          <p className="mt-3 text-sm text-mist-500">Last updated June 1, 2026</p>

          <div className="mt-10 space-y-8">
            {sections.map((s) => (
              <div key={s.title} className="glass-panel p-6">
                <h2 className="font-display text-lg font-semibold text-mist-100">{s.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-mist-500">{s.body}</p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-sm text-mist-500">
            Questions about this policy? Reach us any time at{" "}
            <a href="mailto:privacy@aegissocial.example" className="text-signal-cyan hover:underline">
              privacy@aegissocial.example
            </a>
            .
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
