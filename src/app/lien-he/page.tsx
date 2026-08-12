import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "Liên hệ & báo giá", description: "Gửi yêu cầu tư vấn kỹ thuật hoặc báo giá sản phẩm." };

export default async function Page({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const { product = "" } = await searchParams;
  return <>
    <PageIntro
      eyebrow="Liên hệ"
      title={<>Cho chúng tôi biết<br />bạn đang cần gì.</>}
      description="Chia sẻ nhu cầu để Hải Lan tư vấn sản phẩm phù hợp hơn."
      image="/images/hailan-showroom-editorial.png"
      imageAlt="Tư vấn viên trao đổi với khách hàng tại showroom điện máy"
      imagePosition="72% center"
    />
    <section className="contact-grid shell">
      <div className="contact-form-wrap"><div className="contact-section-heading"><h2>Gửi thông tin</h2><p>Điền các thông tin bạn đã có. Những phần còn lại có thể trao đổi sau.</p></div><ContactForm product={product} /></div>
      <aside className="contact-aside"><h2>Kênh trực tiếp</h2><a href="tel:02873000000"><span>Hotline mua hàng</span><strong>028 7300 0000</strong></a><a href="mailto:hello@hailan.vn"><span>Email</span><strong>hello@hailan.vn</strong></a><div><span>Phản hồi</span><strong>Theo tình trạng yêu cầu</strong></div><p>Hotline và email là dữ liệu mẫu, cần được xác nhận trước khi xuất bản.</p></aside>
    </section>
  </>;
}
