import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Lock, ArrowRight } from "lucide-react";
import AuthShell from "@/components/auth-shell";
import GoogleButton from "@/components/google-button";
import CaptchaPlaceholder from "@/components/captcha-placeholder";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your Aegis Social case console.",
};

export default function SignInPage() {
  return (
    <AuthShell title="Welcome back" subtitle="Sign in to check your case status and messages.">
      <form className="space-y-4">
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
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="password" className="block text-xs font-medium text-mist-500">
              Password
            </label>
            <Link href="/sign-in" className="text-xs text-signal-cyan hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-ink-900/60 px-4 py-2.5 focus-within:border-signal-violet/50">
            <Lock size={16} className="text-mist-700" />
            <input
              id="password"
              type="password"
              required
              placeholder="••••••••"
              className="w-full bg-transparent text-sm text-mist-100 placeholder:text-mist-700 focus:outline-none"
            />
          </div>
        </div>

        <CaptchaPlaceholder />

        <button type="submit" className="btn-primary w-full">
          Sign in <ArrowRight size={16} />
        </button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-white/10" />
        <span className="text-xs text-mist-700">or</span>
        <span className="h-px flex-1 bg-white/10" />
      </div>

      <GoogleButton />

      <p className="mt-8 text-center text-sm text-mist-500">
        New to Aegis Social?{" "}
        <Link href="/sign-up" className="font-medium text-signal-cyan hover:underline">
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}
