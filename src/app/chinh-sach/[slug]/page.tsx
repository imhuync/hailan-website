import Link from "next/link";
import { notFound } from "next/navigation";

const content: Record<string, { title: string; intro: string; sections: Array<[string, string]> }> = {
  "bao-hanh": {
    title: "Chính sách bảo hành",
    intro: "Khung chính sách áp dụng cho sản phẩm điện máy do Hải Lan cung cấp.",
    sections: [
      ["Phạm vi bảo hành", "Điều kiện và thời hạn phụ thuộc từng nhà sản xuất, mã sản phẩm và phiếu bảo hành đi kèm."],
      ["Quy trình tiếp nhận", "Cung cấp mã sản phẩm, số điện thoại mua hàng, mô tả hiện tượng và hình ảnh nếu có để được hỗ trợ."],
      ["Ngoại lệ", "Hư hỏng do sử dụng sai hướng dẫn, nguồn điện không ổn định hoặc tự ý sửa chữa có thể không thuộc phạm vi bảo hành."],
    ],
  },
  "giao-hang": {
    title: "Chính sách giao hàng",
    intro: "Thời gian và chi phí giao nhận được xác nhận theo sản phẩm và khu vực.",
    sections: [
      ["Thời gian", "Thời gian dự kiến phụ thuộc tồn kho, địa chỉ nhận hàng và lịch lắp đặt tại thời điểm xác nhận."],
      ["Kiểm tra", "Khách hàng nên đối chiếu mã sản phẩm, phụ kiện, số lượng và tình trạng bao bì khi nhận."],
      ["Lắp đặt", "Sản phẩm cần lắp đặt sẽ được hẹn lịch theo khu vực và điều kiện thực tế tại nhà khách hàng."],
    ],
  },
};

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = content[slug];
  if (!page) notFound();

  return (
    <article className="bg-[var(--surface)]">
      <div className="shell py-12 md:py-16">
        <nav className="mb-6 flex items-center gap-2 text-[13px] text-[var(--ink-muted)]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[var(--brand)]">Trang chủ</Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[var(--ink)]">Chính sách</span>
        </nav>
        <header className="max-w-3xl border-b border-[var(--line)] pb-8">
          <h1 className="text-3xl font-extrabold text-[var(--ink)] sm:text-4xl">{page.title}</h1>
          <p className="mt-4 text-[15px] leading-7 text-[var(--ink-muted)]">{page.intro}</p>
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <nav className="lg:col-span-3" aria-label="Mục lục chính sách">
            <h2 className="text-[14px] font-bold text-[var(--ink)]">Nội dung</h2>
            <ol className="mt-3 space-y-2 border-l border-[var(--line-strong)] pl-4 text-[13px] text-[var(--ink-muted)]">
              {page.sections.map(([title], index) => (
                <li key={title}><a href={`#policy-${index}`} className="hover:text-[var(--brand)]">{title}</a></li>
              ))}
            </ol>
          </nav>
          <div className="max-w-3xl divide-y divide-[var(--line)] border-y border-[var(--line)] lg:col-span-9">
            {page.sections.map(([title, text], index) => (
              <section id={`policy-${index}`} key={title} className="py-7 first:pt-0 last:pb-0">
                <h2 className="text-xl font-extrabold text-[var(--ink)]">{title}</h2>
                <p className="mt-3 text-[14px] leading-7 text-[var(--ink-muted)]">{text}</p>
              </section>
            ))}
            <p className="py-6 text-[13px] leading-6 text-[var(--ink-muted)]">Nội dung áp dụng theo xác nhận cụ thể khi tư vấn, đặt hàng và bàn giao sản phẩm.</p>
          </div>
        </div>
      </div>
    </article>
  );
}
