# Giang CRM Quản Trị Agentic

Quản trị hợp nhất: **quản trị web học Giang GoGi** (khóa học, đơn hàng, học viên, trang web) và **đội AI Agent của Giang Agentic AI** (nội dung, chat khách, quảng cáo, đo lường) trong **một file HTML**.

**Cách mở:** bấm đúp `Giang-CRM-Quan-Tri-Agentic.html`. Không cần cài gì, không cần mạng. Chọn một vai ở "Vào thử theo vai trò".

![Bảng điều khiển](anh/1-bang-dieu-khien.jpg)

## Gộp thế nào

Quản trị Giang GoGi là gốc, giữ nguyên 41 màn. Phần AI thêm **30 màn** và **dùng chung dữ liệu** với quản trị, không có danh sách thứ hai:

- Chat Agent trả lời bằng **giá bán, lịch lớp, mã giảm giá, hỏi đáp** lấy từ quản trị.
- Khách nóng trong Hộp thư bấm một nút là thành **Liên hệ tư vấn** hoặc **Đơn hàng thật**.
- Bài SEO duyệt xong chép sang **Bài viết** của web.
- ROAS quảng cáo tính bằng **đơn đã thanh toán** ở Đơn hàng.
- Quyền AI nằm chung bảng **Vai trò và nhân sự**.

Chi tiết từng chỗ nối: [LOGIC-GOP.md](LOGIC-GOP.md).

| Trung tâm AI Agent | Hộp thư khách hàng |
|---|---|
| ![Trung tâm AI](anh/2-trung-tam-ai.jpg) | ![Hộp thư](anh/3-hop-thu.jpg) |
| **Đo lường marketing** | **Duyệt và phê duyệt** |
| ![Đo lường](anh/4-do-luong.jpg) | ![Duyệt](anh/5-duyet.jpg) |
| **Nội dung** | **Thống kê quảng cáo** |
| ![Nội dung](anh/6-noi-dung.jpg) | ![Thống kê quảng cáo](anh/7-thong-ke-ads.jpg) |
| **Bản đồ điều phối** | **Khung điện thoại** |
| ![Điều phối](anh/8-dieu-phoi.jpg) | ![Điện thoại](anh/9-dien-thoai.jpg) |

## Trong file có gì

| Phần | Nội dung |
|---|---|
| Menu | 11 nhóm, 71 màn. 4 nhóm mới: AI Điều hành, AI Nội dung và kênh, AI Chăm khách, AI Quảng cáo. Màn AI cũng nằm đúng chỗ trong nhóm cũ: Trung tâm AI và Đo lường ở Tổng quan, Hộp thư ở Bán hàng, SEO Agent ở Trang web, Cài đặt AI và tích hợp ở Hệ thống |
| Đội agent | 18 agent, 12 nhóm việc, 100 skill, 3 luật quảng cáo, lấy đúng cấu hình của Giang Agentic AI |
| Mức tự chủ | L0 chỉ đề xuất, L1 làm nháp chờ duyệt, L2 tự làm trong giới hạn, L3 tự làm hết. Việc đụng tới tiền luôn chờ duyệt |
| Jev | Chặn câu bị cấm theo DNA trong mọi bài, tin nhắn; phân loại bình luận |
| Dừng khẩn cấp | Nút đỏ trên thanh đầu: dừng quảng cáo, đăng bài, trả lời khách, email, hoặc tất cả |
| Vai trò | 8 vai vào thử, mỗi vai thấy phần AI khác nhau (bán hàng thấy chat, nội dung thấy video, giảng viên không thấy AI) |
| Thanh chuyển | Người dùng · Quản trị và Laptop · Điện thoại như bản quản trị gốc, màn AI cũng chạy trong khung điện thoại |
| Bản chạy thật | Màn AI nào cũng có nút mở đúng màn đó trong Giang Agentic AI đang chạy trên máy (`http://localhost:5173`) |

## Còn là bản chạy thử

- **Dữ liệu là mẫu**, lưu trong trình duyệt của máy đang mở. Sao lưu phần quản trị ở Cài đặt, phần AI ở Cài đặt AI.
- **Agent chạy mô phỏng.** Viết bài, dựng video, đăng bài, chạy quảng cáo, gửi Zalo và email thật làm trong Giang Agentic AI trên máy. File này không gửi gì ra ngoài.
- **Chưa có máy chủ, chưa khóa thật.** Ai có file là vào thử được mọi vai. Không dùng file này để nhận khách hay tiền thật.

## Nguồn và cách đóng gói lại

| Tệp | Việc |
|---|---|
| `nguon/agentic-1.js` | Quyền, menu hợp nhất, kho AI, dữ liệu mẫu, Chat Agent, Jev |
| `nguon/agentic-2.js` | Trung tâm AI, điều phối, agent, duyệt, hội đồng, DNA, kế hoạch, lái tự động |
| `nguon/agentic-3.js` | Nội dung, video, đăng bài, trinh sát, SEO, kênh, hộp thư, chốt đơn, bình luận, Zalo, email |
| `nguon/agentic-4.js` | Quảng cáo, đo lường, tri thức, skill, tích hợp, MCP, Jev, nhật ký, cài đặt AI, nối khung |
| `nguon/agentic.css` | Giao diện phần AI, dùng biến màu của quản trị nên sáng tối đều đúng |
| `nguon/agentic-goc.json` | Cấu hình đội agent lấy từ Giang Agentic AI (không có dữ liệu khách, không có token) |
| `nguon/dong-goi.py` | Gói: chạy bộ gói một file của Giang GoGi rồi chèn phần AI |
| `nguon/thu.mjs` | Thử bằng Chrome thật, tắt mạng |

```powershell
node nguon/lay-agentic.mjs
```
Lấy lại cấu hình agent khi Giang Agentic AI đang chạy (cổng 8787). Không bắt buộc.

```powershell
python -X utf8 nguon/dong-goi.py
```
Gói lại file. Cần thư mục `giang-gogi-site` đã dựng nằm cạnh thư mục này (hoặc truyền đường dẫn làm tham số).

```powershell
node nguon/thu.mjs 1440 900 --anh
```
Thử 15 việc: đủ 71 màn mở được, chat sang Liên hệ và Đơn hàng thật, Jev chặn câu cấm, duyệt ngân sách không vượt trần, dừng khẩn cấp, quyền theo vai, khung điện thoại, đóng mở lại còn dữ liệu. `--anh` chụp lại ảnh trong `anh/`.

Biểu tượng mới lấy từ [Lucide](https://lucide.dev) (giấy phép ISC).
