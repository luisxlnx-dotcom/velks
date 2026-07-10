import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import CtaBanner from "@/components/cta-banner";
import { blogPosts } from "@/lib/data";
import { blogContent } from "@/lib/blog-content";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  const paragraphs = blogContent[post.slug] ?? [];

  return (
    <>
      <Header />
      <main className="bg-ink-950 bg-grid px-5 py-16 sm:px-6 lg:px-8">
        <article className="mx-auto max-w-2xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs text-mist-500 hover:text-mist-300"
          >
            <ArrowLeft size={13} /> All articles
          </Link>

          <span className="mt-6 block font-mono text-[11px] uppercase tracking-wide text-signal-cyan/80">
            {post.category}
          </span>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-mist-100 sm:text-4xl">
            {post.title}
          </h1>
          <div className="mt-4 flex items-center gap-3 text-xs text-mist-700">
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>

          <div className="mt-10 space-y-6">
            {paragraphs.map((para, i) => (
              <p key={i} className="text-[15px] leading-relaxed text-mist-300">
                {para}
              </p>
            ))}
          </div>
        </article>

        <div className="mx-auto mt-16 max-w-5xl">
          <CtaBanner />
        </div>
      </main>
      <Footer />
    </>
  );
}
