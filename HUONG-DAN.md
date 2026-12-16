# Coway E-Learning v3 — Hướng dẫn nhanh

## Cấu trúc trang
| Trang | Nội dung |
|---|---|
| `index.html` | Đăng nhập (giao diện giống Coway University, font Inter) |
| `home.html` | **Giới thiệu chung** • Chương trình học (3 mảng) • **Đội ngũ EMA** (`home.html#ema`) • Tin tức mới |
| `learn.html` | **Chương trình học**: chọn mảng → lộ trình (thẻ có ảnh) → bài học → video + kiểm tra |
| `info.html` | **Tin tức & Tham khảo** (Coway Vina Hub, tài liệu, gửi câu hỏi) |
| `admin.html` | **Quản trị Admin** |

Nút **Hỗ trợ HP** góc phải dưới giữ nguyên (Trợ lý AI • Bộ Content • FAQ). Màu chủ đạo, link Apps Script, FormSubmit, Zalo, Fanpage, Hub, FAQ giữ nguyên.

## Phân quyền mảng (Cody • HP • Nội bộ)
- Admin → **Tài khoản & Phân quyền**: tick mảng cho từng tài khoản. Mảng không tick → học viên thấy **“Chưa được cấp quyền”**.
- Nhập hàng loạt: thêm cột thứ 6 `HP`, `CODY`, `NOIBO` (nhiều mảng: `CODY|NOIBO`).
- Tài khoản cũ chưa phân quyền dùng **Mảng mặc định** (mặc định HP) — đổi trong tab Mảng & Lộ trình.

## Lộ trình bắt buộc & nội dung
- Admin → **Mảng & Lộ trình**: đổi tên, mô tả, ảnh; bật/tắt **“Bắt buộc phải học & Pass”**; sắp xếp ↑↓; thêm/xóa lộ trình; tùy chọn **Học theo thứ tự**. Bấm **Lưu Mảng & Lộ trình**.
- Admin → **Bài học & Ngân hàng đề**: chọn lộ trình (theo mảng), thêm mô tả ngắn + ảnh cho từng bài. Video, Excel ngân hàng đề, điểm dừng giữ nguyên như cũ.
- Admin → **Trang chủ & Đội ngũ EMA**: sửa banner, đoạn giới thiệu, 3 điểm nổi bật, thành viên EMA.
- Ảnh: chọn trong thư viện `img/` hoặc dán link `https://...` (ví dụ ảnh chụp thật của đội ngũ).

## Lưu ý máy chủ (Google Apps Script)
- **Không cần sửa Apps Script.** Cấu hình mảng/lộ trình/phân quyền/trang chủ được lưu thành 1 dòng trong bảng Tin tức & Tham khảo với `type = sys_config`, `title = curriculum` (dùng action có sẵn `admin_save_news_ref`). **Không xóa dòng này.**
- Nếu Admin báo *“Máy chủ chưa giữ lại mục cấu hình”*: Apps Script đang lọc `type` chỉ cho `news`/`ref`. Hãy cho phép trả về cả `type = sys_config` trong `get_app_data` và `admin_get_all`.
- Bài học cũ (CAT01–CAT11) tự vào **mảng HP**, không mất dữ liệu, điểm hay tiến độ.
- Phân quyền được kiểm tra ở giao diện. Muốn chặn cả ở máy chủ: trong `get_app_data`, lọc `lessons` theo mảng của tài khoản.

## Xem thử không cần máy chủ
Để `GAS_API_URL: ''` trong `common.js` → chế độ demo (lưu trên trình duyệt). Tài khoản: `ADMIN / Coway@2026`, `HP001 / 123456`, `CODY01 / 123456`.
