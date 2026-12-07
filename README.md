# Bán hoa – Website shop hoa tươi (Next.js full-stack, chuẩn SEO)

- **FE**: Next.js 15 App Router, trang sản phẩm/danh mục/blog render tĩnh (SSG) → tải nhanh, Google index tốt.
- **BE**: API routes trong `src/app/api` (đặt hàng, liên hệ, sản phẩm, xem đơn có token) + PostgreSQL (`pg`).
- **Deploy**: Render.com qua `render.yaml` (1 web service + 1 PostgreSQL).

## Chạy local

```bash
npm install
cp .env.example .env.local   # không có DATABASE_URL => đơn hàng lưu vào .data/*.json
npm run dev                  # http://localhost:3000
npm run build && npm start   # chạy bản production
```

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `src/config/site.ts` | **Thông tin shop (tên, SĐT, địa chỉ, giờ mở cửa, phí ship) – dữ liệu mẫu, cần sửa** |
| `src/data/products.ts` | Danh sách sản phẩm, giá |
| `src/data/categories.ts` | Danh mục + nội dung SEO + FAQ |
| `src/data/posts.ts` | Bài viết cẩm nang (blog) |
| `src/app/api/*` | Backend API |
| `src/lib/db.ts` | Lưu trữ PostgreSQL / file JSON |
| `src/lib/seo.ts` | Metadata + JSON-LD (Florist, Product, BreadcrumbList, FAQPage, BlogPosting) |

## API

| Method | URL | Mô tả |
|---|---|---|
| GET | `/api/health` | Kiểm tra server + DB |
| GET | `/api/products`, `/api/products/:slug` | Danh mục, sản phẩm |
| POST | `/api/orders` | Tạo đơn (giá tính lại ở server) |
| GET | `/api/orders` | Danh sách đơn (admin) |
| PATCH | `/api/orders/:code` | Đổi trạng thái đơn (admin) |
| POST | `/api/admin/login`, `/api/admin/logout` | Đăng nhập/đăng xuất (cookie httpOnly) |
| GET/POST | `/api/admin/products` | Danh sách (cả sản phẩm ẩn) / thêm sản phẩm (admin) |
| PUT/DELETE | `/api/admin/products/:slug` | Sửa / xoá sản phẩm (admin) |
| POST | `/api/admin/images` | Tải ảnh (multipart `file`), tự cắt vuông, nén WebP (admin) |
| GET | `/anh/<id>-<slug>.webp?w=600` | Ảnh sản phẩm đã tải lên |
| POST | `/api/contact` | Gửi liên hệ |

API admin nhận cookie phiên (đăng nhập bằng `PASSWORD`) hoặc header `Authorization: Bearer <ADMIN_TOKEN>` cho script.

## Trang quản trị `/quan-tri`

- Đăng nhập bằng mật khẩu = biến `PASSWORD` (Render → service `ban-hoa` → Environment); chưa đặt `PASSWORD` thì dùng `ADMIN_TOKEN`. Đổi `PASSWORD` hoặc `ADMIN_TOKEN` là mọi phiên cũ bị đăng xuất.
- **Sản phẩm**: thêm / sửa / ẩn / xoá, tải ảnh, giá bán + giá gốc, nổi bật, thứ tự. Đường dẫn tự tạo từ tên tiếng Việt.
- **Đơn hàng**: lọc và đổi trạng thái (Mới → Đã xác nhận → Đang giao → Hoàn thành / Đã huỷ).
- **Đánh giá**: duyệt / ẩn / xoá. Chỉ đánh giá đã duyệt mới hiện trên web và JSON-LD.
- Sản phẩm và ảnh lưu trong PostgreSQL (bảng `products`, `images`). Lần chạy đầu, 18 sản phẩm mẫu được nạp sẵn.
- Lưu xong, trang chủ, danh mục, trang sản phẩm, khu vực và sitemap được làm mới ngay.

## SEO đã làm

- URL tiếng Việt không dấu, ngắn: `/hoa-sinh-nhat`, `/san-pham/<slug>`, `/blog/<slug>`.
- `<title>`, meta description, canonical, Open Graph, Twitter card riêng cho từng trang.
- Ảnh Open Graph PNG sinh tự động cho từng sản phẩm (font tiếng Việt).
- JSON-LD: `Florist` (LocalBusiness), `WebSite`, `Product` + `Offer` (giá, ship, đổi trả), `BreadcrumbList`, `ItemList`, `FAQPage`, `BlogPosting`.
- `sitemap.xml` (có ảnh), `robots.txt`, `manifest.webmanifest`, favicon.
- HTML ngữ nghĩa (1 H1/trang, breadcrumb, `address`), `lang="vi"`, meta geo.
- Trang tĩnh, JS tối thiểu, font tự host → Core Web Vitals tốt.
- Trang giỏ hàng / đặt hàng / quản trị: `noindex`.

## Việc cần làm để lên top Google

Code chỉ là nền tảng; thứ hạng phụ thuộc thêm nội dung, uy tín và cạnh tranh:

1. Sửa `src/config/site.ts` đúng thông tin thật (NAP khớp Google Business Profile).
2. Mua domain riêng, gắn vào Render, đặt biến `NEXT_PUBLIC_SITE_URL=https://domain-cua-ban` rồi deploy lại.
3. Thay ảnh minh hoạ SVG bằng **ảnh chụp thật** (`public/images/products/<slug>.jpg`, sửa `productImage()`).
4. Đăng ký **Google Search Console**, đặt `GOOGLE_SITE_VERIFICATION`, gửi `/sitemap.xml`.
5. Tạo **Google Business Profile** (Google Maps) – quan trọng nhất với từ khoá “shop hoa + khu vực”.
6. Viết thêm bài blog đều đặn, thêm sản phẩm, xin đánh giá thật từ khách.
7. Lưu ý gói free của Render: web service ngủ sau ~15 phút không có truy cập (lần đầu tải chậm) và DB free có thời hạn – nên nâng gói khi chạy thật.

## Deploy Render

1. Render Dashboard → **New → Blueprint** → chọn repo này → Apply.
2. Khi được hỏi `NEXT_PUBLIC_SITE_URL`: nhập URL service (vd `https://ban-hoa.onrender.com`) hoặc domain riêng.
3. Mỗi lần `git push` lên `main`, Render tự build và deploy lại.
