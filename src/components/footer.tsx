import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return <footer className="site-footer"><div className="footer-grid shell">
    <div className="footer-brand"><div className="brand"><span className="brand-symbol"><Image src="/hailan-logo.png" alt="" width={56} height={37} /></span><span>HẢI LAN<small>ĐIỆN MÁY GIA ĐÌNH</small></span></div><p>Máy lạnh, tivi, tủ lạnh, máy giặt và đồ gia dụng với thông tin rõ ràng, dễ chọn mua.</p></div>
    <div><h2>Khám phá</h2><Link href="/san-pham">Tất cả sản phẩm</Link><Link href="/san-pham?sort=best">Sản phẩm bán chạy</Link><Link href="/gioi-thieu">Về Hải Lan</Link></div>
    <div><h2>Hỗ trợ</h2><Link href="/lien-he">Gửi yêu cầu</Link><Link href="/chinh-sach/bao-hanh">Chính sách bảo hành</Link><Link href="/chinh-sach/giao-hang">Giao hàng</Link></div>
    <div><h2>Liên hệ</h2><a href="tel:02873000000">028 7300 0000</a><a href="mailto:hello@hailan.vn">hello@hailan.vn</a><span>Thứ Hai - Thứ Bảy, 8:00 - 17:30</span></div>
  </div><div className="footer-bottom shell"><span>© 2026 Hải Lan. Thông tin liên hệ cần được xác nhận trước khi xuất bản.</span><Link href="/quan-tri">Quản trị catalog</Link></div></footer>;
}
