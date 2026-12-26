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

## Ghi chú

- Giao diện dùng Bootstrap 5.3.9 CDN + Bootstrap Icons 1.11.3 CDN, không tạo file CSS riêng.
- Xem `assets/img/san-pham/DANH-SACH-ANH.md` để tra cứu ảnh từng loại bánh và `assets/img/givral/PHAN-LOAI-SU-DUNG.md` cho các ảnh giao diện/banner/icon.
