# Logic gộp: Giang GoGi Quản Trị + Giang Agentic AI

Một quản trị duy nhất. **Quản trị Giang GoGi là gốc**: khung, menu, đăng nhập, vai trò, kho dữ liệu, nhật ký giữ nguyên. Giang Agentic AI (đội 18 agent làm marketing và bán hàng) gắn vào thành các màn mới, đọc và ghi thẳng vào kho của quản trị ở những chỗ hai hệ thống trùng nhau.

## 1. Nguyên tắc

1. **Một nguồn cho mỗi loại dữ liệu.** Thứ gì quản trị đã có (khóa học, giá, khách, đơn, học viên, vai trò) thì phần AI đọc từ đó, không giữ bản sao.
2. **Phần AI chỉ giữ thứ quản trị chưa có**: agent, tác vụ, nội dung mạng xã hội, chat, bình luận, chiến dịch quảng cáo, luật quảng cáo, hội đồng, cài đặt AI.
3. **Việc đụng tới tiền luôn chờ duyệt**, dù agent ở mức tự chủ nào. Có nút dừng khẩn cấp cho từng nhóm việc.
4. **Không nhập lại.** Khách nóng từ chat thành Liên hệ tư vấn và Đơn hàng thật; bài SEO thành Bài viết thật của web.

## 2. Menu hợp nhất (11 nhóm, 71 màn)

| Nhóm | Màn của quản trị (giữ nguyên) | Màn AI thêm vào |
|---|---|---|
| Tổng quan | Bảng điều khiển, Báo cáo, Bản đồ kết nối | **Trung tâm AI Agent**, **Đo lường marketing** |
| Bán hàng | Đơn hàng, Liên hệ tư vấn, Lịch hẹn, Chăm sóc tự động, Báo giá, Hóa đơn, Mã giảm giá, Mã kích hoạt, Affiliate | **Hộp thư khách hàng** (ngay sau Liên hệ tư vấn) |
| Học viên | 7 màn | |
| Khóa và sản phẩm | 8 màn | |
| Trang web | Menu, Nội dung web, Banner, Bài viết, Tài nguyên, Đánh giá | **SEO Agent** (ngay sau Bài viết) |
| Khu học viên | 4 màn | |
| **AI Điều hành** | | Bản đồ điều phối, Agent và tác vụ, Duyệt và phê duyệt, Hội đồng Agent, Mục tiêu và DNA, Kế hoạch nội dung, Lái tự động, Kho tri thức và Brain, Skill và nhân viên MKT |
| **AI Nội dung và kênh** | | Nội dung, Sản xuất video, Đăng bài, Trinh sát nội dung, Kênh đăng |
| **AI Chăm khách** | | Kịch bản chốt đơn, Chăm khách từ bình luận, Follow-up Zalo, Email marketing |
| **AI Quảng cáo** | | AI Agent Ads, Tạo chiến dịch nhanh, Thống kê quảng cáo |
| Hệ thống | Vai trò và nhân sự, Cài đặt, Dữ liệu cá nhân, API và nhật ký | **Cài đặt AI**, **Trung tâm tích hợp**, **Cổng AI (MCP)**, **Jev System One**, **Lịch sử hoạt động AI** |

Màn nào cũng có dòng đầu "Nối với": thuộc nhóm nào, dữ liệu đi tới hoặc lấy từ màn nào của quản trị.

## 3. Dữ liệu dùng chung

| Dữ liệu | Nguồn duy nhất | Phần AI dùng thế nào |
|---|---|---|
| Sản phẩm, giá | Khóa học (giá bán là giá khuyến mãi nếu còn hạn) | DNA không còn danh sách sản phẩm riêng. Chat Agent báo đúng giá bán. Quảng cáo, nội dung, kịch bản chốt đơn đều gắn một khóa |
| Lịch lớp | Lớp và vé | Bot trả lời "lớp gần nhất", Kế hoạch nội dung hiện lịch khai giảng trên lịch đăng |
| Mã giảm giá | Mã giảm giá (chỉ mã đang bật, còn hạn) | Bot nhắc mã khi khách hỏi ưu đãi, kịch bản chốt đơn điền mã tự động |
| Hỏi đáp | Nội dung trang web, Hỏi đáp | Kho tri thức của agent, Chat Agent trả lời bằng đúng câu này |
| Khách hỏi tư vấn | Liên hệ tư vấn | Nút "Đưa vào Liên hệ tư vấn" trong Hộp thư tạo liên hệ thật, nguồn "Chat … (AI Agentic)" |
| Đơn hàng | Đơn hàng | Nút "Tạo đơn" trong Hộp thư tạo đơn thật (đúng lệnh tạo đơn của nhân viên), ghi nguồn theo kênh chat |
| Học viên, tài khoản | Học viên | Hộp thư nhận ra khách đã có tài khoản theo số điện thoại, hiện số đơn và tiền đã trả |
| Người nhận email | Học viên, Đơn hàng, Liên hệ tư vấn | Đoạn khách tính trực tiếp, không có danh sách nhập tay |
| Khách cần nhắc Zalo | Đơn chờ chuyển khoản, Liên hệ chưa mua, Học viên mới | Số người tính trực tiếp. Báo trùng nếu Chăm sóc tự động cùng việc đang bật |
| Doanh thu | Đơn hàng đã thanh toán | Thống kê quảng cáo tính ROAS bằng đơn thật theo kênh nguồn và khóa. Đo lường marketing nối tầng AI với tầng đơn, học viên |
| Bài viết web | Bài viết | Bài SEO duyệt xong chép sang Bài viết ở trạng thái nháp, người có quyền đăng bấm đăng |
| Tên, thông tin web | Nội dung trang web | DNA hiện tên, khẩu hiệu đang ở web |
| Vai trò | Vai trò và nhân sự | 5 nhóm quyền AI thêm vào bảng quyền chung |
| Việc cần làm | Chuông và Bảng điều khiển | Thêm: AI chờ duyệt, tin nhắn cần người, bình luận hỏi giá, tác vụ lỗi |

## 4. Quyền AI theo vai trò

Năm nhóm quyền mới: `ai` (điều hành), `aicontent` (nội dung), `aicrm` (chăm khách), `aiads` (quảng cáo), `aisys` (tích hợp, dừng khẩn cấp).

| Vai trò | Được cấp |
|---|---|
| Chủ sở hữu | Tất cả |
| Quản trị viên | Tất cả, trừ sửa tích hợp hệ thống |
| Chăm sóc và bán hàng | Xem điều hành, chat, bình luận, Zalo, email, xem quảng cáo |
| Quản lý nội dung | Xem điều hành, giao việc, nội dung, video, đăng bài |
| Kế toán | Xem điều hành, xem quảng cáo |
| Kiểm duyệt cộng đồng | Duyệt việc của AI, xem nội dung và chăm khách |
| Giảng viên, Học viên | Không thấy phần AI |

Quyền nằm chung bảng với quyền quản trị, sửa ở Vai trò và nhân sự.

## 5. Dòng chảy chính

```
Quảng cáo / bài đăng ──► Bình luận, tin nhắn ──► Hộp thư khách hàng (Chat Agent trả lời bằng giá thật)
                                                   │
                                   ┌───────────────┴───────────────┐
                                   ▼                               ▼
                          Liên hệ tư vấn (quản trị)        Tạo đơn (quản trị)
                                   │                               │
                                   └──────────► Đơn đã thanh toán ─┴─► Cấp quyền học ─► Học viên
                                                       │
                                                       ▼
                          Thống kê quảng cáo, Đo lường marketing (ROAS bằng tiền thật)

Agent viết ──► Duyệt và phê duyệt ──► Lịch đăng ──► Đăng bài
          └─ Bài SEO ──► Bài viết của web (nháp)
Sếp từ chối kèm lý do ──► Feedback Agent ghi bài học ──► lần sau agent tránh
```

## 6. Chỗ chưa thật (bản chạy thử)

- Không có máy chủ: dữ liệu lưu trong trình duyệt của máy đang mở. Phần quản trị lưu ở kho của quản trị, phần AI lưu ở kho `ag_kho`, sao lưu riêng ở Cài đặt AI.
- Agent chạy mô phỏng tiến độ. Agent thật (Claude Code CLI, Chrome Flow, Meta, TikTok, Zalo, Resend) chạy trong Giang Agentic AI trên máy, mỗi màn có nút **Bản chạy thật** mở đúng màn đó ở `http://localhost:5173`.
- Kênh đăng, quảng cáo, Zalo, email: mô phỏng, không gửi gì ra ngoài. Khóa MCP trong file là khóa mẫu.
- Liên hệ tư vấn và Đơn hàng tạo từ Hộp thư là thật trong kho quản trị của file (cùng chỗ với dữ liệu mẫu của quản trị).
