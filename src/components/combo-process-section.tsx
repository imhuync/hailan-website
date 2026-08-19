import {
  ArrowsClockwise,
  Headset,
  ShieldCheck,
  Truck,
  Wrench,
} from "@phosphor-icons/react/dist/ssr";

const steps = [
  {
    step: "01",
    icon: Headset,
    title: "Tư vấn theo nhu cầu & ngân sách",
    description: "Đội ngũ nhân viên tư vấn tận tình sẽ giúp bạn lên bảng dự toán thiết bị tối ưu nhất.",
  },
  {
    step: "02",
    icon: ShieldCheck,
    title: "Chọn sản phẩm chính hãng, giá tốt",
    description: "Cam kết hàng mới 100%, nguyên đai nguyên kiện với mức giá xuất kho tốt nhất thị trường.",
  },
  {
    step: "03",
    icon: Truck,
    title: "Giao hàng nhanh chóng",
    description: "Đội xe tải chuyên dụng hỗ trợ vận chuyển tận nhà nhanh chóng, đúng hẹn bàn giao.",
  },
  {
    step: "04",
    icon: Wrench,
    title: "Lắp đặt trọn gói - Hướng dẫn sử dụng",
    description: "Đội ngũ kỹ thuật lành nghề lắp đặt chuyên nghiệp, thẩm mỹ và hướng dẫn sử dụng kỹ lưỡng.",
  },
  {
    step: "05",
    icon: ArrowsClockwise,
    title: "Bảo hành - Hậu mãi uy tín",
    description: "Hỗ trợ tiếp nhận thông tin bảo hành chính hãng siêu tốc, bảo vệ quyền lợi trọn đời của bạn.",
  },
];

export function ComboProcessSection() {
  return (
    <section className="border-y border-[var(--line)] bg-[var(--surface-muted)] py-14 md:py-18" aria-labelledby="combo-process-heading">
      <div className="shell">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 border-l-2 border-[var(--brand)] pl-3 text-[12px] font-extrabold text-[var(--brand)]">
            Vận chuyển & Lắp đặt đồng bộ
          </span>
          <h2
            id="combo-process-heading"
            className="mt-3 text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl md:text-4xl"
          >
            Combo điện máy trọn gói là gì?
          </h2>
          <p className="mt-3 text-[14px] leading-7 text-[var(--ink-muted)] sm:text-[15px]">
            Quy trình 5 bước khép kín từ khâu tư vấn, khảo sát đến bàn giao hoàn thiện và chăm sóc dài lâu tại Điện Máy Hải Lan.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 md:mt-12">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="group relative flex flex-col justify-between rounded-[var(--radius)] border border-[var(--line)] bg-white p-5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-[0_8px_20px_rgba(23,105,194,0.12)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex size-12 items-center justify-center rounded-[var(--radius)] bg-[var(--brand-soft)] text-[var(--brand)] transition-transform duration-200 group-hover:scale-105">
                      <Icon size={24} weight="fill" />
                    </div>
                    <span className="text-[20px] font-black text-[var(--brand)] opacity-40 transition-opacity group-hover:opacity-100">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[15px] font-extrabold leading-snug text-[var(--ink)] transition-colors group-hover:text-[var(--brand)]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-[13px] leading-6 text-[var(--ink-muted)]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 h-1 w-8 rounded-full bg-[var(--line)] transition-all duration-200 group-hover:w-full group-hover:bg-[var(--brand)]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
