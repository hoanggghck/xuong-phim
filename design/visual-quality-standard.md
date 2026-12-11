# Chuẩn Đánh Giá Chất Lượng Hình Ảnh (Visual Quality Standard)

Tài liệu này quy định chuẩn mỹ thuật, thông số kỹ thuật và thang điểm kiểm tra trực quan (Visual QA) cho mọi phim dựng bằng `toonscript` (bao gồm series `chuyen-tinh-hoang-van` và các phim ngắn trong `examples/`).

> **Bộ 3 chuẩn QA của dự án:** Tài liệu này chấm **khung hình tĩnh** (nền, ánh sáng, bố cục, độ sạch nét). Phần **chuyển động, gắn kết biểu cảm/phụ kiện theo xương nhân vật và đạo cụ tương tác** chấm theo [animation-quality-standard.md](animation-quality-standard.md); phần **âm thanh** chấm theo [audio-quality-standard.md](audio-quality-standard.md).

Mục tiêu cốt lõi: **loại bỏ tình trạng "lệch mật độ chi tiết"** (nền quá cầu kỳ trong khi đạo cụ/nhân vật quá thô, hoặc cảnh này vẽ tay nhưng cảnh kia hình hộp phẳng) để toàn bộ phim trông thống nhất như cùng một studio sản xuất.

---

## 1. Nguyên tắc Phân tầng 3 Lớp (3-Plane Visual Hierarchy)

Trong hoạt hình 2D kết hợp (phông nền minh họa + đạo cụ code + nhân vật `peg`), độ rõ nét và độ tương phản phải đi từ **cao nhất ở nhân vật** xuống **êm nhất ở nền**:

| Tầng | Vai trò | Mật độ chi tiết | Nét viền (ở scale 1, hệ 1280×720) | Tô bóng & Màu sắc |
|---|---|---|---|---|
| **Tầng 1 — Nhân vật (Hero)** | Điểm nhìn chính, truyền tải biểu cảm | Gọn, sạch, dễ đọc biểu cảm ngay lập tức | `2.4–2.7 px`, màu mực nâu ấm `#2b2421` | Cel-shading 2 tông (sáng/tối) + bóng dưới cằm + dải bóng tóc + phản sáng mắt/kính. Tương phản & độ bão hòa **cao nhất (100%)**. |
| **Tầng 2 — Đạo cụ tương tác (Props)** | Bàn, ghế, giường, sofa, xe máy, cửa, laptop… | Trung bình — khớp với độ tròn và mềm của nhân vật | `1.8–2.2 px`, màu `#2b2421` hoặc `#3a2d26` | **Bắt buộc tối thiểu 2 tông màu** (mặt sáng + cạnh tối/bóng đổ) + **bóng tiếp đất mềm**. Không vẽ khối 1 màu bệt, không viền răng cưa thô. |
| **Tầng 3 — Phông nền (Background)** | Không gian & tâm trạng cảnh | Đủ kể chuyện nhưng không tranh tiêu điểm | `0–1.5 px` hoặc nét màu mềm cùng tông | Tương phản & độ bão hòa **thấp hơn nhân vật 15–25%**; có thể phủ lớp không khí/làm mềm nhẹ để đẩy nền ra sau. |

> **Quy tắc vàng:** Không bao giờ để nền chi tiết và sắc nét hơn nhân vật/đạo cụ, và không để đạo cụ đặt ngay cạnh nền vẽ tay bị lộ là hình khối phẳng 1 màu.

---

## 2. Thang Điểm Đánh Giá (100 điểm — 6 Tiêu chí)

Chấm trên bộ khung hình đại diện (**tối thiểu 1 khung hình cho mỗi bối cảnh + 1 khung có thoại + 1 khung có phụ đề + 1 khung thẻ đồ họa**).

- **Đạt chuẩn xuất bản:** Tổng **≥ 85 / 100** và **không tiêu chí nào dưới 70%** điểm tối đa.
- **Cần chỉnh sửa trước khi render full:** Tổng **70–84** hoặc có tiêu chí dưới 70%.
- **Không đạt (làm lại bố cục/art):** Tổng **< 70**.

### A. Đồng nhất mật độ chi tiết & Phân tầng tiêu điểm — **25 điểm** *(tối thiểu đạt: 18)*
- [ ] **(8đ)** Phông nền, đạo cụ và nhân vật tuân thủ đúng nguyên tắc 3 tầng; mắt người xem tập trung vào mặt nhân vật trước tiên.
- [ ] **(9đ)** Các đạo cụ vẽ bằng code (giường, bàn, ghế, xe, sofa, cây, cửa…) có độ hoàn thiện tương xứng với nền (đường cong tự nhiên, tối thiểu 2 tông sáng/tối, không thô cứng).
- [ ] **(8đ)** Toàn bộ các cảnh trong cùng một tập phim thống nhất một ngôn ngữ mỹ thuật (không pha trộn đột ngột giữa nền tranh màu nước và nền hình hộp phẳng).

### B. Ánh sáng, Bảng màu & Hòa sắc chung — **20 điểm** *(tối thiểu đạt: 14)*
- [ ] **(8đ)** Nền, đạo cụ và nhân vật chia sẻ **cùng một tông ánh sáng môi trường** (ví dụ: cảnh đêm nhuộm ánh xanh tím nhẹ lên cả nhân vật và chăn giường; cảnh nắng gắt/hoàng hôn phủ ánh ấm chung).
- [ ] **(6đ)** Hướng sáng nhất quán (nguồn sáng chính từ cửa sổ/đèn khớp với vùng sáng và hướng đổ bóng).
- [ ] **(6đ)** Bảng màu gọn gàng (1 màu chủ đạo + 1 màu phụ + 1 màu nhấn), không dùng màu chói gắt hoặc đen tuyền lạnh `#000000` làm nét mực.

### C. Tiếp đất, Tỷ lệ & Bố cục không gian — **20 điểm** *(tối thiểu đạt: 14)*
- [ ] **(7đ)** Đường chân trời / mép sàn của nền khớp tuyệt đối với tọa độ chân nhân vật (`y`) và đồ nội thất (`depth`), không có cảm giác lơ lửng hoặc đứng lên tường.
- [ ] **(7đ)** Mọi nhân vật và đạo cụ đặt trên sàn đều có **bóng tiếp đất mềm** (radial gradient) đúng vị trí.
- [ ] **(6đ)** Không có va chạm bố cục: đồ vẽ code (đồng hồ, bảng chữ, câu đối, cửa, đèn) không đè cắt ngang chi tiết đã vẽ sẵn trên ảnh nền.

### D. Độ sạch nét vẽ & Kỹ thuật xuất hình — **15 điểm** *(tối thiểu đạt: 11)*
- [ ] **(6đ)** Không có lỗi render hình học: mất gọng kính, đường viền thừa trong hình ghép (mây, bong bóng thoại), mép hộp gradient bị lộ đường cắt vuông.
- [ ] **(5đ)** Khi camera zoom cận (`zoom ≥ 1.8`), ảnh nền không bị vỡ hạt rõ rệt và đường nét nhân vật vẫn sắc mịn.
- [ ] **(4đ)** Xuất chuẩn **Full HD 1920×1080**, `30 fps`, H.264 (`crf ≤ 20`, `yuv420p`).

### E. Typography, Bong bóng thoại & Phụ đề — **10 điểm** *(tối thiểu đạt: 7)*
- [ ] **(5đ)** Bong bóng thoại liền khối với đuôi (không lộ đường kẻ ngang), có đổ bóng mềm, không che mặt nhân vật hoặc bảng chữ quan trọng; chữ có lề trong tối thiểu `14–18 px`.
- [ ] **(5đ)** Phụ đề và thẻ tên dễ đọc trên mọi nền (phụ đề dùng dải gradient tối mượt, không viền đen cứng; chữ có viền/bóng rõ nét, dấu tiếng Việt không bị cắt).

### F. Sức sống khung hình & Hiệu ứng môi trường — **10 điểm** *(tối thiểu đạt: 7)*
- [ ] **(5đ)** Các cảnh có chiều sâu không khí phù hợp tâm trạng (bụi nắng, hơi cà phê, hoa rơi, mưa rơi, pháo giấy, sao đêm, sóng nhiệt…).
- [ ] **(5đ)** Mật độ hạt tiết chế, không gây rối khung hình và không che mờ biểu cảm hay chữ.

---

## 3. Thông số Kỹ thuật Chuẩn (`toonscript`)

| Hạng mục | Quy chuẩn |
|---|---|
| Độ phân giải xuất | `1920 × 1080` (`outScale = 1.5` từ hệ tọa độ gốc `1280 × 720`), `30 fps` |
| Màu nét mực chuẩn | `#2b2421` (nâu espresso ấm), tránh `#000000` thuần |
| Độ dày nét (hệ 1280×720) | Nhân vật `2.7 px` · Đạo cụ `1.8–2.2 px` · Viền bong bóng thoại `2.2–2.6 px` |
| Vùng an toàn phụ đề | `y = 610..720` (dải gradient tối dần từ `opacity 0` → `0.82`, chữ tại `y ≈ 672`) |
| Vùng an toàn tiêu đề / thẻ | Cách mép màn hình tối thiểu `32 px`, không đè lên đầu nhân vật chính |
| Bóng tiếp đất | Radial gradient mềm (`rgba(38, 28, 22, 0.28)` → `0`), không dùng oval đặc cứng |

---

## 4. Chuẩn Tạo Phông Nền AI (Art Bible cho Image Generation)

Khi sinh ảnh nền mới bằng Google Image Generation, **luôn giữ cố định phong cách** để khớp với nhân vật `peg` và đạo cụ vector:

1. **Phong cách bắt buộc:** *Clean 2D cel-shaded cartoon background* (kiểu *Hilda* / *Bluey* / storybook cel-shaded sạch) — mảng màu rõ ràng, đổ bóng mềm 2–3 lớp, **tránh nhiễu giấy màu nước quá nặng hoặc chi tiết siêu thực** dễ làm lệch tông với nhân vật.
2. **Góc máy:** Phối cảnh sân khấu 2D nhìn thẳng ngang (*flat side-on 2D animation stage perspective*), tường và sàn chia ngang song song mép màn hình.
3. **Khớp đường chân sàn:** Ghi rõ tỷ lệ tường/sàn khớp đúng tọa độ set trong code:
   - Sàn tại `y = 440` → tỷ lệ tường `61%` / sàn `39%`
   - Sàn tại `y = 470` → tỷ lệ tường `65%` / sàn `35%`
   - Sàn tại `y = 560` → tỷ lệ tường `78%` / sàn `22%`
   - Sàn tại `y = 600` → tỷ lệ tường `83%` / sàn `17%`
4. **Chừa không gian sạch:** Ghi rõ **NO PEOPLE, NO CHARACTERS, NO TEXT, NO LETTERS** và để trống hoàn toàn khu vực đặt đạo cụ tương tác (bàn, ghế, giường, sofa, đường chạy xe).

---

## 5. Quy trình Visual QA Trước Khi Render Full Video

Luôn chạy theo 4 bước sau mỗi khi tạo tập mới hoặc chỉnh sửa art:

```powershell
# 1. Sinh kịch bản và kiểm tra schema / thời lượng
node <script>.gen.mjs
.\node_modules\.bin\tsx.cmd src/cli.ts check <script>.yaml

# 2. Chụp khung hình đại diện toàn tập (mỗi 30s = 900 frames) + các cảnh trọng tâm
.\node_modules\.bin\tsx.cmd src/cli.ts frames <script>.yaml --every 900 -d <qa-dir>
.\node_modules\.bin\tsx.cmd src/cli.ts still <script>.yaml -t <seconds> -o <qa-dir>/key.png
```

3. **Duyệt mắt từng khung hình** theo 6 tiêu chí ở Mục 2 và ghi điểm.
4. **Chạy thêm Animation QA** theo [animation-quality-standard.md](animation-quality-standard.md) (bước từng frame tại các đoạn có chuyển động để kiểm tra gắn kết biểu cảm/phụ kiện theo xương và chất lượng đạo cụ tương tác).
5. **Sửa toàn bộ lỗi phát hiện → chụp lại đúng các khung đã sửa để xác nhận → mới render full MP4.**

---

## 6. Danh mục Lỗi Thường Gặp (Đã ghi nhận trong dự án)

| Lỗi đã gặp | Nguyên nhân | Cách phòng tránh chuẩn |
|---|---|---|
| Mất viền gọng kính nhân vật | Gọi `ctx.beginPath()` bên trong `ctx.save()/clip()/restore()` ghi đè path hiện tại trước khi `stroke()` | Tách hàm trace path và gọi lại trước khi `stroke()`, hoặc dùng `Path2D` riêng |
| Mây trong suốt bị lộ viền tròn chồng nhau | Vẽ nhiều `arc` rời trên 1 path khi `opacity < 1` | Vẽ silhouette mây bằng 1 đường Bezier khép kín duy nhất |
| Đuôi bong bóng thoại có đường kẻ ngang cắt qua | Stroke hình chữ nhật và tam giác đuôi riêng lẻ rồi fill đè không đủ | Stroke cả 2 phần trước, sau đó fill đè lên toàn bộ phần nối |
| Lộ khung hình chữ nhật quanh quầng sáng / bóng mây | Hộp `gradient` radial hẹp hơn bán kính tỏa sáng | Dùng hộp vuông đủ rộng để màu tan về `opacity: 0` trước khi chạm biên |
| Nền tối ban đêm nhưng nhân vật & chăn sáng rực như ban ngày | Lớp phủ đêm chỉ vẽ phía sau nhân vật | Phủ lớp ánh sáng môi trường (`depth` cao hơn nhân vật/đạo cụ, thấp hơn phụ đề/thoại) |
| Chữ câu đối / biển hiệu / đồng hồ đè lên đồ nền hoặc bị sofa che | Chưa đối chiếu tọa độ trên ảnh nền thực tế | Luôn chụp `still` kiểm tra vị trí trực quan trước khi render full |
| Đạo cụ code trông thô hơn nền AI (chăn răng cưa, xe hình thang, cây 4 chấm tròn) | Chưa áp dụng quy tắc Tầng 2 (2 tông sáng/tối + đường cong mềm + bóng tiếp đất) | Nâng cấp các hàm prop dùng chung trong `kit/sets.mjs` theo chuẩn Tầng 2 |
