import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Lock, User, ArrowRight } from "lucide-react";
import AuthShell from "@/components/auth-shell";
import GoogleButton from "@/components/google-button";
import CaptchaPlaceholder from "@/components/captcha-placeholder";

export const metadata: Metadata = {
  title: "Create account",
  description: "Create an Aegis Social account to open your first case.",
};

export default function SignUpPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Open a case in minutes. No credit card required to start."
    >
      <form className="space-y-4">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-mist-500">
            Full name
          </label>
          <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-ink-900/60 px-4 py-2.5 focus-within:border-signal-violet/50">
            <User size={16} className="text-mist-700" />
            <input
              id="name"
              type="text"
              required
              placeholder="Jordan Lee"
              className="w-full bg-transparent text-sm text-mist-100 placeholder:text-mist-700 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-mist-500">
            Email address
          </label>
          <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-ink-900/60 px-4 py-2.5 focus-within:border-signal-violet/50">
            <Mail size={16} className="text-mist-700" />
            <input
              id="email"
              type="email"
              required
              placeholder="you@example.com"
              className="w-full bg-transparent text-sm text-mist-100 placeholder:text-mist-700 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className="mb-1.5 block text-xs font-medium text-mist-500">
            Password
          </label>
          <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-ink-900/60 px-4 py-2.5 focus-within:border-signal-violet/50">
            <Lock size={16} className="text-mist-700" />
            <input
              id="password"
              type="password"
              required
              minLength={8}
              placeholder="At least 8 characters"
              className="w-full bg-transparent text-sm text-mist-100 placeholder:text-mist-700 focus:outline-none"
            />
          </div>
        </div>

        <CaptchaPlaceholder />

        <label className="flex items-start gap-2.5 text-xs text-mist-500">
          <input
            type="checkbox"
            required
            className="mt-0.5 h-4 w-4 rounded border-white/20 bg-ink-800 accent-signal-violet"
          />
          I agree to the{" "}
          <Link href="/terms" className="text-mist-300 underline underline-offset-2">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-mist-300 underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </label>

        <button type="submit" className="btn-primary w-full">
          Create account <ArrowRight size={16} />
        </button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-white/10" />
        <span className="text-xs text-mist-700">or</span>
        <span className="h-px flex-1 bg-white/10" />
      </div>

      <GoogleButton label="Sign up with Google" />

      <p className="mt-8 text-center text-sm text-mist-500">
        Already have an account?{" "}
        <Link href="/sign-in" className="font-medium text-signal-cyan hover:underline">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
