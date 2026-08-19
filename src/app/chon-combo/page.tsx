import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, PhoneCall } from "@phosphor-icons/react/dist/ssr";
import { PageIntro } from "@/components/page-intro";
import { ComboProcessSection } from "@/components/combo-process-section";
import { getSiteContent } from "@/lib/content-repository";

export const metadata: Metadata = {
  title: "Gói giải pháp Combo Điện Máy Trọn Gói",
  description: "Chọn combo thiết bị điện máy theo không gian sống, nhu cầu và ngân sách tại Hải Lan.",
};

export default function ComboPage() {
  const { combos, settings } = getSiteContent();

  return (
    <>
      <PageIntro
        title={<>Chọn combo theo không gian sống.</>}
        description="Một đầu mối để lên danh sách thiết bị, kiểm tra dự toán và sắp xếp giao lắp theo nhu cầu của bạn."
        image="/images/combo_studio.jpg"
        imageAlt="Không gian căn hộ studio với thiết bị điện máy"
      >
        <Link
          href="/lien-he"
          className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--brand)] px-4 text-[14px] font-bold text-white transition-colors hover:bg-[var(--brand-hover)]"
        >
          Nhận tư vấn combo
          <ArrowRight size={17} weight="bold" />
        </Link>
      </PageIntro>

      <ComboProcessSection />

      <section className="shell py-14 md:py-16" aria-labelledby="combo-list-heading">
        <div className="mb-8 max-w-2xl">
          <h2 id="combo-list-heading" className="text-2xl font-extrabold text-[var(--ink)]">Gói theo nhu cầu sử dụng</h2>
          <p className="mt-2 text-[14px] leading-6 text-[var(--ink-muted)]">Các gói là điểm bắt đầu để trao đổi danh sách máy, khả năng giao lắp và mức đầu tư phù hợp.</p>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          {combos.map((combo, index) => {
            const featured = combo.isPopular || index === 0;
            return (
              <article
                key={combo.id}
                className={`overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] ${
                  featured ? "lg:col-span-7 lg:row-span-2" : "lg:col-span-5"
                }`}
              >
                <div className={`grid h-full ${featured ? "lg:grid-rows-[minmax(260px,1fr)_auto]" : "sm:grid-cols-[200px_minmax(0,1fr)]"}`}>
                  <div className={`relative overflow-hidden bg-[var(--surface-muted)] ${featured ? "min-h-[280px]" : "min-h-[220px]"}`}>
                    <Image
                      src={combo.image}
                      alt={combo.title}
                      fill
                      sizes={featured ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 42vw"}
                      className="object-cover"
                    />
                    <span className="absolute left-4 top-4 rounded-[var(--radius-sm)] bg-[var(--brand)] px-2.5 py-1 text-[11px] font-bold text-white">
                      {featured ? "Gói được quan tâm" : "Tư vấn theo nhu cầu"}
                    </span>
                  </div>
                  <div className="flex flex-col p-5 sm:p-6">
                    <h3 className="text-xl font-extrabold text-[var(--ink)]">{combo.title}</h3>
                     <p className="mt-2 text-[13px] leading-6 text-[var(--ink-muted)]">{combo.targetAudience}</p>
                     <ul className="mt-5 space-y-3 border-y border-[var(--line)] py-5">
                       {combo.items.map((item) => (
                         <li key={item} className="flex items-start gap-2.5">
                           <CheckCircle size={18} weight="fill" className="mt-0.5 shrink-0 text-[var(--brand)]" />
                           <span>
                             <strong className="block text-[13px] text-[var(--ink)]">{item}</strong>
                           </span>
                         </li>
                       ))}
                     </ul>
                     <p className="mt-4 text-[13px] leading-6 text-[var(--ink-muted)]">{combo.description}</p>
                    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <span className="block text-[12px] font-bold text-[var(--ink-muted)]">Dự toán trọn gói</span>
                        <strong className="mt-1 block text-[18px] text-[var(--brand)]">{combo.priceEstimate}</strong>
                      </div>
                      <Link
                        href={`/lien-he?product=${encodeURIComponent(combo.title)}`}
                        className="inline-flex min-h-10 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--line-strong)] px-3.5 text-[13px] font-bold text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
                      >
                        Tư vấn gói này
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-[var(--brand)] py-10 text-white">
        <div className="shell flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-white">Cần người cùng bạn chốt danh sách máy?</h2>
            <p className="mt-2 max-w-2xl text-[14px] leading-6 text-white/90">Gọi để trao đổi về diện tích, số người dùng và những thiết bị bạn đã có.</p>
          </div>
          <a
             href={settings.hotlineTel}
             className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2.5 rounded-[var(--radius-sm)] bg-[var(--promo)] px-6 text-[15px] font-extrabold text-[var(--promo-ink)] shadow-sm transition-all hover:bg-[var(--promo-hover)] active:translate-y-px"
          >
             <PhoneCall size={20} weight="fill" className="text-[var(--promo-ink)]" />
             <span>Gọi {settings.hotline}</span>
          </a>
        </div>
      </section>
    </>
  );
}
