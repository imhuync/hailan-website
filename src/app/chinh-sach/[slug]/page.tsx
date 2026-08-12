import { notFound } from "next/navigation";
const content:Record<string,{title:string;intro:string;sections:Array<[string,string]>}>={"bao-hanh":{title:"Chính sách bảo hành",intro:"Khung chính sách áp dụng cho sản phẩm điện máy do Hải Lan cung cấp.",sections:[["Phạm vi bảo hành","Điều kiện và thời hạn phụ thuộc từng nhà sản xuất, mã sản phẩm và phiếu bảo hành đi kèm."],["Quy trình tiếp nhận","Cung cấp mã sản phẩm, số điện thoại mua hàng, mô tả hiện tượng và hình ảnh nếu có để được hỗ trợ."],["Ngoại lệ","Hư hỏng do sử dụng sai hướng dẫn, nguồn điện không ổn định hoặc tự ý sửa chữa có thể không thuộc phạm vi bảo hành."]] },"giao-hang":{title:"Chính sách giao hàng",intro:"Thời gian và chi phí giao nhận được xác nhận theo sản phẩm và khu vực.",sections:[["Thời gian","Thời gian dự kiến phụ thuộc tồn kho, địa chỉ nhận hàng và lịch lắp đặt tại thời điểm xác nhận."],["Kiểm tra","Khách hàng nên đối chiếu mã sản phẩm, phụ kiện, số lượng và tình trạng bao bì khi nhận."],["Lắp đặt","Sản phẩm cần lắp đặt sẽ được hẹn lịch theo khu vực và điều kiện thực tế tại nhà khách hàng."]]}};
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = content[slug];
  if (!page) notFound();

  return <article className="policy-page shell">
    <header className="policy-header"><span className="eyebrow">Chính sách</span><h1>{page.title}</h1><p className="policy-intro">{page.intro}</p></header>
    <div className="policy-layout">
      <nav className="policy-index" aria-label="Mục lục chính sách"><strong>Nội dung</strong>{page.sections.map(([title], index) => <a href={`#policy-${index}`} key={title}>{title}</a>)}</nav>
      <div className="policy-content">{page.sections.map(([title, text], index) => <section id={`policy-${index}`} key={title}><h2>{title}</h2><p>{text}</p></section>)}<p className="policy-note">Nội dung mẫu cần được rà soát pháp lý và vận hành trước khi công bố chính thức.</p></div>
    </div>
  </article>;
}
