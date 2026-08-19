export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
};

export const articles: Article[] = [
  {
    slug: "chon-tivi-phong-khach",
    title: "Chọn kích thước tivi theo khoảng cách xem trong phòng khách",
    excerpt: "Bắt đầu từ khoảng cách sofa đến màn hình, sau đó đối chiếu không gian, nhu cầu xem và vị trí lắp đặt.",
    image: "/images/cat_tv.jpg",
    date: "14/08/2026",
    category: "Kinh nghiệm mua sắm",
    sections: [
      {
        heading: "Đo không gian trước khi chọn màn hình",
        paragraphs: [
          "Khoảng cách từ chỗ ngồi đến vị trí đặt tivi là dữ liệu đầu tiên nên có. Khi không gian có nhiều vị trí ngồi, hãy ưu tiên góc nhìn thường dùng nhất để chọn kích thước phù hợp.",
          "Ngoài kích thước, cần kiểm tra bề rộng kệ, tải trọng tường và đường điện. Những chi tiết này giúp việc lắp đặt sau đó gọn gàng và an toàn hơn.",
        ],
      },
      {
        heading: "So sánh theo thói quen xem",
        paragraphs: [
          "Nếu gia đình thường xem phim, thể thao hoặc chơi game, hãy hỏi thêm về tần số quét, cổng kết nối và chế độ hình ảnh. Với nhu cầu xem tin tức hằng ngày, một model dễ dùng và phù hợp ngân sách có thể là lựa chọn hợp lý hơn.",
        ],
      },
    ],
  },
  {
    slug: "cong-nghe-tu-lanh-dong-mem",
    title: "Ngăn đông mềm và những điều cần kiểm tra trước khi chọn tủ lạnh",
    excerpt: "Công nghệ bảo quản chỉ là một phần của quyết định. Dung tích, thói quen trữ thực phẩm và vị trí đặt tủ cũng quan trọng.",
    image: "/images/cat_fridge.jpg",
    date: "10/08/2026",
    category: "Công nghệ nổi bật",
    sections: [
      {
        heading: "Đặt công nghệ trong nhu cầu hằng ngày",
        paragraphs: [
          "Ngăn đông mềm phù hợp với gia đình thường chế biến thực phẩm trong thời gian ngắn và muốn giảm công đoạn rã đông. Trước khi chọn, hãy xem kỹ dung tích thực tế của từng ngăn và cách bố trí khay kệ.",
          "Tính năng chỉ phát huy khi thói quen sử dụng phù hợp. Nếu cần trữ đông lâu hoặc mua thực phẩm theo đợt lớn, dung tích ngăn đông và khả năng chia khu vực sẽ quan trọng hơn.",
        ],
      },
      {
        heading: "Kiểm tra điều kiện đặt tủ",
        paragraphs: [
          "Đo lối đi, hộc tủ và khoảng hở thông gió trước khi quyết định. Việc này giúp tránh trường hợp sản phẩm phù hợp về dung tích nhưng khó đưa vào vị trí lắp đặt.",
        ],
      },
    ],
  },
  {
    slug: "meo-tiet-kiem-dien-dieu-hoa",
    title: "Thói quen sử dụng điều hòa giúp vận hành ổn định hơn",
    excerpt: "Cài đặt nhiệt độ hợp lý, giữ đường gió thông thoáng và vệ sinh đúng lịch giúp thiết bị làm việc hiệu quả hơn.",
    image: "/images/cat_ac.jpg",
    date: "05/08/2026",
    category: "Mẹo sử dụng",
    sections: [
      {
        heading: "Ưu tiên nhiệt độ ổn định",
        paragraphs: [
          "Thay đổi nhiệt độ liên tục khiến trải nghiệm trong phòng kém ổn định. Chọn một mức phù hợp với số người, diện tích và điều kiện ngoài trời rồi điều chỉnh dần khi cần.",
          "Kết hợp quạt nhẹ và rèm cửa phù hợp có thể giúp luồng gió phân bố đều hơn, đặc biệt với phòng có nhiều ánh nắng vào buổi chiều.",
        ],
      },
      {
        heading: "Đừng bỏ qua lịch vệ sinh",
        paragraphs: [
          "Lưới lọc bẩn làm cản trở lưu thông không khí. Hãy tham khảo hướng dẫn của nhà sản xuất và liên hệ kỹ thuật khi cần kiểm tra sâu hơn.",
        ],
      },
    ],
  },
];
