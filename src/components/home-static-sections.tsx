import Link from "next/link";
import { ArrowIcon, CheckIcon } from "./icons";

const processSteps = [
  ["01", "Nói rõ nhu cầu", "Cho biết diện tích, số người dùng và khoảng ngân sách."],
  ["02", "Đối chiếu sản phẩm", "Xem thông số, tình trạng hàng và các khoản có thể phát sinh."],
  ["03", "Kiểm tra khi nhận", "Đối chiếu đúng model, phụ kiện và tình trạng bên ngoài."],
  ["04", "Hẹn giao, lắp", "Chốt khung giờ phù hợp và xác nhận điều kiện tại vị trí lắp."],
];

export function BuyingProcess() {
  return (
    <section className="home-section shell" aria-labelledby="process-title">
      <div className="home-heading home-heading-wide">
        <div><span>Quy trình mua hàng</span><h2 id="process-title">Biết trước từng bước, dễ chủ động hơn.</h2></div>
        <p>Thông tin cần chốt được đặt đúng thời điểm, từ lúc tư vấn đến khi bàn giao.</p>
      </div>
      <ol className="buying-process">
        {processSteps.map(([number, title, text]) => <li key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}
      </ol>
    </section>
  );
}

export function ShowroomSection() {
  const mapQuery = "128 Thăng Long, Nghi Kim, Vinh, Nghệ An";
  const encodedQuery = encodeURIComponent(mapQuery);

  return (
    <section className="home-section showroom-section shell" aria-labelledby="showroom-title">
      <div className="home-heading showroom-heading">
        <div><span>Xem hàng trực tiếp</span><h2 id="showroom-title">Ghé Hải Lan tại TP. Vinh.</h2></div>
        <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`} target="_blank" rel="noreferrer">Mở chỉ đường <ArrowIcon /></a>
      </div>
      <div className="showroom-panel">
        <div className="showroom-copy">
          <span className="showroom-mark" aria-hidden="true">HL</span>
          <small>Showroom Hải Lan</small>
          <h3>128 Thăng Long,<br />Nghi Kim, TP. Vinh, Nghệ An</h3>
          <p>Ghé xem thiết bị trực tiếp hoặc gọi trước để kiểm tra model bạn đang quan tâm.</p>
          <dl><div><dt>Giờ mở cửa</dt><dd>Thứ Hai đến Thứ Bảy<br />8:00 đến 17:30</dd></div><div><dt>Tư vấn trước khi đến</dt><dd><a href="tel:02873000000">028 7300 0000</a></dd></div></dl>
          <a className="button button-primary" href={`https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`} target="_blank" rel="noreferrer">Chỉ đường đến showroom <ArrowIcon /></a>
        </div>
        <iframe className="showroom-map" title="Bản đồ đến showroom Hải Lan tại TP. Vinh" src={`https://www.google.com/maps?q=${encodedQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </section>
  );
}

export function AftercareSection() {
  return (
    <section className="aftercare-section">
      <div className="aftercare-inner shell">
        <div className="aftercare-copy"><span>Sau khi nhận máy</span><h2>Giữ đúng thông tin, lần hỗ trợ sau sẽ nhanh hơn.</h2><p>Chụp lại tem model, phiếu bảo hành và ngày lắp đặt. Đây là ba dữ liệu hữu ích nhất khi cần kiểm tra hoặc bảo trì.</p><Link className="button aftercare-button" href="/chinh-sach/bao-hanh">Xem chính sách bảo hành <ArrowIcon /></Link></div>
        <ul className="aftercare-list">
          <li><span>01</span><CheckIcon /><div><strong>Tem model</strong><small>Giữ ảnh rõ mã máy và số serial.</small></div></li>
          <li><span>02</span><CheckIcon /><div><strong>Phiếu bảo hành</strong><small>Lưu cùng hóa đơn hoặc xác nhận mua hàng.</small></div></li>
          <li><span>03</span><CheckIcon /><div><strong>Ngày lắp đặt</strong><small>Ghi lại để tiện theo dõi lịch vệ sinh.</small></div></li>
        </ul>
      </div>
    </section>
  );
}
