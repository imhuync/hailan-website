# Hải Lan — website điện máy gia đình

Website showroom số xây bằng Next.js App Router, TypeScript và CSS thuần. Catalog có tìm kiếm tiếng Việt không dấu, filter, sort, pagination, trang chi tiết, SEO schema, Liquid Glass có fallback, quản trị sản phẩm và form yêu cầu tư vấn.

## Chạy local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Nếu chưa cấu hình Supabase, các trang public vẫn dùng 12 sản phẩm mẫu. API ghi dữ liệu, upload ảnh và form liên hệ sẽ chủ động báo chưa cấu hình.

## Nơi lưu dữ liệu đề xuất: Supabase

- **PostgreSQL**: bảng `products` và `contact_requests`; phù hợp 1.000–10.000 sản phẩm, filter/query có index và có thể mở rộng full-text/trigram.
- **Storage**: bucket public `catalog` cho ảnh sản phẩm; ảnh có public CDN URL, giới hạn 6 MB và chỉ nhận JPG/PNG/WebP/AVIF.
- **Next.js Route Handlers**: giữ service-role key ở server, validate payload bằng Zod và chỉ cho API admin chạy sau session cookie ký HMAC.
- **Nâng cấp sau**: thay mật khẩu admin đơn bằng Supabase Auth + RBAC khi có nhiều nhân sự; bổ sung audit log, import CSV/XLSX và webhook revalidation.

### Thiết lập Supabase

1. Tạo project Supabase.
2. Mở SQL Editor và chạy [supabase/migrations/001_catalog.sql](./supabase/migrations/001_catalog.sql). File này tạo bảng, index, RLS đọc public và bucket ảnh.
3. Điền `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-server-only-service-role-key
ADMIN_PASSWORD=a-strong-admin-password
ADMIN_SESSION_SECRET=at-least-32-random-characters
```

`SUPABASE_SERVICE_ROLE_KEY` tuyệt đối không thêm tiền tố `NEXT_PUBLIC_` và không đưa vào client.

4. Khởi động lại server, mở `/quan-tri`, đăng nhập và bấm **Nạp dữ liệu mẫu** lần đầu.

## Route chính

- `/` — homepage theo chapter
- `/san-pham` — catalog, URL state, pagination
- `/san-pham/[slug]` — chi tiết + JSON-LD Product
- `/danh-muc/[slug]` — danh mục cố định
- `/gioi-thieu`, `/lien-he`, `/chinh-sach/[slug]`
- `/quan-tri` — CRUD catalog và upload ảnh
- `/api/products` — API đọc public
- `/api/admin/*` — session, CRUD và upload
- `/api/contact` — lưu yêu cầu tư vấn

## Kiểm tra

```bash
npm run lint
npm run build
```

Đã kiểm tra layout desktop và mobile 390 px, menu/search, catalog pagination, filter đồng bộ URL, trạng thái thiếu cấu hình admin và không có horizontal overflow.

## Trước khi phát hành

- Thay hotline, email, địa chỉ và số liệu placeholder bằng dữ liệu đã xác minh.
- Trỏ `metadataBase`, sitemap và robots sang domain thật nếu không dùng `hailan.vn`.
- Bật Supabase Auth/RBAC nếu có từ hai admin trở lên.
- Thêm email/CRM notification cho bản ghi `contact_requests`.
- Chạy Lighthouse trên dữ liệu và ảnh gần production; upload ảnh WebP/AVIF đúng tỷ lệ.
