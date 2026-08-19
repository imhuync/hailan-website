import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Certificate,
  Clock,
  EnvelopeSimple,
  FacebookLogo,
  Heart,
  MapPin,
  PhoneCall,
  SealCheck,
  ShieldCheck,
  Truck,
  Users,
  Wrench,
} from "@phosphor-icons/react/dist/ssr";
import { PageIntro } from "@/components/page-intro";
import { getSiteContent } from "@/lib/content-repository";

export const metadata: Metadata = {
  title: "Về Điện Máy Hải Lan",
  description: "Tìm hiểu về cách Hải Lan tư vấn, giao lắp và hỗ trợ các thiết bị điện máy chính hãng.",
};

export const dynamic = "force-dynamic";

const values = [
  {
    icon: ShieldCheck,
    title: "Thông tin rõ ràng",
    description: "Đối chiếu model, thông số, tình trạng và điều kiện bảo hành trước khi chốt đơn.",
  },
  {
    icon: Wrench,
    title: "Lắp đặt theo thực tế",
    description: "Trao đổi điều kiện tại nhà để sắp xếp giao nhận và kỹ thuật phù hợp.",
  },
  {
    icon: Truck,
    title: "Một đầu mối hỗ trợ",
    description: "Từ lúc chọn máy đến khi nhận hàng, khách hàng có nơi để hỏi lại khi cần.",
  },
  {
    icon: Users,
    title: "Tư vấn theo nhu cầu",
    description: "Ưu tiên không gian, thói quen sử dụng và ngân sách thay vì đưa ra lựa chọn chung chung.",
  },
];

const audiences = [
  {
    title: "Gia đình trẻ",
    description: "Các thiết bị giúp việc nhà đơn giản hơn và dễ cân đối trong ngân sách ban đầu.",
    image: "/images/combo_studio.jpg",
  },
  {
    title: "Căn hộ & nhà phố",
    description: "Chọn cấu hình phù hợp diện tích, thẩm mỹ và nhu cầu sử dụng dài hạn.",
    image: "/images/figma_hero.jpg",
  },
  {
    title: "Doanh nghiệp & dự án",
    description: "Danh sách thiết bị đồng bộ để trao đổi về số lượng, điều kiện lắp đặt và tiến độ.",
    image: "/images/hailan-warehouse-editorial.png",
  },
];

export default function AboutPage() {
  const siteContent = getSiteContent();
  const awards = siteContent.awards || [];
  const gratitude = siteContent.gratitude;
  const contact = siteContent.settings;
  const gratitudeIcons = [ShieldCheck, SealCheck, Heart];

  return (
    <>
      <PageIntro
        title={<>Tổng kho phân phối Điện Máy Hải Lan.</>}
        description="Tổng kho điện máy chính hãng giá xuất kho tại Nghệ An. Tư vấn tận tâm, giao hàng nhanh chóng và lắp đặt chuyên nghiệp."
        image="/images/hailan-building-real.jpg"
        imageAlt="Nhà phân phối Điện Máy Hải Lan - Trụ sở và tổng kho Nghệ An"
      >
        <Link href="/lien-he" className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--brand)] px-4 text-[14px] font-bold text-white transition-colors hover:bg-[var(--brand-hover)]">
          Trao đổi nhu cầu
          <ArrowRight size={17} weight="bold" />
        </Link>
      </PageIntro>

      <section className="shell grid gap-8 py-14 md:py-16 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius)] bg-[var(--surface-muted)] lg:col-span-5">
          <Image src="/images/hailan-installation-editorial.png" alt="Kỹ thuật viên hỗ trợ lắp đặt thiết bị" fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
        </div>
        <div className="lg:col-span-7">
          <h2 className="text-2xl font-extrabold text-[var(--ink)] sm:text-3xl">Từ tư vấn đến khi máy được bàn giao</h2>
          <div className="mt-5 max-w-2xl space-y-4 text-[14px] leading-7 text-[var(--ink-muted)]">
            <p>Hải Lan bắt đầu bằng những thông tin có ảnh hưởng trực tiếp đến lựa chọn: diện tích, số người dùng, thiết bị đang có và khoảng ngân sách.</p>
            <p>Sau khi thống nhất model, các thông tin về tồn kho, giao nhận, lắp đặt và bảo hành được trao đổi để khách hàng chủ động hơn khi quyết định.</p>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--line)] bg-white py-14 md:py-16" aria-labelledby="awards-heading">
        <div className="shell">
          <div className="max-w-2xl">
            <h2 id="awards-heading" className="text-2xl font-extrabold text-[var(--ink)] sm:text-3xl">
              Đối tác và chứng nhận
            </h2>
            <p className="mt-2.5 text-[14px] leading-6 text-[var(--ink-muted)]">
              Những ghi nhận trong quá trình phân phối và phục vụ khách hàng của Hải Lan.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
            {awards.map((award) => (
              <div
                key={award.id}
                className="group flex flex-col rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] p-3 transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-[0_5px_14px_rgba(23,105,194,0.10)]"
              >
                <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[var(--radius-sm)] bg-[var(--surface-muted)] p-3 text-center">
                  {award.image ? (
                    <Image
                      src={award.image}
                      alt={award.title}
                      fill
                      sizes="(max-width: 768px) 50vw, 16vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-1.5 text-[var(--brand)]">
                      <div className="flex size-9 items-center justify-center rounded-[var(--radius)] bg-[var(--brand-soft)]">
                        <Certificate size={22} weight="fill" />
                      </div>
                      <span className="text-[10px] font-black text-[var(--brand)]">
                        {award.brand}
                      </span>
                      <span className="text-[9px] font-semibold text-[var(--ink-muted)]">Chứng nhận</span>
                    </div>
                  )}
                </div>

                <div className="mt-2.5 w-full text-center">
                  <span className="block text-[10px] font-extrabold text-[var(--brand)]">
                    {award.brand}
                  </span>
                  <h3 className="mt-0.5 line-clamp-2 text-[12px] font-bold leading-snug text-[var(--ink)]">
                    {award.title}
                  </h3>
                  <span className="mt-1 block text-[11px] text-[var(--ink-muted)]">{award.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--surface-muted)] py-14 md:py-16" aria-labelledby="values-heading">
        <div className="shell">
          <div className="max-w-2xl">
            <h2 id="values-heading" className="text-2xl font-extrabold text-[var(--ink)]">Cách Hải Lan hỗ trợ khách hàng</h2>
            <p className="mt-2 text-[14px] leading-6 text-[var(--ink-muted)]">Một số nguyên tắc để quá trình tìm hiểu và chốt thiết bị bớt rời rạc.</p>
          </div>
          <div className="mt-8 grid divide-y divide-[var(--line-strong)] border-y border-[var(--line-strong)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="p-5 first:pl-0 sm:first:pl-5 lg:first:pl-0">
                  <Icon size={25} weight="fill" className="text-[var(--brand)]" />
                  <h3 className="mt-4 text-[16px] font-extrabold text-[var(--ink)]">{value.title}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-[var(--ink-muted)]">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="shell py-14 md:py-16" aria-labelledby="audience-heading">
        <div className="mb-8 max-w-2xl">
          <h2 id="audience-heading" className="text-2xl font-extrabold text-[var(--ink)]">Nhu cầu Hải Lan thường gặp</h2>
          <p className="mt-2 text-[14px] leading-6 text-[var(--ink-muted)]">Mỗi bối cảnh cần một danh sách thiết bị và cách chuẩn bị khác nhau.</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-12">
          {audiences.map((audience, index) => (
            <article key={audience.title} className={`group overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] ${index === 0 ? "lg:col-span-6" : "lg:col-span-3"}`}>
              <div className={`relative overflow-hidden bg-[var(--surface-muted)] ${index === 0 ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
                <Image src={audience.image} alt={audience.title} fill sizes={index === 0 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 100vw, 25vw"} className="object-cover transition-transform duration-500 motion-reduce:transition-none group-hover:scale-[1.03]" />
              </div>
              <div className="p-5">
                <h3 className="text-[17px] font-extrabold text-[var(--ink)]">{audience.title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-[var(--ink-muted)]">{audience.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Cảm ơn quý khách đã tin tưởng & đồng hành */}
      <section className="border-t border-[var(--line)] bg-[var(--page)] py-14 md:py-18" aria-labelledby="gratitude-heading">
        <div className="shell">
          <div>
            <div className="max-w-3xl">
              <span className="inline-block border-l-2 border-[var(--brand)] pl-3 text-[12px] font-extrabold text-[var(--brand)]">
                Tri ân khách hàng
              </span>
              <h2 id="gratitude-heading" className="mt-3 text-2xl font-black text-[var(--ink)] sm:text-3xl lg:text-4xl">
                {gratitude.title}
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-[var(--ink-muted)] sm:text-[16px]">
                {gratitude.description}
              </p>
            </div>

            <div className="mt-8 grid divide-y divide-[var(--line-strong)] border-y border-[var(--line-strong)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {gratitude.pillars.map((pillar, index) => {
                const Icon = gratitudeIcons[index] ?? ShieldCheck;
                return (
                  <div key={pillar.title} className="p-5 first:pl-0 sm:px-5 lg:first:pl-0">
                    <div className="flex size-11 items-center justify-center rounded-[var(--radius)] bg-[var(--brand)] text-white">
                      <Icon size={24} weight="fill" />
                    </div>
                    <h3 className="mt-3.5 text-[16px] font-black text-[var(--ink)]">{pillar.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-6 text-[var(--ink-muted)]">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Ý kiến đóng góp của quý khách */}
            <div className="mt-10 rounded-[var(--radius)] border border-[var(--brand)]/20 bg-[var(--brand-soft)] p-6 sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h3 className="text-xl font-extrabold text-[var(--brand-deep)]">
                    Ý kiến đóng góp của quý khách
                  </h3>
                  <p className="mt-1.5 max-w-xl text-[14px] leading-6 text-[var(--ink-muted)]">
                    Để phục vụ quý khách ngày càng tốt hơn, chúng tôi luôn lắng nghe mọi góp ý. Hãy liên hệ với chúng tôi qua:
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                     href={`mailto:${contact.email}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] bg-white px-4 text-[13px] font-bold text-[var(--ink)] shadow-xs transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
                  >
                    <EnvelopeSimple size={18} weight="fill" className="text-[var(--brand)]" />
                     <span>{contact.email}</span>
                  </a>

                  <a
                     href={contact.hotlineTel}
                     className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--price)] px-4 text-[14px] font-black text-white shadow-xs transition-opacity hover:opacity-95"
                  >
                    <PhoneCall size={18} weight="fill" />
                     <span>{contact.hotline}</span>
                  </a>

                  <a
                     href={contact.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] bg-[#1877f2] px-4 text-[13px] font-bold text-white shadow-xs transition-opacity hover:opacity-95"
                  >
                    <FacebookLogo size={18} weight="fill" />
                    <span>Facebook Điện Máy Hải Lan</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Showroom & Bản đồ / Ghé Hải Lan tại TP. Vinh */}
      <section className="border-t border-[var(--line)] bg-[var(--surface-muted)] py-14 md:py-18" aria-labelledby="location-heading">
        <div className="shell">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-block border-l-2 border-[var(--brand)] pl-3 text-[12px] font-extrabold text-[var(--brand)]">
                Xem hàng trực tiếp
              </span>
              <h2 id="location-heading" className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
                Ghé Hải Lan tại TP. Vinh
              </h2>
            </div>
            <a
               href={contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[var(--brand)] transition-colors hover:text-[var(--brand-hover)]"
            >
              <span>Mở trên Google Maps</span>
              <ArrowRight size={16} weight="bold" />
            </a>
          </div>

          <div className="mt-8 overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-white shadow-xs lg:grid lg:grid-cols-12">
            {/* Left Column */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
              <div>
                <div className="flex items-center gap-3">
                  <div className="relative flex h-10 w-auto items-center justify-center">
                    <Image
                      src="/images/hailan-brand-logo.png"
                      alt="Logo Điện Máy Hải Lan"
                      width={60}
                      height={31}
                      className="h-9 w-auto object-contain"
                    />
                  </div>
                  <span className="rounded-md bg-[var(--brand-soft)] px-2.5 py-1 text-[11px] font-extrabold text-[var(--brand)]">
                    Showroom & Tổng kho
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-extrabold leading-snug text-[var(--ink)] sm:text-2xl">
                  128 Thăng Long,
                  <br />
                  Nghi Kim, TP. Vinh, Nghệ An
                </h3>

                <p className="mt-3 text-[14px] leading-6 text-[var(--ink-muted)]">
                  Ghé xem thiết bị trực tiếp hoặc gọi trước để kiểm tra model và tình trạng hàng trong kho bạn đang quan tâm.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--line)] pt-6">
                  <div className="flex items-start gap-2.5">
                    <Clock size={20} weight="fill" className="mt-0.5 shrink-0 text-[var(--brand)]" />
                    <div>
                      <span className="block text-[11px] font-bold text-[var(--ink-muted)]">Giờ mở cửa</span>
                      <strong className="mt-0.5 block text-[13px] font-extrabold text-[var(--ink)]">Thứ 2 – Thứ 7</strong>
                      <span className="text-[12px] text-[var(--ink-muted)]">8:00 – 17:30</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                     <PhoneCall size={20} weight="fill" className="mt-0.5 shrink-0 text-[var(--price)]" />
                    <div>
                      <span className="block text-[11px] font-bold text-[var(--ink-muted)]">Tư vấn trước khi đến</span>
                      <a
                         href={contact.hotlineTel}
                         className="mt-0.5 block text-[14px] font-black text-[var(--price)] hover:underline"
                      >
                         {contact.hotline}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                   href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--brand)] px-5 text-[14px] font-extrabold text-white transition-all hover:bg-[var(--brand-hover)] active:translate-y-px"
                >
                  <MapPin size={17} weight="fill" />
                  <span>Chỉ đường đến showroom</span>
                </a>
                <a
                   href={contact.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                   className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[#0068ff] px-4 text-[14px] font-extrabold text-white transition-all hover:bg-[#0055d4] active:translate-y-px"
                >
                  <span>Chat Zalo</span>
                </a>
              </div>
            </div>

            {/* Right Column: Google Maps Embed */}
            <div className="relative min-h-[320px] bg-[var(--surface-muted)] lg:col-span-7 lg:min-h-[440px]">
              <iframe
                title="Bản đồ chỉ đường đến Showroom Điện máy Hải Lan 128 Thăng Long TP Vinh"
                src="https://maps.google.com/maps?q=128%20Th%C4%83ng%20Long,%20Nghi%20Kim,%20TP.%20Vinh,%20Ngh%E1%BB%87%20An&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--brand)] py-10 text-white">
        <div className="shell flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-white">Bắt đầu từ nhu cầu của bạn</h2>
            <p className="mt-2 text-[14px] text-white/90">Trao đổi trực tiếp để chọn nhóm sản phẩm và model cần xem trước.</p>
          </div>
          <Link
            href="/san-pham"
             className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--promo)] px-6 text-[15px] font-extrabold text-[var(--promo-ink)] shadow-sm transition-all hover:bg-[var(--promo-hover)] active:translate-y-px"
          >
            Xem sản phẩm
          </Link>
        </div>
      </section>
    </>
  );
}
