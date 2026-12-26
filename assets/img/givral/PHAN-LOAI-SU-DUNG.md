# Phân loại ảnh Givral theo vị trí sử dụng

Các file đã tải nằm trong `assets/img/givral/`. WordPress tạo nhiều bản resize (-300x300, -600x600...). Khi dùng nên ưu tiên file gốc hoặc bản full lớn nhất.

## 1. Logo dùng cho navbar/footer

```text
logo/cropped-cropped-logo.png
logo/logo.png
other/cropped-logo-512-512-01-32x32.png   # favicon nhỏ
other/cropped-logo-512-512-01-180x180.png # apple-touch-icon
```

## 2. Icon dùng cho navbar/header

```text
svg/hd-icon-cart.svg       # icon giỏ hàng trên header
svg/hd-icon-user.svg       # icon tài khoản trên header
svg/icon-cake.svg          # icon “Đặt bánh”
svg/ic-vn.svg              # cờ Việt Nam
other/usa.png              # cờ Mỹ
svg/icon-menu.svg          # icon mở menu
```

## 3. Icon dùng cho footer/social/liên hệ

```text
svg/social-icon-1.svg # Facebook
svg/social-icon-2.svg # YouTube
svg/social-icon-3.svg # Instagram
svg/social-icon-4.svg # TikTok
logo/logo-da-thong-bao-bo-cong-thuong-mau-xanh.png # logo thông báo Bộ Công Thương
svg/Facebook_Messenger_logo_2025-1.svg # Messenger
svg/Icon_of_Zalo-1.svg                 # Zalo
svg/Group-1000005171.svg               # icon điện thoại
```

## 4. Slider/banner lớn trang chủ

```text
banner/banner-web-KEM2.jpg                  # banner kem (slider chính)
news/3aa.jpg
news/12-OK.jpg
news/4a.jpg
product/kem-ok2.jpg
```

Nếu cần bản nhẹ hơn cho web: dùng bản `-1024x...` hoặc `-1536x...` cùng tên.

## 5. Biểu tượng đặc điểm thương hiệu (USP)

```text
svg/icon-bri-1.svg # Tinh chọn nguyên liệu
svg/icon-bri-2.svg # Tinh hoa nghệ nhân
svg/icon-bri-3.svg # Vị ngon vượt thời gian
svg/icon-bri-4.svg # Tuyệt tác cho mọi khẩu vị
svg/gr-star.svg    # sao trang trí cạnh tiêu đề
```

## 6. Ảnh danh mục / sản phẩm tiêu biểu

```text
product/banh-sinh-nhat-trai-tim.png # Bánh Kem
product/banh-nuong.png              # Bánh Nướng
product/821x612-01-2.png            # Bánh Bắp
product/tea-break2-FIX.png          # Tea Break
product/gelato-FIX.png              # Givral Gelato
product/banh-cheese.png             # Cheese Cake
```

Bản resize dùng trong card: `-300x300.png`, `-600x600.png`, `-768x768.png`.

## 7. Ảnh card sản phẩm

```text
product/B-028.png / B-028-300x300.png
product/B-025.png / B-025-300x300.png
product/B-023.png / B-023-300x300.png
product/B-022.png / B-022-300x300.png
product/DSC08698-1.png              # Bánh kem jelly dâu
product/DSC08603-1.png              # Bánh kem jelly chanh dây
product/DSC08628-2.png              # Bánh kem jelly ổi hồng
product/PATE-CHAUD-BO-ok-1.png
product/X005-.png / X005--300x300.png
product/2025-04-11-14-24-27-BR13S9.png
product/2025-04-11-14-27-39-BR13S9.png
product/CROISSANT-FROMAGE-ok.png
product/M078-.png
product/M091-.png
product/KEM-BO.png
product/KEM-MIT.png
news/DUA.png / news/MANG-CAU.png / news/HAT-DE-CUOI.png
```

## 8. Ảnh hệ thống cửa hàng / promo

```text
news/1-ok.jpg
news/2-ok.jpg
news/4-OK.jpg
news/12-OK.jpg
banner/mockup-8-10.jpg
```

## 9. Ảnh tin tức & sự kiện

```text
banner/banner-tin-tuc-OK.jpg
banner/BANNER-TIN-TUC-2000X1125-2-scaled.jpg
banner/tin-tuc-1.jpg
banner/khung-gio-vang-givral.jpg
news/3aa.jpg
news/4a.jpg
```

## 10. Ảnh khác

```text
svg/cake-white.svg  # icon tiêu đề SẢN PHẨM NỔI BẬT
svg/icon-bag.svg    # icon “Xem chi tiết”
svg/pin-icon.svg    # icon địa điểm cửa hàng
svg/verify-ic.svg   # icon xác nhận gửi thành công
svg/bg-noti.svg     # nền popup thông báo / nền mega menu (từ style.css của Givral)
icon/cart-empty.png # ảnh giỏ hàng rỗng
other/Ellipse-8.png # nền/trang trí
product/1200x630.jpg # ảnh chia sẻ social (OG image)
```

`manifest.txt` chứa liên kết nguồn của từng file nếu bạn cần đối chiếu.

## 11. Ảnh trang Giới thiệu, Tin tức & Chi tiết tin tức

```text
about/anh-cua-hang-01-01-600x855.jpg      # ảnh cửa hàng trang Giới thiệu
about/1440x600-02-1-1024x427.jpg          # banner "Hướng đến sức khỏe người tiêu dùng"
about/1440x600-01-1024x427.jpg            # banner "Ghé thăm hệ thống cửa hàng"
svg/miss-icon-1.svg, miss-icon-2.svg      # icon Tầm nhìn / Sứ mệnh
svg/icon-user.svg, icon-time.svg, icon-read.svg # meta bài viết (tác giả, thời lượng đọc, ngày đăng)
svg/bg-grid.svg                           # hoa văn nền dải sản phẩm trang Giới thiệu
svg/ship-icon.svg, store-icon.svg, return-icon.svg # dải chính sách trang chi tiết sản phẩm
banner/dat-ban-24h-ok.jpg                 # ảnh banner "Đặt bánh trước 24 giờ" trang Sản phẩm
news/*-600x*.jpg                          # ảnh card tin tức (bản 600px)
```
