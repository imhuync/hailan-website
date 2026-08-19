import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarBlank } from "@phosphor-icons/react/dist/ssr";
import { notFound } from "next/navigation";
import { articles } from "@/lib/articles";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return { title: "Không tìm thấy bài viết" };
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <article className="bg-[var(--surface)] py-10 md:py-14">
      <div className="shell max-w-4xl">
        <nav className="flex items-center gap-2 text-[13px] text-[var(--ink-muted)]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[var(--brand)]">Trang chủ</Link>
          <span aria-hidden="true">/</span>
          <Link href="/tin-tuc" className="hover:text-[var(--brand)]">Tin tức</Link>
        </nav>
        <header className="mt-7 border-b border-[var(--line)] pb-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px]">
            <span className="font-bold text-[var(--brand)]">{article.category}</span>
            <span className="flex items-center gap-1.5 text-[var(--ink-muted)]"><CalendarBlank size={15} weight="bold" />{article.date}</span>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-[var(--ink)] sm:text-4xl">{article.title}</h1>
          <p className="mt-4 max-w-3xl text-[16px] leading-7 text-[var(--ink-muted)]">{article.excerpt}</p>
        </header>
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[var(--radius)] bg-[var(--surface-muted)]">
          <Image src={article.image} alt={article.title} fill preload sizes="(max-width: 1024px) 100vw, 896px" className="object-cover" />
        </div>
        <div className="mt-10 space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading} className="max-w-3xl">
              <h2 className="text-2xl font-extrabold text-[var(--ink)]">{section.heading}</h2>
              <div className="mt-4 space-y-4 text-[15px] leading-8 text-[var(--ink-muted)]">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </section>
          ))}
        </div>
        <div className="mt-12 border-t border-[var(--line)] pt-6">
          <Link href="/tin-tuc" className="text-[14px] font-bold text-[var(--brand)] hover:text-[var(--brand-hover)]">Quay lại danh sách bài viết</Link>
        </div>
      </div>
    </article>
  );
}
