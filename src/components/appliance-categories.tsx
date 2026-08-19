import Link from "next/link";
import {
  CookingPot,
  Drop,
  Fan,
  Heartbeat,
  Robot,
  Snowflake,
  SpeakerHigh,
  SquaresFour,
  Television,
  ThermometerHot,
  TShirt,
  WashingMachine,
  Wind,
} from "@phosphor-icons/react/dist/ssr";
import { categories } from "@/lib/catalog";

const categoryIcons = {
  "may-giat": WashingMachine,
  "may-nuoc-nong": ThermometerHot,
  tivi: Television,
  "may-loc-nuoc": Drop,
  "tu-dong-mat": Snowflake,
  quat: Fan,
  loa: SpeakerHigh,
  "may-loc-khong-khi": Wind,
  "tu-lanh": Snowflake,
  "may-lanh": Snowflake,
  "gia-dung": CookingPot,
  "may-say-quan-ao": TShirt,
  "robot-hut-bui": Robot,
  "noi-com-dien": CookingPot,
  "suc-khoe-lam-dep": Heartbeat,
};

export function ApplianceCategories({ variant = "tiles" }: { variant?: "tiles" | "rail" }) {
  return (
    <div className={variant === "rail" ? "flex gap-3 overflow-x-auto pb-2" : "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 xl:grid-cols-8"}>
      {categories.map((category) => {
        const Icon = categoryIcons[category.slug as keyof typeof categoryIcons] ?? SquaresFour;
        return (
          <Link
            key={category.slug}
            href={`/danh-muc/${category.slug}`}
              className={`group flex min-h-36 flex-col justify-between rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] p-5 transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-[0_8px_20px_rgba(23,32,51,0.06)] ${
              variant === "rail" ? "min-w-[220px]" : ""
            }`}
          >
            <Icon size={26} weight="fill" className="text-[var(--brand)]" />
            <div className="mt-6">
               <h3 className="text-[16px] font-extrabold text-[var(--ink)]">{category.shortName}</h3>
              <p className="mt-1 line-clamp-2 text-[12px] leading-5 text-[var(--ink-muted)]">{category.description}</p>
            </div>
          </Link>
        );
      })}
      <Link
        href="/danh-muc"
        className={`group flex min-h-36 flex-col justify-between rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface)] p-5 transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-[0_8px_20px_rgba(23,32,51,0.06)] ${
          variant === "rail" ? "min-w-[220px]" : ""
        }`}
      >
        <SquaresFour size={26} weight="fill" className="text-[var(--brand)]" />
        <div className="mt-6">
          <h3 className="text-[16px] font-extrabold text-[var(--ink)]">Tất cả danh mục</h3>
          <p className="mt-1 line-clamp-2 text-[12px] leading-5 text-[var(--ink-muted)]">Xem toàn bộ nhóm thiết bị đang có tại Hải Lan.</p>
        </div>
      </Link>
    </div>
  );
}
