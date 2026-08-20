"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowsClockwise,
  Broom,
  CaretRight,
  CookingPot,
  Drop,
  Fan,
  Flame,
  Heart,
  Info,
  Lightning,
  Microphone,
  Package,
  ShieldCheck,
  ShoppingBag,
  Snowflake,
  Sparkle,
  SpeakerHigh,
  Tag,
  Television,
  ThermometerHot,
  Truck,
  TShirt,
  Waves,
  Wind,
} from "@phosphor-icons/react";

export type SubCategoryItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ size?: number; weight?: "thin" | "light" | "regular" | "bold" | "fill" | "duotone"; className?: string }>;
  badge?: string;
};

export type CategoryGroup = {
  id: string;
  name: string;
  icon?: React.ComponentType<{ size?: number; weight?: "thin" | "light" | "regular" | "bold" | "fill" | "duotone"; className?: string }>;
  title: string;
  items: SubCategoryItem[];
};

export const megaMenuGroups: CategoryGroup[] = [
  {
    id: "dien-tu-dien-lanh",
    name: "Điện tử, điện lạnh",
    icon: Snowflake,
    title: "ĐIỆN TỬ - ĐIỆN LẠNH",
    items: [
      { label: "Máy lạnh", href: "/san-pham?cat=may-lanh", icon: Snowflake },
      { label: "Máy giặt", href: "/san-pham?cat=may-giat", icon: TShirt },
      { label: "Tủ lạnh", href: "/san-pham?cat=tu-lanh", icon: Package },
      { label: "Tivi", href: "/san-pham?cat=tivi", icon: Television },
      { label: "Máy nước nóng", href: "/san-pham?cat=may-nuoc-nong", icon: ThermometerHot },
      { label: "Máy sấy quần áo", href: "/san-pham?cat=may-say-quan-ao", icon: Wind },
      { label: "Bồn nước & phụ kiện", href: "/san-pham?cat=may-nuoc-nong", icon: Drop },
      { label: "Tủ mát", href: "/san-pham?cat=tu-dong-mat", icon: Package },
      { label: "Tủ đông", href: "/san-pham?cat=tu-dong-mat", icon: Package },
      { label: "Loa Karaoke", href: "/san-pham?cat=loa", icon: SpeakerHigh },
      { label: "Máy rửa chén", href: "/san-pham?cat=gia-dung", icon: Sparkle },
      { label: "Loa, Dàn âm thanh", href: "/san-pham?cat=loa", icon: SpeakerHigh },
      { label: "Micro không dây", href: "/san-pham?cat=loa", icon: Microphone },
    ],
  },
  {
    id: "chuong-trinh-hot",
    name: "Chương trình hot",
    icon: Tag,
    title: "CHƯƠNG TRÌNH KHUYẾN MÃI & ƯU ĐÃI",
    items: [
      { label: "Ưu đãi tuần này", href: "/san-pham", icon: Tag, badge: "Hot" },
      { label: "Combo tiết kiệm", href: "/chon-combo", icon: ShoppingBag, badge: "Mới" },
      { label: "Miễn phí lắp đặt", href: "/chinh-sach/giao-hang", icon: Truck },
      { label: "Bảo hành tận nhà", href: "/chinh-sach/bao-hanh", icon: ShieldCheck },
      { label: "Tivi giảm sốc", href: "/san-pham?cat=tivi", icon: Television },
      { label: "Tủ lạnh Inverter deal hời", href: "/san-pham?cat=tu-lanh", icon: Package },
    ],
  },
  {
    id: "hang-chuan-gia-me",
    name: "Hàng chuẩn, giá mê",
    icon: Lightning,
    title: "SẢN PHẨM NỔI BẬT & BÁN CHẠY",
    items: [
      { label: "Top Tivi bán chạy", href: "/san-pham?cat=tivi", icon: Television },
      { label: "Tủ lạnh tiết kiệm điện", href: "/san-pham?cat=tu-lanh", icon: Package },
      { label: "Máy giặt sấy cao cấp", href: "/san-pham?cat=may-giat", icon: TShirt },
      { label: "Điều hòa Inverter giá tốt", href: "/san-pham?cat=may-lanh", icon: Snowflake },
      { label: "Thiết bị bếp cao cấp", href: "/san-pham?cat=gia-dung", icon: Flame },
      { label: "Hệ thống âm thanh gia đình", href: "/san-pham?cat=loa", icon: SpeakerHigh },
    ],
  },
  {
    id: "dien-gia-dung",
    name: "Điện gia dụng",
    icon: CookingPot,
    title: "ĐIỆN GIA DỤNG NHÀ BẾP",
    items: [
      { label: "Nồi cơm điện", href: "/san-pham?cat=noi-com-dien", icon: CookingPot },
      { label: "Bếp điện từ & Bếp hồng ngoại", href: "/san-pham?cat=gia-dung", icon: Flame },
      { label: "Nồi chiên không dầu", href: "/san-pham?cat=gia-dung", icon: Flame },
      { label: "Máy xay sinh tố & ép chậm", href: "/san-pham?cat=gia-dung", icon: Waves },
      { label: "Lò vi sóng & Lò nướng", href: "/san-pham?cat=gia-dung", icon: CookingPot },
      { label: "Bình đun siêu tốc", href: "/san-pham?cat=gia-dung", icon: Drop },
      { label: "Máy rửa chén gia đình", href: "/san-pham?cat=gia-dung", icon: Sparkle },
    ],
  },
  {
    id: "do-gia-dung",
    name: "Đồ gia dụng",
    icon: Fan,
    title: "GIA DỤNG & LÀM MÁT KHÔNG GIAN",
    items: [
      { label: "Quạt làm mát & Quạt trần", href: "/san-pham?cat=quat", icon: Fan },
      { label: "Máy lọc không khí", href: "/san-pham?cat=may-loc-khong-khi", icon: Wind },
      { label: "Máy lọc nước tinh khiết", href: "/san-pham?cat=may-loc-nuoc", icon: Drop },
      { label: "Robot hút bụi lau nhà", href: "/san-pham?cat=robot-hut-bui", icon: Broom },
      { label: "Máy hút ẩm không khí", href: "/san-pham?cat=may-loc-khong-khi", icon: Wind },
    ],
  },
  {
    id: "lam-dep-cham-soc-ca-nhan",
    name: "Làm đẹp, chăm sóc cá nhân",
    icon: Heart,
    title: "CHĂM SÓC CÁ NHÂN & SỨC KHỎE",
    items: [
      { label: "Máy sấy tóc & tạo kiểu", href: "/san-pham?cat=suc-khoe-lam-dep", icon: Wind },
      { label: "Bàn ủi hơi nước", href: "/san-pham?cat=gia-dung", icon: Waves },
      { label: "Cân sức khỏe điện tử", href: "/san-pham?cat=suc-khoe-lam-dep", icon: Heart },
      { label: "Thiết bị massage thư giãn", href: "/san-pham?cat=suc-khoe-lam-dep", icon: Heart },
    ],
  },
  {
    id: "combo-thiet-bi",
    name: "Gói Combo theo không gian",
    icon: ShoppingBag,
    title: "GẢI PHÁP COMBO THIẾT BỊ TOÀN DIỆN",
    items: [
      { label: "Combo Studio Tiện Nghi", href: "/chon-combo", icon: ShoppingBag },
      { label: "Combo Căn hộ 2 Phòng ngủ", href: "/chon-combo", icon: ShoppingBag },
      { label: "Combo Biệt thự Cao cấp", href: "/chon-combo", icon: ShoppingBag },
      { label: "Combo Bếp Thông Minh", href: "/chon-combo", icon: CookingPot },
    ],
  },
  {
    id: "dich-vu-tien-ich",
    name: "Thông tin - Dịch vụ tiện ích",
    icon: Info,
    title: "DỊCH VỤ & HỖ TRỢ KHÁCH HÀNG",
    items: [
      { label: "Giao hàng & Lắp đặt", href: "/chinh-sach/giao-hang", icon: Truck },
      { label: "Chính sách bảo hành", href: "/chinh-sach/bao-hanh", icon: ShieldCheck },
      { label: "Tư vấn chọn mua điện máy", href: "/tin-tuc", icon: Info },
      { label: "Đổi trả & Hỗ trợ kỹ thuật", href: "/lien-he", icon: ArrowsClockwise },
    ],
  },
];

interface CategoryMegaMenuProps {
  onClose: () => void;
}

export function CategoryMegaMenu({ onClose }: CategoryMegaMenuProps) {
  const [activeGroupId, setActiveGroupId] = useState<string>("dien-tu-dien-lanh");

  const activeGroup =
    megaMenuGroups.find((group) => group.id === activeGroupId) || megaMenuGroups[0];

  return (
    <div
      id="category-mega-menu"
      role="region"
      aria-label="Danh mục sản phẩm"
      className="absolute left-0 right-0 top-full z-50 border-t border-b border-[var(--line)] bg-white shadow-[0_16px_36px_rgba(0,38,83,0.14)]"
      onMouseLeave={onClose}
    >
      <div className="shell py-0">
        <div className="flex min-h-[400px] border-x border-[var(--line)] bg-white">
          {/* Left Sidebar Menu */}
          <div className="w-[230px] shrink-0 border-r border-[var(--line)] bg-[#f8fafc] py-2">
            {megaMenuGroups.map((group) => {
              const isActive = group.id === activeGroupId;
              return (
                <button
                  key={group.id}
                  type="button"
                  onMouseEnter={() => setActiveGroupId(group.id)}
                  onFocus={() => setActiveGroupId(group.id)}
                  onClick={() => setActiveGroupId(group.id)}
                  aria-controls="category-mega-menu-panel"
                  aria-pressed={isActive}
                  className={`relative flex w-full items-center justify-between px-4 py-2.5 text-left text-[13.5px] transition-colors ${
                    isActive
                      ? "bg-white font-bold text-[var(--brand)] shadow-xs"
                      : "font-medium text-[#334155] hover:bg-white/70 hover:text-[var(--brand)]"
                  }`}
                >
                  <span className="truncate">{group.name}</span>
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute -right-[1px] top-1/2 -translate-y-1/2 border-y-[6px] border-y-transparent border-r-[7px] border-r-white"
                    />
                  ) : (
                    <CaretRight size={14} className="text-[#94a3b8]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Content Panel */}
          <div id="category-mega-menu-panel" className="flex-1 bg-white p-6">
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-[var(--line)] pb-3">
              <h3 className="truncate text-[14px] font-extrabold tracking-wider text-[var(--ink)]">
                {activeGroup.title}
              </h3>
              <Link
                href="/san-pham"
                onClick={onClose}
                className="shrink-0 whitespace-nowrap text-[12px] font-bold text-[var(--brand)] hover:underline"
              >
                Xem tất cả &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-4 gap-x-4 gap-y-6 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7">
              {activeGroup.items.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <Link
                    key={`${item.href}-${idx}`}
                    href={item.href}
                    onClick={onClose}
                    className="group flex flex-col items-center rounded-lg p-2 text-center transition-all hover:bg-[var(--surface-muted)]"
                  >
                    <div className="relative mb-2.5 flex size-14 items-center justify-center rounded-[var(--radius)] bg-[var(--surface-muted)] text-[var(--brand)] transition-transform duration-200 group-hover:scale-105 group-hover:bg-[var(--brand-soft)]">
                      <IconComponent size={28} weight="fill" />
                      {item.badge && (
                        <span className="absolute -right-1 -top-1 rounded-full bg-[var(--danger,#e11d48)] px-1.5 py-0.5 text-[9px] font-extrabold text-white">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-[12.5px] font-medium leading-snug text-[var(--ink)] transition-colors group-hover:font-semibold group-hover:text-[var(--brand)]">
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
