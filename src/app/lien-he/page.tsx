import type { Metadata } from "next";
import {
  ChatCircleDots,
  EnvelopeSimple,
  FacebookLogo,
  PhoneCall,
  TiktokLogo,
} from "@phosphor-icons/react/dist/ssr";
import { ContactForm } from "@/components/contact-form";
import { PageIntro } from "@/components/page-intro";
import { getSiteContent } from "@/lib/content-repository";

export const metadata: Metadata = {
  title: "Liên hệ & báo giá",
  description: "Gửi yêu cầu tư vấn kỹ thuật hoặc báo giá sản phẩm tại Tổng Kho Điện Máy Hải Lan.",
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const { product = "" } = await searchParams;
  const { settings } = getSiteContent();

  return (
    <>
      <PageIntro
        title={<>Cho Hải Lan biết bạn đang cần gì.</>}
        description="Chia sẻ nhu cầu, mã sản phẩm hoặc khoảng ngân sách để đội ngũ tư vấn báo giá xuất kho nhanh nhất."
        image="/images/hailan-showroom-editorial.png"
        imageAlt="Tư vấn tại showroom điện máy Hải Lan"
        imagePosition="72% center"
      />

      <section className="shell grid gap-10 py-14 md:py-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8">
          <div className="border-y border-[var(--line)] py-6 sm:py-8">
            <h2 className="text-2xl font-extrabold text-[var(--ink)]">Gửi thông tin yêu cầu báo giá</h2>
            <p className="mt-2 max-w-xl text-[14px] leading-6 text-[var(--ink-muted)]">Điền những thông tin bạn đã có. Đội ngũ Hải Lan sẽ liên hệ lại ngay trong 15 phút.</p>
             <div className="mt-7"><ContactForm product={product} contact={settings} /></div>
          </div>
        </div>

        <aside className="self-start border-y border-[var(--line)] py-6 lg:col-span-4" aria-labelledby="direct-contact-heading">
          <h2 id="direct-contact-heading" className="text-xl font-extrabold text-[var(--ink)]">Kênh liên hệ trực tiếp</h2>

          <div className="mt-5 space-y-4">
            {/* Hotline */}
            <a href={settings.hotlineTel} className="flex min-h-16 items-start gap-3.5 rounded-[var(--radius)] border border-[var(--line)] bg-white p-3.5 transition-[border-color,box-shadow] hover:border-[var(--brand)] hover:shadow-xs">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius)] bg-[var(--price)]/10 text-[var(--price)]">
                <PhoneCall size={22} weight="fill" />
              </div>
              <span>
                <span className="block text-[12px] font-bold text-[var(--ink-muted)]">Hotline tư vấn (24/7)</span>
                <strong className="mt-0.5 block text-[17px] font-black text-[var(--price)]">{settings.hotline}</strong>
              </span>
            </a>

            {/* Zalo */}
            <a href={settings.zaloUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-16 items-start gap-3.5 rounded-[var(--radius)] border border-[var(--line)] bg-white p-3.5 transition-[border-color,box-shadow] hover:border-[#0068ff] hover:shadow-xs">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius)] bg-[#0068ff]/10 text-[#0068ff]">
                <ChatCircleDots size={22} weight="fill" />
              </div>
              <span>
                <span className="block text-[12px] font-bold text-[var(--ink-muted)]">Zalo báo giá nhanh</span>
                <strong className="mt-0.5 block text-[15px] font-bold text-[#0068ff]">{settings.hotline}</strong>
              </span>
            </a>

            {/* Facebook */}
            <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-16 items-start gap-3.5 rounded-[var(--radius)] border border-[var(--line)] bg-white p-3.5 transition-[border-color,box-shadow] hover:border-[#1877f2] hover:shadow-xs">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius)] bg-[#1877f2]/10 text-[#1877f2]">
                <FacebookLogo size={22} weight="fill" />
              </div>
              <span>
                <span className="block text-[12px] font-bold text-[var(--ink-muted)]">Facebook Fanpage</span>
                <strong className="mt-0.5 block text-[14px] font-bold text-[#1877f2]">Tổng Kho Hải Lan Nghệ An</strong>
              </span>
            </a>

            {/* TikTok */}
            <a href={settings.tiktokUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-16 items-start gap-3.5 rounded-[var(--radius)] border border-[var(--line)] bg-white p-3.5 transition-[border-color,box-shadow] hover:border-black hover:shadow-xs">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius)] bg-black/10 text-black">
                <TiktokLogo size={22} weight="fill" />
              </div>
              <span>
                <span className="block text-[12px] font-bold text-[var(--ink-muted)]">TikTok</span>
                <strong className="mt-0.5 block text-[14px] font-bold text-black">@dienmayhailan</strong>
              </span>
            </a>

            {/* Email */}
            <a href={`mailto:${settings.email}`} className="flex min-h-16 items-start gap-3.5 rounded-[var(--radius)] border border-[var(--line)] bg-white p-3.5 transition-[border-color,box-shadow] hover:border-[var(--brand)] hover:shadow-xs">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-[var(--radius)] bg-[var(--brand-soft)] text-[var(--brand)]">
                <EnvelopeSimple size={22} weight="fill" />
              </div>
              <span>
                <span className="block text-[12px] font-bold text-[var(--ink-muted)]">Email</span>
                <strong className="mt-0.5 block text-[14px] font-bold text-[var(--ink)]">{settings.email}</strong>
              </span>
            </a>
          </div>

          <p className="mt-6 border-t border-[var(--line)] pt-5 text-[13px] leading-6 text-[var(--ink-muted)]">
            Hỗ trợ tư vấn theo diện tích sử dụng, khảo sát công trình tại nhà và báo giá cạnh tranh cho khách hàng tại Nghệ An và các tỉnh thành lân cận.
          </p>
        </aside>
      </section>
    </>
  );
}
