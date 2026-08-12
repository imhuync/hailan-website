export type Product = {
  id: string;
  slug: string;
  sku: string;
  name: string;
  shortDescription: string;
  category: string;
  categoryLabel: string;
  priceLabel: string;
  availability: "Sẵn hàng" | "Đặt trước" | "Liên hệ";
  isBestSeller: boolean;
  featuredRank?: number;
  imagePosition: string;
  attributes: Record<string, string>;
  image?: string;
};

export const categories = [
  { slug: "may-lanh", name: "Máy lạnh", description: "Điều hòa inverter tiết kiệm điện cho phòng ngủ, phòng khách và văn phòng.", position: "center" },
  { slug: "quat-dieu-hoa", name: "Quạt điều hòa", description: "Làm mát bằng hơi nước, phù hợp không gian mở và nhu cầu di chuyển linh hoạt.", position: "center" },
  { slug: "tivi", name: "Tivi", description: "Smart TV 4K, QLED với hình ảnh sắc nét và kho giải trí phong phú.", position: "center" },
  { slug: "may-loc-nuoc", name: "Máy lọc nước", description: "Giải pháp nước sạch RO, nóng nguội tiện dụng cho gia đình và văn phòng.", position: "center" },
  { slug: "tu-dong-mat", name: "Tủ đông mát", description: "Bảo quản thực phẩm dài ngày với ngăn đông và ngăn mát linh hoạt.", position: "center" },
  { slug: "quat", name: "Quạt", description: "Quạt đứng, quạt tuần hoàn và quạt DC vận hành êm, tiết kiệm điện.", position: "center" },
  { slug: "loa", name: "Loa", description: "Âm thanh cho phòng khách, karaoke gia đình và nhu cầu giải trí hằng ngày.", position: "center" },
  { slug: "may-loc-khong-khi", name: "Máy lọc không khí", description: "Lọc bụi mịn, mùi và tác nhân dị ứng để không gian sống dễ chịu hơn.", position: "center" },
  { slug: "tu-lanh", name: "Tủ lạnh", description: "Tủ lạnh inverter nhiều dung tích, giữ thực phẩm tươi ngon và dễ sắp xếp.", position: "center" },
  { slug: "may-giat", name: "Máy giặt", description: "Máy giặt cửa trước và cửa trên với chương trình chăm sóc quần áo tiện lợi.", position: "center" },
  { slug: "gia-dung", name: "Gia dụng", description: "Thiết bị nhà bếp và gia dụng thiết yếu giúp việc nhà nhanh gọn hơn.", position: "center" },
  { slug: "may-say-quan-ao", name: "Máy sấy quần áo", description: "Sấy khô chủ động, chăm sóc sợi vải trong mọi điều kiện thời tiết.", position: "center" },
  { slug: "robot-hut-bui", name: "Robot hút bụi", description: "Tự động hút lau, lập bản đồ và duy trì sàn nhà sạch mỗi ngày.", position: "center" },
  { slug: "noi-com-dien", name: "Nồi cơm điện", description: "Nấu cơm ngon ổn định với nhiều dung tích và chế độ nấu thông minh.", position: "center" },
] as const;

export const products: Product[] = [
  {
    id: "em01", slug: "may-lanh-inverter-1hp-hl-cool09", sku: "HL-COOL09", name: "Máy lạnh Inverter 1 HP HL Cool 09",
    shortDescription: "Làm lạnh nhanh cho phòng dưới 15 m², vận hành êm và tự điều chỉnh công suất tiết kiệm điện.", category: "may-lanh", categoryLabel: "Máy lạnh",
    priceLabel: "8.490.000 ₫", availability: "Sẵn hàng", isBestSeller: true, featuredRank: 1, imagePosition: "center",
    attributes: { "Công suất làm lạnh": "1 HP", "Diện tích phù hợp": "Dưới 15 m²", "Công nghệ": "Inverter", "Môi chất lạnh": "R32" },
  },
  {
    id: "em02", slug: "may-lanh-inverter-1-5hp-hl-cool12", sku: "HL-COOL12", name: "Máy lạnh Inverter 1.5 HP HL Cool 12",
    shortDescription: "Công suất phù hợp phòng 15-20 m², có chế độ ngủ đêm và màng lọc bụi dễ vệ sinh.", category: "may-lanh", categoryLabel: "Máy lạnh",
    priceLabel: "10.990.000 ₫", availability: "Sẵn hàng", isBestSeller: false, imagePosition: "center",
    attributes: { "Công suất làm lạnh": "1.5 HP", "Diện tích phù hợp": "15-20 m²", "Công nghệ": "Inverter", "Tiện ích": "Chế độ ngủ đêm" },
  },
  {
    id: "em03", slug: "quat-dieu-hoa-hl-air45", sku: "HL-AIR45", name: "Quạt điều hòa 45 lít HL Air 45",
    shortDescription: "Lưu lượng gió lớn, bình nước 45 lít và bánh xe linh hoạt cho phòng khách hoặc không gian mở.", category: "quat-dieu-hoa", categoryLabel: "Quạt điều hòa",
    priceLabel: "3.290.000 ₫", availability: "Sẵn hàng", isBestSeller: true, featuredRank: 6, imagePosition: "center",
    attributes: { "Dung tích bình nước": "45 lít", "Công suất": "150 W", "Tốc độ gió": "3 mức", "Phạm vi làm mát": "25-35 m²" },
  },
  {
    id: "em04", slug: "quat-dieu-hoa-mini-hl-air20", sku: "HL-AIR20", name: "Quạt điều hòa nhỏ gọn HL Air 20",
    shortDescription: "Thiết kế gọn cho phòng ngủ và căn hộ, có hẹn giờ, đảo gió và cảnh báo cạn nước.", category: "quat-dieu-hoa", categoryLabel: "Quạt điều hòa",
    priceLabel: "2.190.000 ₫", availability: "Sẵn hàng", isBestSeller: false, imagePosition: "center",
    attributes: { "Dung tích bình nước": "20 lít", "Công suất": "85 W", "Hẹn giờ": "7 giờ", "Phạm vi làm mát": "15-20 m²" },
  },
  {
    id: "em05", slug: "smart-tivi-4k-55-inch-hl-vision", sku: "HL-TV55U", name: "Smart Tivi 4K 55 inch HL Vision",
    shortDescription: "Màn hình 4K sắc nét, hỗ trợ điều khiển giọng nói và các ứng dụng giải trí phổ biến.", category: "tivi", categoryLabel: "Tivi",
    priceLabel: "11.990.000 ₫", availability: "Sẵn hàng", isBestSeller: true, featuredRank: 2, imagePosition: "center",
    attributes: { "Kích thước": "55 inch", "Độ phân giải": "4K UHD", "Hệ điều hành": "Smart TV", "Kết nối": "Wi-Fi, Bluetooth, HDMI" },
  },
  {
    id: "em06", slug: "smart-tivi-qled-65-inch-hl-vision-pro", sku: "HL-TV65Q", name: "Smart Tivi QLED 65 inch HL Vision Pro",
    shortDescription: "Tấm nền QLED giàu màu sắc, màn hình lớn cho phòng khách và chế độ tối ưu nội dung thể thao.", category: "tivi", categoryLabel: "Tivi",
    priceLabel: "18.990.000 ₫", availability: "Đặt trước", isBestSeller: false, imagePosition: "center",
    attributes: { "Kích thước": "65 inch", "Công nghệ màn hình": "QLED", "Độ phân giải": "4K UHD", "Tần số quét": "120 Hz" },
  },
  {
    id: "em07", slug: "may-loc-nuoc-ro-10-loi-hl-pure10", sku: "HL-PURE10", name: "Máy lọc nước RO 10 lõi HL Pure 10",
    shortDescription: "Hệ thống lọc RO 10 lõi, bổ sung khoáng và cảnh báo thay lõi cho nguồn nước uống trực tiếp.", category: "may-loc-nuoc", categoryLabel: "Máy lọc nước",
    priceLabel: "5.490.000 ₫", availability: "Sẵn hàng", isBestSeller: true, featuredRank: 7, imagePosition: "center",
    attributes: { "Số lõi lọc": "10 lõi", "Công suất lọc": "15 lít/giờ", "Dung tích bình": "8 lít", "Công nghệ": "RO" },
  },
  {
    id: "em08", slug: "may-loc-nuoc-nong-nguoi-hl-purehot", sku: "HL-PUREHOT", name: "Máy lọc nước nóng nguội HL Pure Hot",
    shortDescription: "Ba chế độ nước nóng, nguội và thường, khóa an toàn trẻ em và vòi lấy nước thuận tiện.", category: "may-loc-nuoc", categoryLabel: "Máy lọc nước",
    priceLabel: "8.790.000 ₫", availability: "Sẵn hàng", isBestSeller: false, imagePosition: "center",
    attributes: { "Chế độ nước": "Nóng, nguội, thường", "Số lõi lọc": "11 lõi", "Khóa trẻ em": "Có", "Công suất lọc": "18 lít/giờ" },
  },
  {
    id: "em09", slug: "tu-dong-mat-2-ngan-300-lit-hl-freeze300", sku: "HL-FRZ300", name: "Tủ đông mát 2 ngăn 300 lít HL Freeze 300",
    shortDescription: "Hai ngăn đông và mát riêng biệt, phù hợp gia đình, cửa hàng nhỏ và nhu cầu trữ thực phẩm.", category: "tu-dong-mat", categoryLabel: "Tủ đông mát",
    priceLabel: "7.990.000 ₫", availability: "Sẵn hàng", isBestSeller: false, imagePosition: "center",
    attributes: { "Dung tích sử dụng": "300 lít", "Số ngăn": "1 đông, 1 mát", "Số cửa": "2 cửa", "Dàn lạnh": "Đồng" },
  },
  {
    id: "em10", slug: "tu-dong-inverter-450-lit-hl-freeze450", sku: "HL-FRZ450", name: "Tủ đông Inverter 450 lít HL Freeze 450",
    shortDescription: "Dung tích lớn, làm lạnh sâu và điều chỉnh nhiệt độ linh hoạt với công nghệ inverter tiết kiệm điện.", category: "tu-dong-mat", categoryLabel: "Tủ đông mát",
    priceLabel: "11.490.000 ₫", availability: "Đặt trước", isBestSeller: false, imagePosition: "center",
    attributes: { "Dung tích sử dụng": "450 lít", "Công nghệ": "Inverter", "Nhiệt độ ngăn đông": "Đến -24°C", "Số cửa": "2 cửa" },
  },
  {
    id: "em11", slug: "quat-dung-dc-hl-breeze12", sku: "HL-FAN12", name: "Quạt đứng DC HL Breeze 12",
    shortDescription: "Động cơ DC chạy êm, 12 cấp độ gió, điều khiển từ xa và hẹn giờ tiện lợi.", category: "quat", categoryLabel: "Quạt",
    priceLabel: "1.790.000 ₫", availability: "Sẵn hàng", isBestSeller: true, featuredRank: 8, imagePosition: "center",
    attributes: { "Loại động cơ": "DC", "Cấp độ gió": "12 mức", "Hẹn giờ": "12 giờ", "Điều khiển từ xa": "Có" },
  },
  {
    id: "em12", slug: "quat-tuan-hoan-hl-circula", sku: "HL-CIRCULA", name: "Quạt tuần hoàn không khí HL Circula",
    shortDescription: "Đảo gió đa hướng giúp luân chuyển không khí đều, phù hợp dùng cùng máy lạnh.", category: "quat", categoryLabel: "Quạt",
    priceLabel: "1.290.000 ₫", availability: "Sẵn hàng", isBestSeller: false, imagePosition: "center",
    attributes: { "Công suất": "45 W", "Đảo gió": "Trái phải, lên xuống", "Tốc độ gió": "6 mức", "Hẹn giờ": "8 giờ" },
  },
  {
    id: "em13", slug: "loa-thanh-2-1-hl-soundbar", sku: "HL-SB210", name: "Loa thanh 2.1 HL Soundbar 210",
    shortDescription: "Loa thanh kèm subwoofer không dây, tăng chiều sâu âm thanh khi xem phim và nghe nhạc.", category: "loa", categoryLabel: "Loa",
    priceLabel: "3.990.000 ₫", availability: "Sẵn hàng", isBestSeller: false, imagePosition: "center",
    attributes: { "Hệ thống loa": "2.1 kênh", "Tổng công suất": "210 W", "Kết nối": "Bluetooth, HDMI ARC", "Subwoofer": "Không dây" },
  },
  {
    id: "em14", slug: "loa-karaoke-di-dong-hl-party120", sku: "HL-PTY120", name: "Loa karaoke di động HL Party 120",
    shortDescription: "Âm lượng mạnh, pin tích hợp và hai micro không dây cho những buổi hát tại nhà.", category: "loa", categoryLabel: "Loa",
    priceLabel: "5.490.000 ₫", availability: "Sẵn hàng", isBestSeller: false, imagePosition: "center",
    attributes: { "Công suất": "120 W", "Thời lượng pin": "Đến 6 giờ", "Micro": "2 micro không dây", "Kết nối": "Bluetooth, USB" },
  },
  {
    id: "em15", slug: "may-loc-khong-khi-hepa-hl-airpure35", sku: "HL-AP35", name: "Máy lọc không khí HEPA HL AirPure 35",
    shortDescription: "Lọc bụi mịn PM2.5, khử mùi và hiển thị chất lượng không khí theo thời gian thực.", category: "may-loc-khong-khi", categoryLabel: "Máy lọc không khí",
    priceLabel: "4.290.000 ₫", availability: "Sẵn hàng", isBestSeller: false, imagePosition: "center",
    attributes: { "Diện tích phù hợp": "Đến 35 m²", "Màng lọc": "HEPA H13", "Cảm biến": "PM2.5", "Độ ồn thấp nhất": "22 dB" },
  },
  {
    id: "em16", slug: "may-loc-khong-khi-hl-airpure60", sku: "HL-AP60", name: "Máy lọc không khí phòng lớn HL AirPure 60",
    shortDescription: "Công suất lọc cao cho phòng khách, có chế độ tự động và khóa bảng điều khiển.", category: "may-loc-khong-khi", categoryLabel: "Máy lọc không khí",
    priceLabel: "6.990.000 ₫", availability: "Đặt trước", isBestSeller: false, imagePosition: "center",
    attributes: { "Diện tích phù hợp": "Đến 60 m²", "CADR": "500 m³/giờ", "Màng lọc": "HEPA H13 + than hoạt tính", "Khóa trẻ em": "Có" },
  },
  {
    id: "em17", slug: "tu-lanh-inverter-330-lit-hl-fresh330", sku: "HL-RF330", name: "Tủ lạnh Inverter 330 lít HL Fresh 330",
    shortDescription: "Ngăn rau củ giữ ẩm, làm lạnh đa chiều và dung tích phù hợp gia đình 3-4 người.", category: "tu-lanh", categoryLabel: "Tủ lạnh",
    priceLabel: "10.490.000 ₫", availability: "Sẵn hàng", isBestSeller: true, featuredRank: 3, imagePosition: "center",
    attributes: { "Dung tích sử dụng": "330 lít", "Số cửa": "2 cửa", "Công nghệ": "Inverter", "Tiện ích": "Làm lạnh đa chiều" },
  },
  {
    id: "em18", slug: "tu-lanh-side-by-side-550-lit-hl-fresh550", sku: "HL-RF550S", name: "Tủ lạnh Side by Side 550 lít HL Fresh 550",
    shortDescription: "Không gian lưu trữ rộng, bảng điều khiển ngoài và chế độ làm lạnh nhanh cho gia đình đông người.", category: "tu-lanh", categoryLabel: "Tủ lạnh",
    priceLabel: "19.990.000 ₫", availability: "Đặt trước", isBestSeller: false, imagePosition: "center",
    attributes: { "Dung tích sử dụng": "550 lít", "Kiểu tủ": "Side by Side", "Công nghệ": "Inverter", "Bảng điều khiển": "Cảm ứng bên ngoài" },
  },
  {
    id: "em19", slug: "may-giat-cua-truoc-10kg-hl-care10", sku: "HL-WM10F", name: "Máy giặt cửa trước 10 kg HL Care 10",
    shortDescription: "Giặt hơi nước, động cơ truyền động êm và nhiều chương trình chăm sóc quần áo gia đình.", category: "may-giat", categoryLabel: "Máy giặt",
    priceLabel: "9.490.000 ₫", availability: "Sẵn hàng", isBestSeller: true, featuredRank: 4, imagePosition: "center",
    attributes: { "Khối lượng giặt": "10 kg", "Kiểu máy": "Cửa trước", "Công nghệ": "Inverter", "Chương trình nổi bật": "Giặt hơi nước" },
  },
  {
    id: "em20", slug: "may-giat-cua-tren-12kg-hl-clean12", sku: "HL-WM12T", name: "Máy giặt cửa trên 12 kg HL Clean 12",
    shortDescription: "Lồng giặt lớn, thao tác đơn giản và chế độ giặt nhanh cho gia đình đông thành viên.", category: "may-giat", categoryLabel: "Máy giặt",
    priceLabel: "7.290.000 ₫", availability: "Sẵn hàng", isBestSeller: false, imagePosition: "center",
    attributes: { "Khối lượng giặt": "12 kg", "Kiểu máy": "Cửa trên", "Số chương trình": "10", "Tiện ích": "Tự vệ sinh lồng giặt" },
  },
  {
    id: "em21", slug: "bep-tu-doi-hl-cook2", sku: "HL-COOK2", name: "Bếp từ đôi âm bàn HL Cook 2",
    shortDescription: "Hai vùng nấu độc lập, điều khiển cảm ứng và khóa an toàn cho gian bếp hiện đại.", category: "gia-dung", categoryLabel: "Gia dụng",
    priceLabel: "6.490.000 ₫", availability: "Sẵn hàng", isBestSeller: true, featuredRank: 5, imagePosition: "center",
    attributes: { "Số vùng nấu": "2", "Tổng công suất": "4000 W", "Mặt bếp": "Kính chịu nhiệt", "An toàn": "Khóa trẻ em, chống quá nhiệt" },
  },
  {
    id: "em22", slug: "lo-vi-song-co-nuong-hl-oven25", sku: "HL-OV25", name: "Lò vi sóng có nướng 25 lít HL Oven 25",
    shortDescription: "Hâm, rã đông và nướng trong một thiết bị nhỏ gọn, phù hợp nhu cầu nấu ăn hằng ngày.", category: "gia-dung", categoryLabel: "Gia dụng",
    priceLabel: "2.790.000 ₫", availability: "Sẵn hàng", isBestSeller: false, imagePosition: "center",
    attributes: { "Dung tích": "25 lít", "Công suất vi sóng": "900 W", "Công suất nướng": "1000 W", "Điều khiển": "Điện tử" },
  },
  {
    id: "em23", slug: "may-say-bom-nhiet-9kg-hl-dry9", sku: "HL-DRY9H", name: "Máy sấy bơm nhiệt 9 kg HL Dry 9",
    shortDescription: "Sấy nhiệt độ thấp giúp bảo vệ sợi vải, cảm biến độ ẩm tự dừng khi quần áo đạt độ khô.", category: "may-say-quan-ao", categoryLabel: "Máy sấy quần áo",
    priceLabel: "14.990.000 ₫", availability: "Đặt trước", isBestSeller: false, imagePosition: "center",
    attributes: { "Khối lượng sấy": "9 kg", "Công nghệ sấy": "Bơm nhiệt", "Cảm biến độ ẩm": "Có", "Số chương trình": "14" },
  },
  {
    id: "em24", slug: "may-say-thong-hoi-8kg-hl-dry8", sku: "HL-DRY8V", name: "Máy sấy thông hơi 8 kg HL Dry 8",
    shortDescription: "Sấy nhanh, bảng điều khiển dễ dùng và chế độ chống nhăn cho nhu cầu cơ bản của gia đình.", category: "may-say-quan-ao", categoryLabel: "Máy sấy quần áo",
    priceLabel: "7.990.000 ₫", availability: "Sẵn hàng", isBestSeller: false, imagePosition: "center",
    attributes: { "Khối lượng sấy": "8 kg", "Công nghệ sấy": "Thông hơi", "Chống nhăn": "Có", "Hẹn giờ": "Có" },
  },
  {
    id: "em25", slug: "robot-hut-bui-lau-nha-lidar-hl-cleanbot", sku: "HL-RB-L1", name: "Robot hút bụi lau nhà LiDAR HL CleanBot",
    shortDescription: "Lập bản đồ chính xác, tự chia phòng và vừa hút vừa lau theo lịch đặt trên điện thoại.", category: "robot-hut-bui", categoryLabel: "Robot hút bụi",
    priceLabel: "6.990.000 ₫", availability: "Sẵn hàng", isBestSeller: false, imagePosition: "center",
    attributes: { "Công nghệ điều hướng": "LiDAR", "Lực hút": "4000 Pa", "Dung lượng pin": "5200 mAh", "Điều khiển": "Ứng dụng điện thoại" },
  },
  {
    id: "em26", slug: "robot-hut-bui-tu-do-rac-hl-cleanbot-pro", sku: "HL-RB-PRO", name: "Robot hút bụi tự đổ rác HL CleanBot Pro",
    shortDescription: "Trạm sạc tự gom bụi, nhận diện thảm và nâng giẻ lau để làm sạch nhà nhiều bề mặt.", category: "robot-hut-bui", categoryLabel: "Robot hút bụi",
    priceLabel: "12.990.000 ₫", availability: "Đặt trước", isBestSeller: false, imagePosition: "center",
    attributes: { "Lực hút": "6000 Pa", "Trạm tự đổ rác": "Có", "Nhận diện thảm": "Có", "Thời gian hoạt động": "Đến 180 phút" },
  },
  {
    id: "em27", slug: "noi-com-dien-tu-1-8-lit-hl-rice18", sku: "HL-RC18", name: "Nồi cơm điện tử 1.8 lít HL Rice 18",
    shortDescription: "Lòng nồi chống dính dày, tám chế độ nấu và hẹn giờ phù hợp gia đình 4-6 người.", category: "noi-com-dien", categoryLabel: "Nồi cơm điện",
    priceLabel: "1.590.000 ₫", availability: "Sẵn hàng", isBestSeller: false, imagePosition: "center",
    attributes: { "Dung tích": "1.8 lít", "Công suất": "860 W", "Chế độ nấu": "8", "Hẹn giờ": "Có" },
  },
  {
    id: "em28", slug: "noi-com-cao-tan-ap-suat-1-5-lit-hl-ricepro", sku: "HL-RCP15", name: "Nồi cơm cao tần áp suất 1.5 lít HL Rice Pro",
    shortDescription: "Gia nhiệt cao tần kết hợp áp suất giúp hạt cơm chín đều, giữ ấm ngon trong thời gian dài.", category: "noi-com-dien", categoryLabel: "Nồi cơm điện",
    priceLabel: "4.990.000 ₫", availability: "Sẵn hàng", isBestSeller: false, imagePosition: "center",
    attributes: { "Dung tích": "1.5 lít", "Công nghệ": "Cao tần IH", "Nấu áp suất": "Có", "Lòng nồi": "Hợp kim phủ chống dính" },
  },
];

export const featuredProducts = products.filter((item) => item.isBestSeller).sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99));

export function normalizeVietnamese(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
