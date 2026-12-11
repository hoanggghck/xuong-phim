# Chuẩn Đánh Giá Chất Lượng Animation & Đạo Cụ Tương Tác (Animation Quality Standard)

Tài liệu này là mảnh ghép thứ ba song song với [visual-quality-standard.md](visual-quality-standard.md) (chấm nền, ánh sáng, bố cục tĩnh) và [audio-quality-standard.md](audio-quality-standard.md) (chấm âm thanh). Nó quy định chuẩn kiểm tra **chuyển động, gắn kết biểu cảm/phụ kiện theo xương nhân vật, chất lượng đạo cụ tương tác và độ mượt thao tác** cho mọi phim dựng bằng `toonscript`.

Mục tiêu cốt lõi: **nhân vật, biểu cảm và mọi vật dụng nhân vật tương tác phải sống trong cùng một hệ vật lý và cùng một hệ tọa độ** — không còn cảnh nền đẹp nhưng đồ vật thô sơ, không còn cảnh đầu lắc sang trái mà điếu thuốc hay má hồng vẫn nằm nguyên ở chỗ cũ.

---

## 1. Quy Tắc Bất Biến Về Gắn Kết Xương (Anchor-to-Bone Rules)

Đây là nhóm lỗi nghiêm trọng nhất trong hoạt hình 2D bằng code: vẽ chi tiết biểu cảm hoặc phụ kiện lên `backdrop` (tọa độ sân khấu tĩnh) thay vì gắn vào xương nhân vật (`head`, `body`, `handF`, `handB`).

| Nhóm chi tiết | Ví dụ cụ thể | Hệ tọa độ bắt buộc | Lỗi cấm tuyệt đối |
|---|---|---|---|
| **Chi tiết khuôn mặt & biểu cảm** | Má hồng (`blush`), mắt, lông mày, miệng, nước mắt, gân giận, giọt mồ hôi trên mặt, sọc tối mặt | Xương `head` (vẽ trong `drawFace` / `inHead` tại `src/styles/peg/draw.ts`) | Vẽ `ellipse` má hồng hoặc icon mồ hôi dạng `backdrop` tĩnh đè lên mặt → khi nhân vật `idle`, `nod`, `shakeHead`, `walk`, `sit`, `startle`, chi tiết trượt ra ngoài mặt |
| **Vật ngậm / đeo trên đầu & mặt** | Điếu thuốc ngậm miệng, ống hút, kính, băng bịt mắt, nón bảo hiểm, mũ, nơ, tai nghe | Xương `head` (hoặc đồng bộ chính xác `x, y, rot, facing` theo xương `head` ở mọi frame) | Đầu lắc (`shakeHead`), gật (`nod`), nhún (`idle`/`walk`), giật mình (`startle`) hoặc quay mặt (`turn`) nhưng điếu thuốc / nón / kính vẫn nằm ở tọa độ cũ |
| **Vật cầm / đeo ở tay** | Vòng tay / lắc tay, nhẫn, hộp nhẫn, điện thoại, ly nước, đũa, bó hoa, điếu thuốc cầm tay | Xương `handF` hoặc `handB` (`drawProp` tại `src/styles/peg/extras.ts`, hoặc khóa tọa độ theo quỹ đạo tay) | Nhân vật vẫy tay, `gesture`, `eat`, `walk`, `kneel` nhưng vật cầm tay đứng yên lơ lửng hoặc tách khỏi bàn tay |
| **Vật gắn theo thân / phương tiện** | Người ngồi xe máy, áo khoác, ba lô, bóng tiếp đất, hiệu ứng hào quang (`haki`) | Xương `root` / `body` hoặc cùng hàm chuyển động (cùng biên độ, tần số, pha nhún) | Xe nhún hoặc chạy mà người ngồi đứng yên (hoặc ngược lại); nhân vật quay lưng (`facing: away`) nhưng phụ kiện mặt trước vẫn lộ ra |

> **Quy tắc vàng:** Bất kỳ thứ gì **chạm vào hoặc thuộc về nhân vật** (trên mặt, trên đầu, trong miệng, trên tay, trên người) đều **PHẢI đi theo nhân vật qua mọi biến đổi** (`x`, `y`, `scale`, `facing`, `rot`, squash/stretch). Nếu tạm thời dùng overlay `backdrop` cho một cảnh đặc thù, **bắt buộc** hoặc đồng bộ chuyển động theo từng khung hình, hoặc không cho chạy clip gây lệch xương (`nod`, `shakeHead`, `walk`, `startle`, `tremble`) trong khoảng thời gian overlay xuất hiện.

---

## 2. Chuẩn Đánh Giá Đạo Cụ Tương Tác (Interactive Props Standard)

Ngoài phông nền (đã chấm ở `visual-quality-standard.md`), mọi **đạo cụ mà nhân vật trực tiếp cầm, đeo, cưỡi, mở hoặc thao tác** (xe máy, vòng tay/lắc tay, nhẫn, nón bảo hiểm, điện thoại, ly/chén/đũa, hộp quà, bó hoa, bàn ghế tương tác…) phải đạt đủ **4 tiêu chí cốt lõi**:

### 2.1. Độ hoàn thiện hình học & nhận diện (Hero Prop Craft)
- **Nhận diện ngay trong ≤ 1 giây** ở cả toàn cảnh lẫn cận cảnh (`close-up`), không trông như hình khối sơ sài ghép vội (hình thang, 2 hình tròn rời…).
- **Đủ bộ phận cấu tạo đặc trưng** cho từng nhóm vật dụng:
  - *Xe máy / phương tiện:* 2 bánh tròn cân đối (lốp + vành + trục), chắn bùn, thân vỏ có đường cong tự nhiên, yên xe rõ ràng, tay lái + đèn pha/hậu + gương (khi ở góc thấy được), bóng tiếp đất mềm.
  - *Trang sức (vòng tay, lắc tay, nhẫn):* các mắt xích/vòng liên kết liền mạch thành một khối thống nhất (không bị rời rạc như các chấm bi), mặt/chữ (ví dụ chữ `Love`, mặt đá nhẫn) sắc nét không bị hiệu ứng lấp lánh che mất, có ánh kim 2–3 tông + điểm sáng bóng (`specular glint`).
  - *Đồ đội / mặc (nón bảo hiểm, băng bịt mắt, phụ kiện):* ôm khít đường cong đầu/mặt, có viền/mái che/khối sáng–tối để đọc được độ nổi 3D nhẹ thay vì 1 mảng màu bệt.
  - *Đồ cầm tay (điện thoại, ly, đũa, hộp nhẫn, hoa):* đường nét sạch, chuẩn nét Tầng 2 (`1.8–2.2 px` ở hệ 1280×720, tăng tương xứng khi phóng cận), tối thiểu **2–3 tông màu** (mặt sáng, màu chính, cạnh tối/bóng đổ).

### 2.2. Tỷ lệ so với nhân vật (Scale & Proportion)
- Tỷ lệ đạo cụ phải hợp lý với đầu/thân/tay của nhân vật `peg` (`D = 60 px` ở `scale = 1`):
  - Xe máy vừa tầm người ngồi (không bé như xe đồ chơi và không khổng lồ nuốt mất người).
  - Vòng tay / nhẫn khớp bề ngang cổ tay / ngón tay khi cận cảnh.
  - Điện thoại, ly cà phê, điếu thuốc, đũa khớp cỡ bàn tay (`HAND_R = 8` ở `scale = 1`).

### 2.3. Điểm tiếp xúc vật lý (Contact & Grounding)
- **Ngồi xe / ngồi ghế:** đáy thân nhân vật nằm đúng mặt yên/mặt ghế; tay nằm trong vùng tay lái/bàn; bánh xe chạm đúng mặt đường kèm bóng tiếp đất.
- **Cầm / đeo vật:** bàn tay ôm/chạm đúng thân vật (không hở khoảng trống 15–30 px); vòng tay ôm sát cổ tay; điếu thuốc/ống hút chạm đúng khóe miệng.
- **Thao tác trao / mở / đặt:** khi đặt vật lên bàn hay trao vật từ tay A sang tay B, vị trí kết thúc của vật phải khớp chính xác mặt bàn hoặc bàn tay nhận.

### 2.4. Phân lớp chiều sâu (Z-Order / Front–Back Layering)
- Đạo cụ bao quanh hoặc có phần trước/sau bắt buộc tách 2 lớp `depth`:
  - *Vòng tay đeo cổ tay:* nửa vòng sau nằm **dưới** cổ tay, nửa vòng trước + mặt chữ nằm **trên** cổ tay.
  - *Xe máy:* thân/yên sau ở lớp dưới nhân vật, phần chắn gió/đầu xe/tay lái phía gần camera (nếu che người) ở lớp trên đúng chiều sâu.
  - *Bàn ăn / quầy:* phần thân dưới nhân vật ngồi sau bàn bị mặt bàn che đúng `depth`; vật đặt trên bàn nằm trên cả bàn lẫn phần thân sau bàn.
  - *Vật cầm tay:* tay trước (`handF`) và vật cầm (`prop`, `z: 8`) nằm đúng thứ tự trước thân, không bị thân hoặc mặt cắt xuyên qua phi lý.

---

## 3. Thang Điểm Đánh Giá Animation QA (100 điểm — 6 Tiêu chí)

### Ngưỡng đạt & Lỗi Chặn Xuất Bản (Hard Fail / Blocker)
- **Đạt chuẩn xuất bản:** Tổng **≥ 85 / 100**, **không tiêu chí nào dưới 70%** điểm tối đa, và **0 lỗi Hard Fail**.
- **Cần chỉnh sửa trước khi render full:** Tổng **70–84** hoặc có tiêu chí dưới 70%, hoặc dính **≥ 1 lỗi Hard Fail**.
- **Không đạt (làm lại rigging/staging cảnh đó):** Tổng **< 70**.

> [!CAUTION]
> **3 Lỗi Hard Fail (Blocker — Bắt buộc sửa dù tổng điểm ≥ 85):**
> 1. **Trượt/tách biểu cảm hoặc phụ kiện khỏi xương nhân vật:** điếu thuốc, má hồng, nón bảo hiểm, kính, mồ hôi, gân giận hoặc đồ cầm tay đứng yên/trôi lệch khi nhân vật lắc đầu (`shakeHead`), gật đầu (`nod`), đi (`walk`), nhún (`idle`), giật mình (`startle`) hoặc quay mặt (`turn`).
> 2. **Lỗi tiếp xúc hoặc Z-order nghiêm trọng ở đạo cụ chính:** nhân vật ngồi lơ lửng khỏi yên xe, vòng tay/nhẫn không khớp cổ tay, đạo cụ bị cắt xuyên ngược lớp trước/sau rõ rệt.
> 3. **Nhảy giật vị trí ngoài ý muốn (Snap-back / Teleport):** nhân vật hoặc đạo cụ đột ngột giật về vị trí gốc giữa hai nhịp hành động hoặc khi kết thúc một clip.

---

### A. Gắn kết biểu cảm & phụ kiện theo chuyển động (Rig Attachment & Tracking) — **25 điểm** *(tối thiểu đạt: 18)*
- [ ] **(10đ)** Toàn bộ chi tiết khuôn mặt (má hồng, mắt, mày, miệng, mồ hôi, nước mắt, gân giận) bám chặt 100% theo xương `head` trong mọi chuyển động (`idle`, `nod`, `shakeHead`, `walk`, `run`, `jump`, `startle`, `tremble`, `sit`, `kneel`).
- [ ] **(9đ)** Mọi phụ kiện gắn đầu/miệng/tay (điếu thuốc, nón bảo hiểm, kính, băng bịt mắt, vòng tay, đồ cầm tay) di chuyển, xoay và nhún đồng bộ theo đúng bộ phận gắn; không bị đứng yên tại chỗ cũ khi nhân vật cử động.
- [ ] **(6đ)** Khi nhân vật đổi hướng (`turn` giữa `left`, `right`, `away`), mọi biểu cảm và phụ kiện lật chiều hoặc ẩn đi chính xác (không để phụ kiện mặt trước lộ sau gáy hoặc ngược hướng).

### B. Chất lượng mỹ thuật & nhận diện đạo cụ tương tác (Interactive Prop Craft) — **20 điểm** *(tối thiểu đạt: 14)*
- [ ] **(8đ)** Đạo cụ tương tác trọng tâm (xe máy, vòng tay/lắc tay, nhẫn, nón, điện thoại, bó hoa, đồ ăn…) có cấu tạo đầy đủ, nhận diện rõ ngay lập tức ở cả toàn cảnh lẫn cận cảnh.
- [ ] **(6đ)** Đạt chuẩn mỹ thuật Tầng 2: đường nét sạch (`1.8–2.2 px`), tối thiểu 2–3 tông sáng/tối, có highlight chất liệu (kim loại/sơn bóng/kính), đồng nhất phong cách với nhân vật và nền.
- [ ] **(6đ)** Không lỗi hình học khi phóng to/lật (`mirrored`), không hở mảng ghép, không bị hạt/sparkle/hiệu ứng che mất chi tiết quan trọng của đạo cụ (như chữ trên vòng tay, mặt nhẫn).

### C. Tương tác vật lý, tỷ lệ & phân lớp Z-order (Contact, Scale & Layering) — **20 điểm** *(tối thiểu đạt: 14)*
- [ ] **(7đ)** Tỷ lệ đạo cụ hợp lý so với nhân vật `peg` (xe vừa người ngồi, vòng khớp cổ tay, vật cầm vừa tay).
- [ ] **(7đ)** Điểm tiếp xúc chuẩn xác: ngồi đúng yên/ghế, tay chạm đúng vật cầm/tay lái, đồ ngậm chạm đúng miệng, bánh xe/chân ghế tiếp đất có bóng mềm.
- [ ] **(6đ)** Phân lớp `depth` (Z-order) đúng không gian trước–sau (vòng ôm quanh cổ tay tách nửa sau/nửa trước; người–xe–bàn không xuyên lẫn nhau).

### D. Diễn xuất biểu cảm & đồng bộ thoại/cử chỉ (Expression & Acting) — **15 điểm** *(tối thiểu đạt: 11)*
- [ ] **(6đ)** Biểu cảm đổi đúng nhịp cảm xúc của thoại và tình huống; không bị "đơ" một mặt quá lâu (> 4–6 s không đổi biểu cảm hoặc cử chỉ phụ khi đang đối thoại).
- [ ] **(5đ)** Nhép miệng (`mouthOpen`) khớp thoại của đúng nhân vật đang nói; có xử lý hợp lý khi miệng đang ngậm vật (bỏ vật xuống tay khi nói, hoặc vật chuyển động theo khẩu hình/đầu).
- [ ] **(4đ)** Icon cảm xúc rời (tim bay, dấu `?`, bóng đèn, khói bốc đầu) bám đúng vùng quanh đầu nhân vật, không trôi lạc khi camera zoom/pan và không che mắt/miệng.

### E. Nhịp chuyển động, quán tính & không giật khung (Motion Craft & Timing) — **10 điểm** *(tối thiểu đạt: 7)*
- [ ] **(4đ)** Chuyển động có nhịp tự nhiên (có easing, anticipation/settle hoặc squash-and-stretch ở hành động mạnh), không trượt tuyến tính cứng đơ.
- [ ] **(3đ)** Chuyển tiếp giữa các hành động liền mạch, không có lỗi snap-back/teleport; tốc độ `walk`/`run` và tốc độ cuộn nền (`streetScroll`) khớp hướng và nhịp.
- [ ] **(3đ)** Chuyển động tập thể giữa người và phương tiện (xe chạy/nhún, phanh, rẽ) đồng bộ pha và biên độ.

### F. Tính liên tục đạo cụ & trạng thái giữa các cảnh (Continuity) — **10 điểm** *(tối thiểu đạt: 7)*
- [ ] **(5đ)** Đạo cụ trên người nhân vật (nón, vòng tay, màu xe, đồ đang cầm, trang phục) giữ nguyên nhất quán giữa các góc máy/cảnh nối tiếp trong cùng mạch thời gian.
- [ ] **(5đ)** Vị trí tương đối, hướng nhìn (`facing`) và trạng thái mở/đóng của đạo cụ (hộp đã mở, đèn đã bật, vòng đã đeo) khớp liên tục từ cảnh trước sang cảnh sau.

---

## 4. Quy Trình Animation QA (Bắt Buộc Kiểm Tra Chuỗi Khung Hình)

> [!IMPORTANT]
> **Không thể phát hiện lỗi trượt phụ kiện/biểu cảm nếu chỉ xem 1 ảnh tĩnh (`still`) lúc nhân vật đứng yên.** Animation QA **bắt buộc** phải soi **chuỗi khung hình liên tiếp (burst frames)** ngay tại thời điểm nhân vật đang cử động.

Thực hiện 4 bước sau trước khi render bản cuối:

```powershell
# 1. Kiểm tra schema và thời lượng
node <script>.gen.mjs
.\node_modules\.bin\tsx.cmd src/cli.ts check <script>.yaml

# 2. Soi trực tiếp từng frame trong trình duyệt (khuyên dùng: dùng phím ← / → để bước từng frame tại các đoạn có hành động)
pnpm preview <script>.yaml

# 3. Hoặc chụp burst frames liên tiếp (cách nhau 3–5 frames) quanh các mốc có chuyển động quan trọng
#    Ví dụ: chụp 1 ảnh mỗi 5 frame trong toàn đoạn cần kiểm tra, hoặc chụp nhiều mốc t gần nhau:
.\node_modules\.bin\tsx.cmd src/cli.ts still <script>.yaml -t 12.0 -o <qa-dir>/motion_01.png
.\node_modules\.bin\tsx.cmd src/cli.ts still <script>.yaml -t 12.15 -o <qa-dir>/motion_02.png
.\node_modules\.bin\tsx.cmd src/cli.ts still <script>.yaml -t 12.30 -o <qa-dir>/motion_03.png
.\node_modules\.bin\tsx.cmd src/cli.ts still <script>.yaml -t 12.45 -o <qa-dir>/motion_04.png
```

**Danh sách điểm bắt buộc phải bước từng frame (Spot-check List):**
1. Mọi đoạn nhân vật có **phụ kiện gắn đầu/mặt** (nón bảo hiểm, điếu thuốc, băng bịt mắt, kính, má hồng tùy chỉnh) đồng thời thực hiện `nod`, `shakeHead`, `walk`, `startle`, `tremble`, `turn`, hoặc `sit`.
2. Mọi đoạn **cận cảnh đạo cụ trọng tâm** (đeo vòng tay, mở hộp nhẫn, cầm điện thoại, chạy xe máy).
3. Mọi điểm **chuyển tiếp hành động** (ví dụ `walk` → `sit`, `kneel` → đứng dậy, trao đồ từ tay người này sang người kia) để bắt lỗi snap-back.
4. Mọi đoạn **xe chạy kèm nền cuộn** để kiểm tra người–xe–nón–bóng có nhún đồng bộ và nền có cuộn đúng hướng không.

---

## 5. Danh Mục Lỗi Animation Thường Gặp & Cách Phòng Tránh (`toonscript`)

| Lỗi thường gặp | Nguyên nhân kỹ thuật | Cách phòng tránh chuẩn |
|---|---|---|
| **Miệng ngậm điếu thuốc, đầu lắc (`shakeHead`) hoặc gật (`nod`) nhưng điếu thuốc đứng yên tại chỗ cũ** | Vẽ điếu thuốc bằng `rect`/`bar` trong `backdrop` (tọa độ sân khấu cố định), không gắn vào xương `head` | Đưa vật ngậm vào `src/styles/peg/extras.ts` (vẽ trong `inHead` của xương `head`, tương tự `drawLongNose`/`drawSnout`) để tự động ăn theo `x, y, rot, facing` của đầu |
| **Má hồng không di chuyển theo mặt nhân vật** | Tự vẽ thêm `ellipse` hồng ở `backdrop` thay vì dùng `blush()` trong xương `head` | Luôn dùng hoặc nâng cấp `blush()` bên trong `drawFace()` (`src/styles/peg/draw.ts`), vốn nằm trong `inHead` |
| **Nón bảo hiểm `helmet()` trôi lệch khỏi đầu khi nhân vật nhún/gật/đi xe** | `helmet(x, y, ...)` trong `kit/assets/effects.mjs` là shape `backdrop` tĩnh, trong khi nhân vật vẫn chạy `idle` / `nod` / `shakeHead` hoặc nhún xe | Với nón đội thường xuyên, thêm vào `drawHat` trong `src/styles/peg/extras.ts` (gắn xương `head`). Nếu dùng `helmet()` ở `backdrop`, phải đồng bộ tọa độ nhún với xe/người và tránh kích hoạt `nod`/`shakeHead` gây tách đầu |
| **Vòng tay / lắc tay trông như đè phẳng lên cổ tay hoặc rời rạc** | Vẽ toàn bộ vòng ở 1 lớp `depth` duy nhất hoặc vẽ các hình tròn rời nhau không có dây nối/ánh kim | Tách 2 lớp `depth` (nửa sau dưới tay, nửa trước trên tay), vẽ dây nối liền mạch + tối thiểu 2 tông vàng + highlight + bóng đổ nhẹ lên da |
| **Xe máy trông sơ sài, người ngồi bay khỏi yên hoặc bị thân xe cắt ngang** | Vẽ xe bằng khối hình học đơn giản 1 màu; không căn `y` của nhân vật theo mặt yên và không chia `depth` | Dùng bộ prop chuẩn hóa (`scooter` / `shScooter` trong `kit/sets.mjs`), căn đúng mốc yên & tay lái theo `scale`, đặt bóng tiếp đất mềm và kiểm tra 3 frame liên tiếp khi xe chạy |
| **Đổi hướng (`turn`) làm phụ kiện/biểu cảm quay ngược hoặc lộ sau gáy** | Quên kiểm tra `c.face.back` hoặc đặt overlay ngoài hệ biến đổi gương (`facing`) của nhân vật | Mọi hàm vẽ trong `extras.ts` / `draw.ts` bắt buộc xử lý nhánh `if (c.face.back) return;` (hoặc vẽ bản nhìn từ sau) |
| **Nhân vật giật về vị trí cũ (snap-back) giữa 2 beat** | Khai báo lại vị trí hoặc tạo action mới không nối tiếp tọa độ kết thúc của action trước | Kiểm tra điểm đầu–cuối ở ranh giới mọi action bằng `pnpm preview` (phím `←/→`) |

---

## 6. Bảng Ghi Điểm Animation QA Theo Cảnh

Chép bảng này vào ghi chú QA của mỗi tập/phim cùng với bảng Visual QA và Audio QA:

| Cảnh | Thời gian | Hành động / Đạo cụ chính | Gắn xương (mặt/đầu/tay) | Đạo cụ đạt chuẩn? | Tiếp xúc & Z-order | Diễn xuất & Continuity | Hard Fail? | Ghi chú sửa |
|---|---|---|---|---|---|---|---|---|
| 1 | 0:00–0:20 | Chạy xe máy + đội nón + lắc đầu | ✅ / ❌ | ✅ / ❌ | ✅ / ❌ | ✅ / ❌ | Không / Có | |

**Tổng kết Animation QA:** A __/25 · B __/20 · C __/20 · D __/15 · E __/10 · F __/10 = **__/100** · Hard Fail: **__** → Đạt / Cần chỉnh / Không đạt.
