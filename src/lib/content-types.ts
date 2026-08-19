export interface SiteSettings {
  brandName: string;
  branchName: string;
  slogan: string;
  hotline: string;
  hotlineRaw: string;
  hotlineTel: string;
  zaloUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
  email: string;
  address: string;
  mapsUrl: string;
  workingHours: string;
  logoUrl: string;
}

export interface HeroSettings {
  badge: string;
  title: string;
  description: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  bannerImage: string;
}

export interface AwardItem {
  id: string;
  brand: string;
  title: string;
  year: string;
  color: string;
  image?: string;
}

export interface ComboPackage {
  id: string;
  title: string;
  targetAudience: string;
  priceEstimate: string;
  priceRaw: number;
  description: string;
  image: string;
  items: string[];
  isPopular?: boolean;
}

export interface CustomerInquiry {
  id: string;
  customerName: string;
  phone: string;
  email?: string;
  serviceType: string;
  budget?: string;
  notes?: string;
  createdAt: string;
  status: "new" | "contacted" | "completed";
}

export interface SiteContentData {
  settings: SiteSettings;
  hero: HeroSettings;
  awards: AwardItem[];
  combos: ComboPackage[];
  inquiries: CustomerInquiry[];
  gratitude: {
    title: string;
    description: string;
    pillars: Array<{ title: string; desc: string; iconColor: string }>;
  };
}

export const DEFAULT_SITE_CONTENT: SiteContentData = {
  settings: {
    brandName: "Tổng Kho Điện Máy Hải Lan",
    branchName: "Hải Lan Nghệ An",
    slogan: "Điện máy chính hãng — Giá xuất kho trực tiếp tại Nghệ An",
    hotline: "0945 606 998",
    hotlineRaw: "0945606998",
    hotlineTel: "tel:0945606998",
    zaloUrl: "https://zalo.me/0945606998",
    facebookUrl: "https://www.facebook.com/p/Tổng-Kho-Điện-Máy-Hải-Lan-Nghệ-An-61557618384047/",
    tiktokUrl: "https://www.tiktok.com/@dienmayhailan",
    email: "dienmayhailan.vinh@gmail.com",
    address: "128 Thăng Long, Nghi Kim, TP. Vinh, Nghệ An",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=128+Th%C4%83ng+Long,+Nghi+Kim,+TP.+Vinh,+Ngh%E1%BB%87+An",
    workingHours: "8:00 – 17:30 (Thứ 2 – Thứ 7)",
    logoUrl: "/images/hailan-brand-logo.png",
  },
  hero: {
    badge: "Tổng kho điện máy Hải Lan — Nghệ An",
    title: "Điện máy chính hãng. Giá xuất kho.",
    description: "Tổng kho phân phối trực tiếp Sony, Samsung, Panasonic, LG, Aqua, Hòa Phát, Hitachi. Đội xe tải giao hàng tận nhà nhanh chóng.",
    primaryCtaText: "Xem sản phẩm",
    primaryCtaLink: "/san-pham",
    secondaryCtaText: "Chọn combo",
    secondaryCtaLink: "/chon-combo",
    bannerImage: "/images/tru-so-dien-may-hai-lan.jpg",
  },
  awards: [
    { id: "aw-1", brand: "SAMSUNG", title: "Đối tác chiến lược xuất sắc toàn diện", year: "2023 - 2024", color: "#1428a0" },
    { id: "aw-2", brand: "CASPER", title: "Nhà phân phối xuất sắc khu vực miền Trung", year: "2023", color: "#00a651" },
    { id: "aw-3", brand: "TOSHIBA", title: "Đại lý bán hàng xuất sắc ngành hàng Gia dụng", year: "2023 - 2024", color: "#e60012" },
    { id: "aw-4", brand: "FERROLI", title: "Đối tác phân phối thiết bị nhiệt & nước nóng hàng đầu", year: "2023", color: "#ff5e00" },
    { id: "aw-5", brand: "SONY", title: "Đại lý kinh doanh xuất sắc TV Bravia & Âm thanh", year: "2022 - 2023", color: "#000000" },
    { id: "aw-6", brand: "SAMSUNG AV", title: "Tăng trưởng ấn tượng thiết bị nghe nhìn cao cấp", year: "2023", color: "#1428a0" },
  ],
  combos: [
    {
      id: "cb-co-ban",
      title: "Combo Cơ Bản (Nhà Phố / Căn Hộ Nhỏ)",
      targetAudience: "Phù hợp nhà 1-2 phòng ngủ, tối ưu chi phí đầu tư ban đầu",
      priceEstimate: "Từ 25.000.000đ - 35.000.000đ",
      priceRaw: 25000000,
      description: "Trang bị đầy đủ các thiết bị thiết yếu nhất gồm Tivi phòng khách, Tủ lạnh dung tích vừa, Máy giặt cửa ngang và 1 Máy lạnh phòng ngủ.",
      image: "/images/combo_studio.jpg",
      items: ["Smart Tivi 43 - 50 inch", "Tủ lạnh 2 cánh Inverter 250L - 300L", "Máy giặt lồng ngang 8.5kg", "Máy lạnh Inverter 1.0 HP"],
      isPopular: true,
    },
    {
      id: "cb-tieu-chuan",
      title: "Combo Tiêu Chuẩn (Nhà 2-3 Phòng Ngủ)",
      targetAudience: "Dành cho gia đình 3-5 thành viên, cân bằng hiệu năng & tiện ích",
      priceEstimate: "Từ 45.000.000đ - 65.000.000đ",
      priceRaw: 45000000,
      description: "Nâng cấp trải nghiệm sống với Tivi màn hình lớn, Tủ lạnh Side-by-side, Máy giặt sấy, 2-3 Máy lạnh Inverter và Bình nước nóng gián tiếp an toàn.",
      image: "/images/figma_hero.jpg",
      items: ["Smart Tivi 55 - 65 inch 4K", "Tủ lạnh Side-by-side / Multi-door 450L+", "Máy giặt sấy hoặc Máy giặt 9.5kg", "2-3 Máy lạnh Inverter 1.0 - 1.5 HP", "Bình nóng lạnh Ferroli / Ariston 20L-30L"],
      isPopular: true,
    },
    {
      id: "cb-cao-cap",
      title: "Combo Cao Cấp / Biệt Thự & Nhà Xây Mới",
      targetAudience: "Dành cho nhà phố rộng, biệt thự, căn hộ cao cấp hoặc nhà nghỉ/khách sạn",
      priceEstimate: "Từ 80.000.000đ - 150.000.000đ+",
      priceRaw: 80000000,
      description: "Đồng bộ giải pháp toàn diện từ phòng khách, bếp đến từng phòng ngủ với các dòng thiết bị flagship cao cấp, hệ thống điều hòa đa phòng và bảo hành VIP.",
      image: "/images/hailan-showroom-editorial.png",
      items: ["Tivi OLED/QLED 65 - 75 inch", "Tủ lạnh 4 cánh cao cấp lấy nước ngoài", "Máy giặt + Máy sấy riêng biệt", "Hệ thống điều hòa toàn nhà (3-5 máy)", "Thiết bị bếp cao cấp & Lọc nước tổng"],
    },
  ],
  inquiries: [],
  gratitude: {
    title: "Cảm ơn quý khách đã tin tưởng & đồng hành",
    description: "Hơn 10 năm phục vụ, chúng tôi tự hào được đồng hành cùng hàng nghìn gia đình tại Nghệ An và khu vực lân cận. Sự tin tưởng của quý khách là nguồn động lực lớn nhất để Điện Máy Hải Lan không ngừng nỗ lực nâng cao chất lượng dịch vụ.",
    pillars: [
      { title: "Uy tín tạo niềm tin", desc: "Cam kết hàng mới 100% nguyên đai nguyên kiện và bảo hành chính hãng.", iconColor: "#4581E2" },
      { title: "Chất lượng tạo thương hiệu", desc: "Thiết bị tuyển chọn kỹ lưỡng, giá xuất kho trực tiếp tốt nhất.", iconColor: "#147a45" },
      { title: "Khách hàng là trọng tâm", desc: "Tư vấn tận tâm, giao lắp cẩn thận và hỗ trợ kỹ thuật trọn đời.", iconColor: "#c51629" },
    ],
  },
};
