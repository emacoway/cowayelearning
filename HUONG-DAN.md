# Coway E-Learning v3 — Hướng dẫn nhanh

## Cấu trúc trang
| Trang | Nội dung |
|---|---|
| `index.html` | Đăng nhập (giao diện giống Coway University, font Inter) |
| `home.html` | **Giới thiệu chung** • Chương trình học (3 mảng) • Tin tức mới — hiện ngay khi mở trang |
| `ema.html` | **Đội ngũ EMA**: giới thiệu, sứ mệnh, mục tiêu, thành viên, ảnh Đào tạo • Vinh danh • Hoạt động |
| `learn.html` | **Chương trình học**: chọn mảng → lộ trình (thẻ có ảnh) → bài học → video + kiểm tra |
| `info.html` | **Tin tức & Tham khảo** (Coway Vina Hub, tài liệu, gửi câu hỏi) |
| `admin.html` | **Quản trị Admin** |

Nút **Hỗ trợ HP** góc phải dưới giữ nguyên (Trợ lý AI • Bộ Content • FAQ). Màu chủ đạo, link Apps Script, FormSubmit, Zalo, Fanpage, Hub, FAQ giữ nguyên.

## Giao diện (Admin › Trang chủ & Giao diện)
- **Banner trượt ngang** đầu trang chủ: thêm / xóa / sắp xếp banner. Mỗi banner chọn ảnh nền toàn khung (khuyên dùng ảnh ngang khoảng 1920×640) hoặc màu nền + ảnh minh họa bên phải, chữ trắng hoặc chữ đậm, nút bấm dẫn tới trang nào. Có ô **Xem trước** ngay bên dưới.
- **Logo & biểu tượng tab:** bấm ô ảnh để chọn, dán link, hoặc **tải ảnh nhỏ từ máy** (tự thu nhỏ). Tick “Logo đã có chữ” nếu logo đã gồm chữ Coway.
- **Ảnh nền trang đăng nhập:** đổi trong cùng mục. Máy đã từng đăng nhập sẽ thấy ảnh mới. Máy mới hoàn toàn dùng `LOGIN_BG_URL` và `LOGO_URL` trong `common.js` (để trống = mặc định).
- **Nền các phần** Giới thiệu chung / Chương trình học / Tin tức mới: chọn màu, hoặc ảnh nền + % lớp phủ để chữ dễ đọc.
- **Ảnh tin tức:** khi đăng tin, bấm ô ảnh để chọn ảnh riêng. Tin đã đăng: bấm ảnh nhỏ bên cạnh tiêu đề để đổi.
- **Cách dùng ảnh của bạn:** (1) Google Drive → chia sẻ “Bất kỳ ai có đường liên kết” → dán link; hoặc (2) tải ảnh lên thư mục `img/` trên GitHub rồi dán `img/ten-anh.jpg`. Muốn thay hẳn ảnh có sẵn, tải ảnh mới đè lên đúng tên file cũ trong `img/`.

## Thêm / bớt mảng
- Admin → **Mảng & Lộ trình** → **+ Thêm mảng** → nhập tên (VD: Kế toán) → chọn ảnh, thêm lộ trình → **Lưu Mảng & Lộ trình**. Mã mảng tự tạo từ tên (hiện dưới tiêu đề “Thông tin mảng”).
- Nút ◀ ▶ đổi thứ tự mảng; **Xóa mảng** xóa mảng cùng các lộ trình của nó (bài học vẫn còn, chuyển sang lộ trình khác được).
- Mảng **CT & LT** (kỹ thuật viên lắp đặt & sửa chữa) đã được thêm sẵn với 6 lộ trình gợi ý — sửa lại cho đúng thực tế.
- Trang chủ hiện 3 mảng một lúc; có nhiều hơn thì xuất hiện **nút tam giác** ◀ ▶ để xem các mảng còn lại (điện thoại: vuốt ngang).
- Trang Chương trình học hiện ngay tiến độ của mảng đang chọn; đổi mảng bằng nút **Đổi mảng ▾** ở góc phải tiêu đề.

## Phân quyền mảng
- Admin → **Tài khoản & Phân quyền**: tick mảng cho từng tài khoản. Mảng không tick → học viên thấy **“Chưa được cấp quyền”**.
- Nhập hàng loạt: cột thứ 6 ghi mã hoặc tên mảng, ví dụ `HP`, `CODY`, `NOIBO`, `CT & LT` (nhiều mảng: `CODY|CT & LT`).
- Tài khoản cũ chưa phân quyền dùng **Mảng mặc định** (mặc định HP) — đổi trong tab Mảng & Lộ trình.

## Lộ trình bắt buộc & nội dung
- Admin → **Mảng & Lộ trình**: đổi tên, mô tả, ảnh; bật/tắt **“Bắt buộc phải học & Pass”**; sắp xếp ↑↓; thêm/xóa lộ trình; tùy chọn **Học theo thứ tự**. Bấm **Lưu Mảng & Lộ trình**.
- Admin → **Bài học & Ngân hàng đề**: chọn lộ trình (theo mảng), thêm mô tả ngắn + ảnh cho từng bài. Video, Excel ngân hàng đề, điểm dừng giữ nguyên như cũ.
- Admin → **Trang chủ**: sửa banner, đoạn giới thiệu, 3 điểm nổi bật.
- Admin → **Đội ngũ EMA**: tiêu đề, giới thiệu, sứ mệnh, mục tiêu, thành viên (ảnh, vai trò, Zalo, email) và 3 bộ ảnh Đào tạo / Vinh danh / Hoạt động. Ảnh mặc định chỉ là ảnh minh họa — thay bằng ảnh thật.
- Ảnh: chọn trong thư viện `img/`, dán link `https://...`, hoặc dán link **Google Drive** (file chia sẻ “Bất kỳ ai có đường liên kết” — tự đổi sang link hiển thị). Ảnh tải lên GitHub nên đặt tên không dấu, không khoảng trắng, ví dụ `img/ema/dao-tao-01.jpg`.

## Lưu ý máy chủ (Google Apps Script)
- **Không cần sửa Apps Script.** Cấu hình (mảng, lộ trình, phân quyền, trang chủ, EMA) được lưu thành vài mục **Tài liệu tham khảo** tên *“Cấu hình hệ thống 1/n — không xóa”* (nội dung bắt đầu bằng `CWCFG1|`). Các mục này tự ẩn với học viên. **Không xóa, không sửa tay.**
- Mỗi lần bấm Lưu, hệ thống tự kiểm tra lại máy chủ, tự chia nhỏ nếu máy chủ cắt bớt nội dung, rồi xóa bản cũ. Lần lưu đầu có thể mất 10–30 giây; nút sẽ hiện “Đang lưu 3/7...”.
- Nếu vẫn báo lỗi: gửi file Apps Script (Code.gs) cho người hỗ trợ kỹ thuật để chỉnh trực tiếp.
- Bài học cũ (CAT01–CAT11) tự vào **mảng HP**, không mất dữ liệu, điểm hay tiến độ.
- Phân quyền được kiểm tra ở giao diện. Muốn chặn cả ở máy chủ: trong `get_app_data`, lọc `lessons` theo mảng của tài khoản.

## Xem thử không cần máy chủ
Để `GAS_API_URL: ''` trong `common.js` → chế độ demo (lưu trên trình duyệt). Tài khoản: `ADMIN / Coway@2026`, `HP001 / 123456`, `CODY01 / 123456`.
