"use client";

import Link from "next/link";
import { useState } from "react";
import { useCatalog } from "./catalog-provider";
import { ArrowIcon, CheckIcon } from "./icons";
import { ProductVisual } from "./product-visual";

const spaces = [
  { id: "phong-khach", label: "Phòng khách", title: "Cân bằng giữa giải trí, làm mát và chất lượng không khí.", text: "Hãy đo diện tích, khoảng cách xem và vị trí ổ điện trước khi chọn một hoặc nhiều thiết bị.", hint: "Tivi, máy lạnh, loa, quạt, máy lọc không khí", href: "/san-pham" },
  { id: "phong-ngu", label: "Phòng ngủ", title: "Ưu tiên thiết bị vận hành êm, gọn và dễ dùng ban đêm.", text: "Ngoài công suất, nên kiểm tra độ ồn, hẹn giờ, ánh sáng hiển thị và vị trí đặt máy.", hint: "Máy lạnh, quạt DC, tivi, máy lọc không khí", href: "/san-pham" },
  { id: "gian-bep", label: "Gian bếp", title: "Chọn thiết bị vừa mặt bàn và dễ làm sạch sau mỗi lần dùng.", text: "Đo sẵn chiều rộng, chiều sâu; kiểm tra nguồn điện và khoảng thoát nhiệt trước khi quyết định.", hint: "Bếp từ, lò vi sóng, máy lọc nước", href: "/danh-muc/gia-dung" },
  { id: "goc-lam-viec", label: "Góc làm việc", title: "Thiết bị gọn, vận hành yên tĩnh và kết nối thuận tiện.", text: "Không gian làm việc thường dùng thiết bị nhiều giờ, vì vậy mức tiêu thụ điện, độ ồn và kích thước nên được xem trước.", hint: "Quạt tuần hoàn, máy lọc không khí, loa", href: "/san-pham" },
];

const buyingGuides = [
  { id: "tong-quan", label: "Tổng quan", title: "Mỗi nhóm thiết bị có một tiêu chí cần ưu tiên khác nhau.", text: "Bắt đầu từ không gian, số người dùng và tần suất sử dụng. Sau đó mới đối chiếu công suất, kích thước, tiện ích và chi phí vận hành.", href: "/danh-muc", link: "Xem toàn bộ ngành hàng" },
  { id: "may-lanh", label: "Máy lạnh", title: "Xem diện tích trước, rồi mới so tiện ích.", text: "Công suất quá thấp làm máy chạy lâu; quá cao dễ tăng chi phí đầu tư. Hướng nắng và số người dùng cũng ảnh hưởng lựa chọn.", href: "/danh-muc/may-lanh", link: "Xem nhóm máy lạnh" },
  { id: "tu-lanh", label: "Tủ lạnh", title: "Dung tích hữu dụng quan trọng hơn kích thước bên ngoài.", text: "Hãy tính số người, thói quen trữ đông và khoảng mở cửa. Đừng quên đo lối vận chuyển vào bếp.", href: "/danh-muc/tu-lanh", link: "Xem nhóm tủ lạnh" },
  { id: "may-giat", label: "Máy giặt", title: "Khối lượng giặt nên theo một mẻ đồ thực tế.", text: "Gia đình giặt chăn hoặc đồ dày cần thêm dư địa. Vị trí cấp nước, thoát nước và chiều mở cửa cũng cần kiểm tra.", href: "/danh-muc/may-giat", link: "Xem nhóm máy giặt" },
  { id: "tivi", label: "Tivi", title: "Khoảng cách ngồi quyết định kích thước màn hình dễ xem.", text: "Sau kích thước, hãy so độ phân giải, cổng kết nối và hệ điều hành theo nội dung gia đình thường dùng.", href: "/danh-muc/tivi", link: "Xem nhóm tivi" },
  { id: "may-loc-nuoc", label: "Máy lọc nước", title: "Chọn công nghệ lọc theo nguồn nước và số người dùng.", text: "Kiểm tra công suất lọc, dung tích bình, chi phí thay lõi và vị trí cấp thoát nước trước khi lắp.", href: "/danh-muc/may-loc-nuoc", link: "Xem nhóm máy lọc nước" },
  { id: "gia-dung", label: "Gia dụng", title: "Kích thước, nguồn điện và tần suất dùng quyết định lựa chọn.", text: "Với bếp, lò và đồ gia dụng, hãy đo vị trí đặt máy và ưu tiên tính năng thực sự dùng mỗi ngày.", href: "/danh-muc/gia-dung", link: "Xem nhóm gia dụng" },
];

const scheduleOptions = [
  { id: "weekday", label: "Ngày thường", note: "Thứ Hai đến Thứ Sáu" },
  { id: "saturday", label: "Thứ Bảy", note: "Phù hợp gia đình bận trong tuần" },
  { id: "confirm", label: "Chưa chắc lịch", note: "Để Hải Lan gọi xác nhận" },
];

const faqs = [
  ["Tôi có được kiểm tra sản phẩm khi nhận không?", "Bạn nên đối chiếu model, phụ kiện, số lượng và tình trạng bên ngoài trước khi xác nhận nhận hàng."],
  ["Lịch lắp đặt được xác nhận như thế nào?", "Khung giờ phụ thuộc khu vực, tình trạng hàng và điều kiện tại vị trí lắp. Tư vấn viên sẽ xác nhận lại trước khi hẹn."],
  ["Cần báo giá nhiều thiết bị thì gửi thông tin gì?", "Một danh sách gồm nhóm máy, số lượng, địa điểm giao và thời gian mong muốn sẽ giúp việc kiểm tra nhanh hơn."],
];

export function SpaceFinder() {
  const [selected, setSelected] = useState(spaces[0].id);
  const current = spaces.find((item) => item.id === selected) ?? spaces[0];

  return (
    <section className="home-section space-finder shell" aria-labelledby="space-finder-title">
      <div className="space-finder-intro"><span className="home-kicker">Chọn theo không gian</span><h2 id="space-finder-title">Bắt đầu từ căn phòng bạn đang dùng.</h2><p>Chọn khu vực cần trang bị. Phần gợi ý tập trung vào tiêu chí cần xem, không ép bạn vào một model cụ thể.</p></div>
      <div className="space-finder-tool">
        <p>Thiết bị dành cho đâu?</p>
        <div className="segmented-control" role="tablist" aria-label="Chọn không gian">
          {spaces.map((item) => <button type="button" key={item.id} id={`space-tab-${item.id}`} role="tab" aria-selected={selected === item.id} aria-controls="space-result" onClick={() => setSelected(item.id)}>{item.label}</button>)}
        </div>
        <div className="space-result" id="space-result" role="tabpanel" aria-labelledby={`space-tab-${current.id}`}>
          <span>Gợi ý cho {current.label.toLowerCase()}</span><h3>{current.title}</h3><p>{current.text}</p><small>Nhóm nên xem: {current.hint}</small><Link href={current.href}>Xem sản phẩm phù hợp <ArrowIcon /></Link>
        </div>
      </div>
    </section>
  );
}

export function QuickCompare() {
  const { products } = useCatalog();
  const comparedProducts = products
    .filter((item) => item.isBestSeller)
    .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99))
    .filter((item, index, items) => items.findIndex((candidate) => candidate.category === item.category) === index)
    .slice(0, 3);

  const getHighlights = (attributes: Record<string, string>) => Object.entries(attributes).slice(0, 2).map(([name, value]) => `${name}: ${value}`).join("; ");

  if (comparedProducts.length < 2) return null;

  return (
    <section className="home-section compare-section" aria-labelledby="compare-title">
      <div className="shell">
        <div className="home-heading showroom-heading"><div><span>Khám phá nhiều ngành hàng</span><h2 id="compare-title">Ba lựa chọn nổi bật ở ba nhóm thiết bị.</h2></div><Link href="/san-pham">Xem tất cả sản phẩm <ArrowIcon /></Link></div>
        <div className="compare-scroll" tabIndex={0} aria-label="Bảng thông tin sản phẩm nổi bật, có thể cuộn ngang">
          <table className="compare-table">
            <thead><tr><th scope="col">Sản phẩm</th>{comparedProducts.map((product) => <th scope="col" key={product.id}><Link href={`/san-pham/${product.slug}`}><ProductVisual image={product.image} position={product.imagePosition} /><span>{product.name}</span><strong>{product.priceLabel}</strong></Link></th>)}</tr></thead>
            <tbody>
              <tr><th scope="row">Nhóm thiết bị</th>{comparedProducts.map((product) => <td key={product.id}>{product.categoryLabel}</td>)}</tr>
              <tr><th scope="row">Thông số nổi bật</th>{comparedProducts.map((product) => <td key={product.id}>{getHighlights(product.attributes)}</td>)}</tr>
              <tr><th scope="row">Nhu cầu phù hợp</th>{comparedProducts.map((product) => <td key={product.id}>{product.shortDescription}</td>)}</tr>
              <tr><th scope="row">Tình trạng</th>{comparedProducts.map((product) => <td key={product.id}>{product.availability}</td>)}</tr>
            </tbody>
            <tfoot><tr><th scope="row">Tư vấn</th>{comparedProducts.map((product) => <td key={product.id}><Link className="button button-primary" href={`/lien-he?product=${product.sku}`}>Hỏi về model này</Link></td>)}</tr></tfoot>
          </table>
        </div>
      </div>
    </section>
  );
}

export function BuyingGuide() {
  const [selected, setSelected] = useState(buyingGuides[0].id);
  const current = buyingGuides.find((item) => item.id === selected) ?? buyingGuides[0];

  return (
    <section className="home-section buying-guide shell" aria-labelledby="buying-guide-title">
      <div className="buying-guide-copy"><span className="home-kicker">Đọc thông số đúng cách</span><h2 id="buying-guide-title">Mỗi nhóm máy có một điều cần xem trước.</h2><p>Chọn nhóm sản phẩm để biết thông số nào nên được ưu tiên ngay từ đầu.</p><div className="guide-tabs" role="tablist" aria-label="Chọn nhóm sản phẩm">{buyingGuides.map((item) => <button type="button" key={item.id} id={`guide-tab-${item.id}`} role="tab" aria-selected={selected === item.id} aria-controls="guide-panel" onClick={() => setSelected(item.id)}>{item.label}</button>)}</div></div>
      <div className="buying-guide-panel" id="guide-panel" role="tabpanel" aria-labelledby={`guide-tab-${current.id}`}><span>Điểm nên xem đầu tiên</span><h3>{current.title}</h3><p>{current.text}</p><Link href={current.href}>{current.link} <ArrowIcon /></Link></div>
    </section>
  );
}

export function ScheduleSupport() {
  const [selected, setSelected] = useState(scheduleOptions[0].id);
  const current = scheduleOptions.find((item) => item.id === selected) ?? scheduleOptions[0];

  return (
    <section className="home-section schedule-section shell" aria-labelledby="schedule-title">
      <div className="schedule-tool"><span className="home-kicker">Giao hàng và lắp đặt</span><h2 id="schedule-title">Cho Hải Lan biết thời điểm thuận tiện.</h2><p>Đây là lịch mong muốn. Khung giờ cụ thể sẽ được xác nhận theo khu vực và tình trạng đơn hàng.</p><fieldset><legend>Chọn lịch dự kiến</legend><div className="schedule-options">{scheduleOptions.map((item) => <button type="button" key={item.id} className={selected === item.id ? "is-selected" : undefined} aria-pressed={selected === item.id} onClick={() => setSelected(item.id)}><strong>{item.label}</strong><span>{item.note}</span></button>)}</div></fieldset><div className="schedule-selection"><div><small>Lựa chọn của bạn</small><strong>{current.label}</strong></div><Link className="button button-primary" href={`/lien-he?service=delivery&slot=${current.id}`}>Gửi yêu cầu lịch</Link></div></div>
      <aside className="schedule-assurance"><span>Trước khi kỹ thuật đến</span><h3>Ba việc được xác nhận lại.</h3><ul><li><CheckIcon /><span><strong>Đúng địa chỉ</strong><small>Khu vực giao và vị trí đặt máy.</small></span></li><li><CheckIcon /><span><strong>Đúng điều kiện lắp</strong><small>Nguồn điện, đường ống và lối thao tác.</small></span></li><li><CheckIcon /><span><strong>Đúng thời gian</strong><small>Khung giờ phù hợp cho cả hai bên.</small></span></li></ul></aside>
    </section>
  );
}

export function FaqSupport() {
  return (
    <section className="home-section faq-section shell" aria-labelledby="faq-title">
      <div><div className="home-heading"><div><span>Góc Hải Lan</span><h2 id="faq-title">Những điều nên biết trước khi đặt hàng.</h2></div></div><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></div>
      <aside className="faq-callout"><span>Cần trao đổi ngay?</span><h3>Gọi để nói rõ nhu cầu của bạn.</h3><p>Chuẩn bị diện tích, nhóm máy và khoảng ngân sách để cuộc gọi đi thẳng vào phần cần tư vấn.</p><a className="button button-dark" href="tel:02873000000">028 7300 0000</a></aside>
    </section>
  );
}
