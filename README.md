# Một Miếng

Dự án đồ án HTML + Bootstrap 5.3.9, dùng include header/footer bằng JavaScript.

## Cấu trúc thư mục

```text
.
├── index.html              # Trang chính (khung), include header/footer
├── README.md               # Tài liệu dự án
├── assets/
│   ├── img/                # Hình ảnh của dự án (đặt ảnh vào đây)
│   │   └── .gitkeep
│   ├── js/
│   │   └── main.js         # JS include header/footer vào trang
│   └── vendor/             # Thư viện bên thứ 3 tự host (nếu có)
│       └── .gitkeep
└── include/
    ├── header.html         # Phần đầu trang (navbar/logo/...)
    └── footer.html         # Phần chân trang
```

## Mô tả nhanh

- **`index.html`**: file trang. Chứa placeholder `#site-header`, `#site-footer`; nạp Bootstrap CDN và `assets/js/main.js`.
- **`include/`**: các mảnh HTML dùng chung, được chèn vào trang bằng `fetch` trong `main.js`.
  - `header.html`: header/navbar dùng chung.
  - `footer.html`: footer dùng chung.
- **`assets/img/`**: lưu toàn bộ ảnh tĩnh của dự án.
- **`assets/js/main.js`**: hàm `loadPartial()` tải file trong `include/` và gắn vào selector.
- **`assets/vendor/`**: chỗ đặt thư viện tải về thủ công (nếu không dùng CDN).

## Chạy dự án

Cần chạy qua local server vì `fetch()` include bị chặn khi mở trực tiếp `file://`.

```bash
python3 -m http.server
```

Mở: `http://localhost:8000`

## Thêm trang mới

1. Tạo file HTML mới (vd. `about.html`) copy khung từ `index.html`.
2. Giữ 2 placeholder: `<div id="site-header"></div>` và `<div id="site-footer"></div>`.
3. Nhúng `assets/js/main.js` trước `</body>`.

## Ghi chú

- Bootstrap dùng CDN phiên bản 5.3.9 (CSS + Popper + JS).
- Đặt ảnh vào `assets/img/` và dùng đường dẫn tương đối, ví dụ: `assets/img/ten-anh.jpg`.
