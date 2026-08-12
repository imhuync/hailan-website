import Link from "next/link";
import { ArrowIcon, CheckIcon, CloseIcon, ImageIcon } from "./icons";

const problems = [
  ["Không biết chọn thiết bị", "Không biết thiết bị nào phù hợp với không gian và thói quen sử dụng."],
  ["Mất thời gian tìm kiếm", "Phải tự tìm kiếm, đối chiếu và so sánh quá nhiều hãng sản phẩm."],
  ["Mua lẻ từng món", "Mua riêng từng thiết bị khiến việc giao nhận và lắp đặt rất bất tiện."],
  ["Sợ sai công suất", "Lo mua sai công suất, không đúng diện tích hoặc nhu cầu thực tế."],
  ["Không người lắp đặt", "Thiếu người tư vấn và đội ngũ lắp đặt đồng bộ, trọn gói."],
];

const fullComboSteps = [
  ["Tư vấn theo nhu cầu và ngân sách", "Đội ngũ tư vấn giúp bạn lập bảng dự toán thiết bị phù hợp và tối ưu chi phí."],
  ["Chọn sản phẩm chính hãng, giá tốt", "Cam kết hàng mới 100%, nguyên đai nguyên kiện với mức giá xuất kho cạnh tranh."],
  ["Giao hàng nhanh chóng", "Đội xe chuyên dụng vận chuyển tận nhà, đúng lịch hẹn bàn giao."],
  ["Lắp đặt trọn gói, hướng dẫn sử dụng", "Kỹ thuật viên lắp đặt chuyên nghiệp, thẩm mỹ và hướng dẫn sử dụng kỹ lưỡng."],
  ["Bảo hành, hậu mãi uy tín", "Hỗ trợ tiếp nhận bảo hành chính hãng nhanh chóng và bảo vệ quyền lợi lâu dài."],
];

export function ComboProblemSolution() {
  return (
    <div className="combo-content">
      <section className="combo-problems shell" aria-labelledby="combo-problems-title">
        <div className="combo-problems-intro">
          <h2 id="combo-problems-title">Bạn đang gặp phải<br />những vấn đề này?</h2>
          <p>Setup một căn nhà mới thường bắt đầu bằng quá nhiều lựa chọn rời rạc.</p>
        </div>
        <ul className="combo-problem-list">
          {problems.map(([title, text]) => <li key={title}><CloseIcon aria-hidden="true" /><span><strong>{title}</strong><small>{text}</small></span></li>)}
        </ul>
        <div className="combo-answer">
          <CheckIcon aria-hidden="true" />
          <p><strong>Đừng lo, Hải Lan có giải pháp setup full combo trọn gói.</strong> Bạn chỉ cần đưa ra nhu cầu và ngân sách, chúng tôi lo phần còn lại.</p>
          <Link href="/lien-he">Nhận tư vấn combo <ArrowIcon /></Link>
        </div>
      </section>

      <section className="combo-explainer" aria-labelledby="combo-explainer-title">
        <div className="shell combo-explainer-inner">
          <div className="combo-explainer-heading">
            <h2 id="combo-explainer-title">Full combo điện máy trọn gói là gì?</h2>
            <p>Một đầu mối xuyên suốt từ tư vấn, dự toán, chọn máy đến vận chuyển và lắp đặt.</p>
          </div>
          <ol className="combo-service-list">
            {fullComboSteps.map(([title, text]) => <li key={title}><CheckIcon aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></li>)}
          </ol>
        </div>
      </section>
    </div>
  );
}

export function ComboProof() {
  return (
    <div className="combo-content">
      <section className="combo-gallery shell" aria-labelledby="combo-gallery-title">
        <div className="combo-section-heading"><h2 id="combo-gallery-title">Hình ảnh thực tế tại kho và công trình</h2></div>
        <div className="combo-gallery-grid">
          {Array.from({ length: 5 }, (_, index) => (
            <figure key={index}>
              <div className="product-placeholder" role="img" aria-label={`Ảnh thực tế ${index + 1} đang được cập nhật`}>
                <ImageIcon weight="thin" />
                <span>Ảnh thực tế</span>
              </div>
              <figcaption>Thực tế {index + 1}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="combo-awards shell" aria-labelledby="combo-awards-title">
        <div className="combo-section-heading"><h2 id="combo-awards-title">Giải thưởng và chứng nhận đại lý xuất sắc</h2></div>
        <div className="combo-award-grid">
          {Array.from({ length: 6 }, (_, index) => <div className="combo-award-placeholder" key={index}><ImageIcon aria-hidden="true" /><span>Giải thưởng {index + 1}</span><small>Chờ ảnh chứng nhận</small></div>)}
        </div>
        <p className="combo-trust"><CheckIcon aria-hidden="true" /><strong>Uy tín tạo nên thương hiệu. Chất lượng tạo nên niềm tin.</strong></p>
      </section>
    </div>
  );
}
