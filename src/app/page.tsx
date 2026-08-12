import Link from "next/link";
import Image from "next/image";
import { ArrowIcon, CheckIcon } from "@/components/icons";
import { FeaturedProducts } from "@/components/featured-products";
import { ApplianceCategories } from "@/components/appliance-categories";
import { BuyingGuide, FaqSupport, QuickCompare, ScheduleSupport, SpaceFinder } from "@/components/home-buying-tools";
import { AftercareSection, BuyingProcess, ShowroomSection } from "@/components/home-static-sections";
import { ComboProblemSolution, ComboProof } from "@/components/home-combo-sections";

const benefits = [
  ["Hàng chính hãng", "Nguồn gốc và bảo hành rõ ràng"],
  ["Tư vấn đúng nhu cầu", "Chọn theo diện tích, dung tích và ngân sách"],
  ["Giao hàng linh hoạt", "Hỗ trợ kiểm tra khi nhận hàng"],
  ["Lắp đặt tận nơi", "Hẹn lịch thuận tiện theo khu vực"],
];

export default function Home() {
  return <>
    <section className="retail-hero shell">
      <div className="hero-main">
        <Image className="hero-image" src="/images/hailan-home-hero.png" alt="Không gian sống hiện đại với máy lạnh, tivi và máy lọc không khí" fill loading="eager" sizes="(max-width: 1000px) 100vw, 75vw" />
        <span className="hero-scrim" aria-hidden="true" />
        <span className="hero-kicker">Điện máy cho mọi gia đình</span>
        <h1>Chọn dễ hơn.<br/>Sống tiện nghi hơn.</h1>
        <p>Điện máy chính hãng, thông số rõ ràng, giá tham khảo và tư vấn tận tình.</p>
        <div className="hero-actions"><Link className="button button-primary" href="/san-pham">Khám phá sản phẩm <ArrowIcon/></Link><a className="button button-ghost" href="tel:02873000000">Gọi 028 7300 0000</a></div>
      </div>
      <div className="hero-promos">
        <Link href="/san-pham?sort=best"><small>SẢN PHẨM BÁN CHẠY</small><strong>Thiết bị sẵn hàng<br/>giao nhanh</strong><span>Xem ngay <ArrowIcon/></span></Link>
        <Link href="/lien-he"><small>HỖ TRỢ MUA SẮM</small><strong>Tư vấn chọn máy<br/>đúng nhu cầu</strong><span>Gửi yêu cầu <ArrowIcon/></span></Link>
      </div>
    </section>

    <section className="benefit-strip shell" aria-label="Cam kết dịch vụ">{benefits.map(([title, text]) => <div key={title}><CheckIcon/><span><strong>{title}</strong><small>{text}</small></span></div>)}</section>

    <section className="retail-section shell"><div className="retail-heading"><div><span>Khám phá nhanh</span><h2>Danh mục nổi bật</h2></div><Link href="/danh-muc">Xem tất cả <ArrowIcon/></Link></div><ApplianceCategories/></section>

    <section className="deal-section" id="uu-dai"><div className="shell"><div className="deal-heading"><div><span>Được quan tâm nhiều</span><h2>Sản phẩm nổi bật</h2></div><Link href="/san-pham?sort=best">Xem tất cả sản phẩm <ArrowIcon/></Link></div><FeaturedProducts/></div></section>

    <SpaceFinder />
    <BuyingGuide />
    <QuickCompare />
    <ComboProblemSolution />
    <BuyingProcess />
    <ScheduleSupport />
    <ComboProof />
    <FaqSupport />
    <ShowroomSection />
    <AftercareSection />
  </>;
}
