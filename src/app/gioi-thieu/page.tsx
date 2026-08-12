import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowIcon, CheckIcon } from "@/components/icons";
import { PageIntro } from "@/components/page-intro";

export const metadata:Metadata={title:"Giới thiệu",description:"Điện Máy Hải Lan giúp gia đình chọn sản phẩm phù hợp với nhu cầu và ngân sách."};

export default function Page() { return <>
  <PageIntro
    eyebrow="Về Hải Lan"
    title={<>Rõ sản phẩm.<br />Dễ chọn mua.</>}
    description="Hải Lan giúp gia đình nhanh chóng tìm đúng thiết bị cho không gian sống."
    image="/images/hailan-showroom-editorial.png"
    imageAlt="Tư vấn viên Hải Lan trao đổi với khách hàng tại showroom"
    imagePosition="72% center"
  />
  <section className="about-feature shell">
    <div className="about-feature-media"><Image src="/images/hailan-home-hero.png" alt="Không gian sống hiện đại với thiết bị điện máy" fill sizes="(max-width: 760px) 100vw, 50vw" /></div>
    <article><h2>Bắt đầu từ nhu cầu thực tế.</h2><p>Diện tích phòng, số người sử dụng, thói quen sinh hoạt và ngân sách là những thông tin quan trọng trước khi chọn sản phẩm.</p><ul className="assurance-list"><li><CheckIcon />Thông số rõ ràng, dễ so sánh</li><li><CheckIcon />Tình trạng hàng được cập nhật</li><li><CheckIcon />Tư vấn theo nhu cầu và không gian</li></ul></article>
  </section>
  <section className="principles shell"><article><h2>Thông tin dễ hiểu</h2><p>Công suất, dung tích và tiện ích được trình bày rõ ràng.</p></article><article><h2>Mua sắm ít bước</h2><p>Tìm kiếm và bộ lọc giúp quay lại đúng sản phẩm đang quan tâm.</p></article><article><h2>Luôn có người hỗ trợ</h2><p>Đội ngũ Hải Lan đồng hành từ lúc chọn máy đến giao nhận và lắp đặt.</p></article></section>
  <div className="center-cta shell"><h2>Cần tư vấn chọn một sản phẩm?</h2><Link className="button button-dark" href="/lien-he">Gửi yêu cầu <ArrowIcon /></Link></div>
</>; }
