import Link from "next/link";
import { ArrowRight, SearchX } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex min-h-[70vh] items-center justify-center bg-ink-950 bg-grid px-5">
        <div className="glass-panel max-w-md p-10 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
            <SearchX size={20} className="text-mist-500" />
          </span>
          <h1 className="mt-5 font-display text-2xl font-semibold text-mist-100">
            This case doesn't exist
          </h1>
          <p className="mt-2 text-sm text-mist-500">
            The page you're looking for may have moved. Head back to the homepage to keep going.
          </p>
          <Link href="/" className="btn-primary mt-6 w-full">
            Back to home <ArrowRight size={16} />
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
