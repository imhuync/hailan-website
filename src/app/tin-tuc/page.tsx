import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarBlank } from "@phosphor-icons/react/dist/ssr";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Tin tức & tư vấn điện máy",
  description: "Cẩm nang chọn mua và sử dụng thiết bị điện máy cho gia đình.",
};

export default function NewsPage() {
  const [featuredArticle, ...otherArticles] = articles;

  return (
    <div className="bg-[var(--page)] py-12 md:py-16">
      <div className="shell">
        <header className="max-w-2xl border-b border-[var(--line)] pb-8">
          <h1 className="text-3xl font-extrabold text-[var(--ink)] sm:text-4xl">Tin tức & tư vấn điện máy</h1>
          <p className="mt-3 text-[15px] leading-7 text-[var(--ink-muted)]">Thông tin thực tế giúp bạn chuẩn bị trước khi chọn thiết bị và sử dụng tại nhà.</p>
        </header>

        <article className="mt-8 grid overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] lg:grid-cols-12">
          <Link href={`/tin-tuc/${featuredArticle.slug}`} className="group relative min-h-[260px] overflow-hidden bg-[var(--surface-muted)] lg:col-span-7" aria-label={featuredArticle.title}>
            <Image src={featuredArticle.image} alt="" fill preload sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover transition-transform duration-500 motion-reduce:transition-none group-hover:scale-[1.03]" />
          </Link>
          <div className="flex flex-col p-6 lg:col-span-5 lg:p-8">
            <div className="flex items-center gap-2 text-[12px] font-semibold text-[var(--ink-muted)]">
              <CalendarBlank size={15} weight="bold" />
              {featuredArticle.date}
            </div>
            <span className="mt-4 text-[12px] font-bold text-[var(--brand)]">{featuredArticle.category}</span>
            <Link href={`/tin-tuc/${featuredArticle.slug}`}>
                <h2 className="mt-2 text-2xl font-extrabold leading-8 text-[var(--ink)] transition-colors hover:text-[var(--brand)]">{featuredArticle.title}</h2>
            </Link>
            <p className="mt-3 text-[14px] leading-6 text-[var(--ink-muted)]">{featuredArticle.excerpt}</p>
            <Link href={`/tin-tuc/${featuredArticle.slug}`} className="mt-6 inline-flex min-h-10 items-center gap-1.5 text-[14px] font-bold text-[var(--brand)] hover:text-[var(--brand-hover)]">
              Đọc bài viết
              <ArrowRight size={17} weight="bold" />
            </Link>
          </div>
        </article>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {otherArticles.map((article) => (
            <article key={article.slug} className="group overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)]">
              <Link href={`/tin-tuc/${article.slug}`} className="relative block aspect-[16/9] overflow-hidden bg-[var(--surface-muted)]" aria-label={article.title}>
                <Image src={article.image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-500 motion-reduce:transition-none group-hover:scale-[1.03]" />
              </Link>
              <div className="p-5">
                <div className="flex items-center gap-2 text-[12px] font-semibold text-[var(--ink-muted)]"><CalendarBlank size={15} weight="bold" />{article.date}</div>
                <span className="mt-4 block text-[12px] font-bold text-[var(--brand)]">{article.category}</span>
                <Link href={`/tin-tuc/${article.slug}`}>
                   <h3 className="mt-2 text-[19px] font-extrabold leading-7 text-[var(--ink)] transition-colors hover:text-[var(--brand)]">{article.title}</h3>
                </Link>
                <p className="mt-3 line-clamp-2 text-[13px] leading-6 text-[var(--ink-muted)]">{article.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
