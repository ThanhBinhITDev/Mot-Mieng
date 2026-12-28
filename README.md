# Một Miếng

Dự án website HTML tĩnh + Bootstrap 5.3.9, dùng JavaScript để nạp header/footer dùng chung.

## Cấu trúc thư mục

```text
.
├── index.html                        # Trang chủ
├── README.md                         # Tài liệu cấu trúc & hướng dẫn chạy
├── pages/                            # Các trang con phân theo nhóm chức năng
│   ├── san-pham/                     # Trang danh mục & chi tiết sản phẩm (14 trang)
│   │   ├── san-pham.html
│   │   ├── san-pham-chi-tiet.html
│   │   ├── san-pham-new-collection.html
│   │   ├── san-pham-banh-kem.html
│   │   ├── san-pham-banh-bap.html
│   │   ├── san-pham-cheese-cake.html
│   │   ├── san-pham-rau-cau.html
│   │   ├── san-pham-banh-cuoi.html
│   │   ├── san-pham-tea-break.html
│   │   ├── san-pham-banh-nuong.html
│   │   ├── san-pham-gateaux.html
│   │   ├── san-pham-muffin.html
│   │   ├── san-pham-cookies.html
│   │   └── san-pham-kem.html
│   ├── tin-tuc/                      # Tin tức & sự kiện (2 trang)
│   │   ├── tin-tuc.html
│   │   └── tin-tuc-chi-tiet.html
│   ├── tai-khoan/                    # Tài khoản & giỏ hàng (2 trang)
│   │   ├── dang-nhap.html
│   │   └── gio-hang.html
│   ├── thong-tin/                    # Giới thiệu, cửa hàng, liên hệ, tuyển dụng (4 trang)
│   │   ├── gioi-thieu.html
│   │   ├── he-thong-cua-hang.html
│   │   ├── lien-he.html
│   │   └── tuyen-dung.html
│   └── chinh-sach/                   # Chính sách & điều khoản (3 trang)
│       ├── chinh-sach-giao-hang.html
│       ├── bao-mat-thong-tin.html
│       └── dieu-khoan-su-dung.html
├── include/                          # Partial HTML dùng chung toàn site
│   ├── header.html                   # Đầu trang (logo, tìm kiếm, thanh danh mục, mega menu)
│   └── footer.html                   # Chân trang (menu phụ, thông tin, hotline, bản quyền)
├── admin/                            # Giao diện trang quản trị (demo, không CSDL)
│   ├── index.html                    # Dashboard
│   ├── dang-nhap.html                # Đăng nhập (giữ form, không ràng buộc tài khoản)
│   ├── include/
│   │   ├── sidebar.html              # Thanh menu trái (nạp bằng fetch)
│   │   └── topbar.html               # Thanh trên cùng: tìm kiếm, chuông, tài khoản
│   ├── assets/
│   │   ├── css/admin.css             # Chỉ hover + thanh cuộn, không layout
│   │   └── js/
│   │       ├── admin.js              # Nạp partial, đánh dấu menu active
│   │       └── login.js              # Submit form đăng nhập -> index.html
│   └── pages/                        # 33 trang con bên trong khung quản trị
└── assets/
    ├── js/
    │   └── main.js                   # Nạp header/footer và chuẩn hóa đường dẫn theo độ sâu trang
    ├── img/
    │   ├── logo/                     # Logo thương hiệu Một Miếng (nhiều kích thước)
    │   ├── san-pham/                 # Ảnh sản phẩm phân nhóm theo loại bánh (từ givralbakery.com.vn)
    │   └── givral/                   # Banner, icon SVG, ảnh tin tức và tài nguyên giao diện dùng chung
    └── vendor/                       # Thư viện bên thứ 3 tự host (nếu cần)
```

## Chạy dự án

Chạy qua local server vì `assets/js/main.js` dùng `fetch()` để nạp `include/header.html` và `include/footer.html` (mở trực tiếp `file://` sẽ bị trình duyệt chặn CORS):

```bash
python3 -m http.server
```

Sau đó mở: `http://localhost:8000`

## Thêm trang mới

1. Đặt file HTML vào đúng thư mục nhóm trong `pages/<nhóm>/` (hoặc tạo nhóm mới nếu cần).
2. Copy khung từ một trang có sẵn trong cùng thư mục.
3. Giữ 2 thẻ chứa `<div id="site-header"></div>` và `<div id="site-footer"></div>`, cùng đúng thứ tự script cuối trang (Popper -> Bootstrap JS -> `../../assets/js/main.js`).
4. `assets/js/main.js` tự động nhận diện độ sâu thư mục và chuẩn hóa toàn bộ đường dẫn trong header/footer.

## Trang quản trị (`admin/`)

Website không có cơ sở dữ liệu, nên `admin/` là **giao diện mẫu** dựng đầy đủ như thật để
sau này ghép API/CSDL. Mọi số liệu, đơn hàng, khách hàng chỉ là dữ liệu mẫu.

### Chạy thử

Dùng chung local server với web khách (phần **Chạy dự án** ở trên), rồi mở:

- `http://localhost:8000/admin/index.html` — Dashboard
- `http://localhost:8000/admin/dang-nhap.html` — Đăng nhập

Trang đăng nhập vẫn có form email/mật khẩu và nút **Đăng xuất**, nhưng **không kiểm tra
tài khoản**: bấm Đăng nhập là vào Dashboard. Có thể vào thẳng `admin/index.html`.

### Cấu trúc & danh sách trang

Mỗi trang trong `admin/pages/` gồm: khung sidebar (desktop) + offcanvas (mobile), topbar,
nội dung riêng; các trang có thao tác xóa thêm khối `#deleteModal` (16/33 trang).

| Nhóm | Trang |
| --- | --- |
| Tổng quan | `index.html` (Dashboard), `pages/search.html` (Search Results) |
| Bán hàng | `pages/orders.html`, `order-detail.html`, `customers.html`, `customer-detail.html`, `reviews.html` |
| Sản phẩm | `pages/products.html`, `product-detail.html`, `categories.html` |
| Danh mục bánh | 12 trang `pages/san-pham-<slug>.html`: `new-collection`, `banh-kem`, `banh-bap`, `cheese-cake`, `rau-cau`, `banh-cuoi`, `tea-break`, `banh-nuong`, `gateaux`, `muffin`, `cookies`, `kem` |
| Nội dung | `pages/news.html`, `news-detail.html`, `banners.html`, `policies.html`, `lien-he.html` (Contact Messages) |
| Cửa hàng | `pages/stores.html`, `store-detail.html` |
| Hệ thống | `pages/users.html`, `roles.html`, `settings.html`, `profile.html`, `notifications.html` |

Tên trang đặt bằng tiếng Anh; riêng 12 trang danh mục bánh dùng đúng tên danh mục trên web khách.
Tổng cộng 35 trang (Dashboard + Đăng nhập + 33 trang `pages/`).

### Nguyên tắc giao diện

- Dùng **100% class Bootstrap 5.3.9** (CDN giống web khách), không tạo class mới.
  `admin/assets/css/admin.css` chỉ chứa hiệu ứng hover (menu, nút, dòng bảng, thẻ số liệu)
  và thanh cuộn mảnh màu thương hiệu.
- Sidebar/topbar nạp bằng `fetch()` qua `admin.js`, nên vẫn phải chạy qua local server.
- Menu đang xem được `highlightActiveNav()` gắn `active` + nền đỏ `#C5001D`, chữ trắng;
  `aria-current="page"` để trợ năng nhận biết.
- Responsive bằng grid Bootstrap: `row g-2` + `col-12 col-sm-6 col-lg-*`, flex-wrap cho hàng nút,
  sidebar thành offcanvas dưới breakpoint `lg` (mở bằng nút menu trên topbar).
- Ảnh sản phẩm lấy từ `assets/img/san-pham/<danh-mục>/`, logo từ `assets/img/logo/` —
  không thêm thư mục ảnh riêng trong `admin/`.

### Ghi chú kỹ thuật

- Một trang có cùng lúc sidebar desktop và offcanvas mobile nên `admin.js` tự đổi ID bản mobile
  thành `m-<id>` (ví dụ `m-navBakery`) để Bootstrap collapse không mở nhầm. Khi thêm mục có
  `id` mới trong `include/sidebar.html`, không cần làm gì thêm — cơ chế này tự xử lý.
- Màu thương hiệu dùng trong admin: đỏ `#C5001D`, nâu đen `#240B12`, kem `#FFF3E6`.
- Nếu sửa `admin.js`/`login.js` mà trình duyệt chưa thấy đổi, nhấn **Cmd+Shift+R** do cache.

## Ghi chú

- Giao diện dùng Bootstrap 5.3.9 CDN + Bootstrap Icons 1.11.3 CDN, không tạo file CSS riêng cho web khách.
- Xem `assets/img/san-pham/DANH-SACH-ANH.md` để tra cứu ảnh từng loại bánh và `assets/img/givral/PHAN-LOAI-SU-DUNG.md` cho các ảnh giao diện/banner/icon.
