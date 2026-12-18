# HỆ THỐNG QUẢN LÝ QUÂN SỐ ĐƠN VỊ — QĐNDVN

Tác giả: **Trần Hữu Doanh Hào**  
Hoạt động **100% ngoại tuyến (Offline)** trên **Android (APK)**, **Windows PC (.exe)** và **macOS (.dmg)**.

## Tính năng chính
1. **Điểm danh ngày nhanh gọn**:
   - Đánh dấu 1 chạm: Có mặt, Phép/TT, Viện, Công tác xa, Học xa, Khác.
   - Khi chọn mục **Khác**, ô nhập lý do cụ thể tự động mở ra và tổng hợp thẳng vào báo cáo.
   - Sao chép nhanh trạng thái ngày hôm trước.
2. **Thống kê & Báo cáo tự động**:
   - Bảng thống kê 19 cột chuẩn quân đội (Tổng QS, CM, VM, phân loại SQ/QNCN/HSQ/CS, lý do vắng).
   - Tự động sinh văn bản báo cáo quân số kèm lý do vắng cụ thể.
   - Xuất đa định dạng: **Word (.docx)**, **Excel (.csv)** và **In / PDF (A4 ngang)**.
3. **Quản lý danh sách quân nhân (Mẫu 6 cột chuẩn)**:
   - Cấu trúc: `TT | HỌ VÀ TÊN | CẤP BẬC | CHỨC VỤ | ĐƠN VỊ | GHI CHÚ`.
   - Hỗ trợ **Nhập từ file Word (.docx)**, file CSV/TXT hoặc dán trực tiếp từ Word/Excel.
   - Hỗ trợ **Tải file mẫu Word (.docx)** / mẫu CSV và **Xuất danh sách Word (.docx)** / CSV.
   - Sao lưu & khôi phục dữ liệu JSON.

## Hướng dẫn đóng gói 3 phiên bản tự động trên GitHub (không cần cài công cụ trên máy)
1. Giải nén file ZIP này trên máy tính.
2. Tạo 1 kho lưu trữ (Repository) mới trên [GitHub](https://github.com/new) (ví dụ: `QuanLyQuanSo-DonVi`).
3. Tải toàn bộ các tệp và thư mục bên trong lên GitHub (giữ nguyên thư mục `.github/workflows/build-all.yml`).
4. Vào tab **Actions** trên GitHub → chọn workflow **Build 3 Phiên Bản (Android APK + Windows EXE + macOS DMG)** → nhấn **Run workflow** (hoặc GitHub tự chạy ngay khi push lên nhánh `main`).
5. Đợi khoảng 5–8 phút để hệ thống biên dịch song song cả 3 hệ điều hành.
6. Vào mục **Releases** (bên phải trang chủ Repository) để tải về trọn bộ:
   - **Android**: `QuanLyQuanSo_Android.apk` (trên điện thoại bật *Cài đặt ứng dụng không rõ nguồn gốc* để cài).
   - **Windows PC**: `QuanLyQuanSo_Setup_Win64.exe` (bản cài đặt) hoặc `QuanLyQuanSo_Portable_Win64.exe` (mở chạy ngay).
   - **macOS**: `QuanLyQuanSo_Mac.dmg` (kéo vào Applications; lần đầu mở nhấn chuột phải → **Open** để bỏ qua cảnh báo Gatekeeper).
