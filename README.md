# 👥 Group Generator Pro

> UI nền tảng: **PhongDang UI (PDUI) v1.1.0** · profile `tool` · manifest tại `vendor/pdui/pdui-manifest.json`.

<div align="center">

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-2.0.0-emerald.svg)
![Status](https://img.shields.io/badge/status-active-success.svg)
![Language](https://img.shields.io/badge/languages-VI%20%7C%20EN-purple.svg)
![Design System](https://img.shields.io/badge/design%20system-PhongDang%20UI-indigo.svg)

**Công cụ chia nhóm ngẫu nhiên, cân bằng số lượng, ghim thành viên, kéo thả trực quan & xuất file Excel chuyên nghiệp.**  
Thiết kế chuẩn hóa theo **PhongDang UI Design System** (Vanilla HTML5 + CSS + JavaScript ES6+, Zero Dependencies), hỗ trợ Song ngữ Anh / Việt (i18n), Dark / Light Mode, Synthetic Web Audio API, Chế độ trình chiếu máy chiếu (Presentation Mode) và tương thích hoàn hảo trên mọi thiết bị.

🌐 **Subdomain:** [https://groups.phongdang.io.vn](https://groups.phongdang.io.vn)  
🏛️ **Hệ sinh thái:** [https://phongdang.io.vn](https://phongdang.io.vn)

</div>

---

## ✨ Tính Năng Nổi Bật

### 1. 🔀 Thuật Toán Chia Nhóm Cân Bằng (Balanced Random Grouping)
* **2 Chế độ phân chia:**
  * **Theo số nhóm (By Number of Groups):** Tùy chỉnh từ 2 đến 50 nhóm.
  * **Theo số người / nhóm (By Group Size):** Tùy chỉnh từ 2 đến 30 người / nhóm.
* Thuật toán phân bổ vòng tròn (Round-Robin) đảm bảo độ chênh lệch số lượng giữa các nhóm không quá 1 người.
* Hỗ trợ chuẩn hóa dữ liệu: **Lọc trùng (Dedup)** và **Chuẩn hóa chữ hoa (Title Case)** 1-click.

### 2. 📌 Ghim / Cố Định Vị Trí Thành Viên (Pin & Lock)
* Nhấn biểu tượng **Khóa (Lock)** `🔒` trên thẻ thành viên để ghim cố định người đó vào nhóm hiện tại.
* Khi bấm **Chia Lại (Reshuffle)**, các thành viên đã ghim sẽ **giữ nguyên nhóm**, chỉ các thành viên tự do mới được xếp lại.
* Nút **Bỏ ghim hết (Unpin All)** giúp gỡ nhanh toàn bộ ghim khi cần chia lại từ đầu.

### 3. 🖐️ Kéo Thả Trực Quan (Interactive Drag & Drop)
* Tự do kéo thả di chuyển thành viên giữa các nhóm hoặc đưa về danh sách **Chưa xếp chỗ (Unassigned Pool)**.
* Nút chuyển nhanh `➡️` (Chuyển sang nhóm kế tiếp) và `✕` (Gỡ khỏi nhóm).
* Vùng thả Highlight viền phát sáng và hiệu ứng âm thanh sống động.

### 4. 👑 Phân Vai Trò Tự Động (Role Assignment)
* Tự động hoặc thủ công chỉ định ngẫu nhiên các vai trò: **Trưởng nhóm (Leader)**, **Thư ký (Secretary)**, **Thuyết trình (Presenter)**, **Quản lý giờ (Timekeeper)**.
* Đổi tên nhóm linh hoạt theo 5 chủ đề: **Số thứ tự**, **Chữ cái A-Z**, **Màu sắc**, **Linh vật (Đại Bàng, Mãnh Hổ...)**, **Hành tinh**.

### 5. 🔊 Động Cơ Âm Thanh Web Audio (Synthetic Sound Engine)
* **100% Client-side & Zero Audio Files:** Không cần tải file MP3, hoạt động Offline hoàn hảo.
* Âm thanh mô phỏng xáo trộn bài (Shuffle whoosh & clicks), tiếng khóa ghim (Metallic tick), tiếng thả thẻ (Drop pop) và tiếng chúc mừng (Success fanfare).

### 6. 📺 Chế Độ Trình Chiếu Máy Chiếu (Classroom Presentation Mode)
* Phóng to toàn màn hình máy chiếu (`F` hoặc nút Trình Chiếu), tự động ẩn các thanh điều khiển phụ để học sinh/sinh viên quan sát rõ ràng từ xa.

### 7. 📊 Xuất Bảng Tính Excel, CSV & Sao Chép
* **Xuất Excel (.xlsx):** Tự động chia mỗi nhóm thành một cột riêng biệt, bao gồm vai trò và biểu tượng ghim.
* **Xuất CSV (.csv):** Chuẩn UTF-8 có BOM (mở trực tiếp không lỗi font tiếng Việt trên Excel).
* **Sao chép văn bản (Copy Text):** Định dạng văn bản đẹp mắt để gửi qua Zalo / Email / Microsoft Teams.
* **In kết quả (Print):** Bố cục tối ưu sẵn cho máy in giấy A4.

### 8. ⌨️ Hệ Thống Phím Tắt Tiện Lợi
| Phím tắt | Chức năng |
| :--- | :--- |
| `Space` / `G` | Chia nhóm / Xáo trộn lại (Generate / Reshuffle) |
| `F` | Bật / Tắt chế độ Trình Chiếu toàn màn hình |
| `R` | Xáo trộn lại các thành viên chưa ghim |
| `T` | Đổi chế độ Sáng / Tối (Light / Dark) |
| `L` | Đổi ngôn ngữ (Tiếng Việt 🇻🇳 / English 🇬🇧) |
| `Escape` | Thoát chế độ Trình Chiếu |

---

## 🛠️ Công Nghệ Sử Dụng

* **HTML5 / CSS3 / Vanilla JavaScript (ES6+)** — Tải trang tức thì dưới 40ms, không phụ thuộc framework nặng.
* **PhongDang UI Design System** — Hệ thống Design tokens, Glassmorphism, Dark/Light Mode.
* **Web Audio API** — Bộ dao động sóng âm Oscillator & Gain Node thời gian thực.
* **SheetJS (XLSX)** — Hỗ trợ xuất bảng tính Excel phía client (kèm bộ sinh XML Spreadsheet 2003 dự phòng offline).
* **`localStorage`** — Tự động lưu danh sách lớp, cấu hình nhóm và trạng thái phân bổ.

---

## 📂 Cấu Trúc Thư Mục

```
groupgenerator/
├── index.html            # Giao diện chính (Semantic HTML5)
├── css/
│   └── style.css         # PhongDang UI Design System, responsive & print styles
├── js/
│   ├── i18n.js           # Bộ từ điển song ngữ Anh / Việt
│   ├── sound.js          # Bộ tổng hợp âm thanh Web Audio API
│   ├── export.js         # Xuất Excel, CSV, Clipboard & In ấn
│   └── app.js            # Engine chia nhóm, Drag & Drop, phím tắt & trạng thái
├── .gitignore
└── README.md
```

---

## 📄 Bản Quyền
Phát triển bởi **Phong Đặng** (© 2026).  
Thuộc hệ sinh thái [phongdang.io.vn](https://phongdang.io.vn). Mã nguồn mở theo giấy phép [MIT](LICENSE).


## Hono trên Cloudflare Workers

Worker HTTP dùng Hono tại `worker/index.mjs`. File tĩnh được Cloudflare phục vụ
trực tiếp; chỉ đường dẫn động mới chạy Worker. Mỗi project deploy độc lập.

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm dev:worker     # thử Worker và assets trên máy
pnpm check:worker   # bundle thử, không publish
pnpm run deploy         # Wrangler tự build một lần trước khi deploy
```

Health của Worker: `/api/health`. Giữ `pnpm dev` cho workflow frontend hiện có.
Cấu hình domains và bindings nằm trong `wrangler.jsonc`; secrets dùng
`pnpm exec wrangler secret put TEN_SECRET`, không đưa vào file assets.

`pnpm build` chỉ copy danh sách file public sang `dist/`, tránh upload mã Worker, cấu hình và dependencies.
