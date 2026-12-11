# Chuẩn Đánh Giá Âm Thanh Theo Ngữ Cảnh (Audio Quality Standard)

Tài liệu này là bản song song với [visual-quality-standard.md](visual-quality-standard.md) và [animation-quality-standard.md](animation-quality-standard.md). Nó quy định cách chọn, đặt và mix **âm thanh không phải thoại** (nhạc nền, tiếng môi trường, tiếng va chạm/hành động) cho mọi phim dựng bằng `toonscript` (series `chuyen-tinh-hoang-van`, các phim ngắn trong `examples/`, `nam-anh-em`), kèm thang điểm Audio QA.

> **Ngoài phạm vi chấm:** giọng nhân vật và người dẫn chuyện (đi theo text). Tuy vậy, **thoại là mốc tham chiếu** của mọi mức âm lượng bên dưới: âm thanh khác được chấm theo việc nó có nhường chỗ cho thoại hay không.

Mục tiêu cốt lõi: **người xem nhắm mắt vẫn đoán được mình đang ở đâu, chuyện gì vừa xảy ra và cảnh đang vui hay buồn**, và không có âm thanh nào "lạc" khỏi hình (mưa trên hình mà không có tiếng mưa, tiếng ve trong phòng ngủ ban đêm, nhạc vui dưới câu thoại buồn).

---

## 1. Nguyên tắc Phân tầng 4 Lớp (4-Layer Sound Hierarchy)

Giống phân tầng 3 lớp của hình ảnh, âm thanh đi từ **rõ nhất ở thoại** xuống **êm nhất ở nhạc nền/môi trường**:

| Lớp | Vai trò | Ví dụ khóa trong dự án | Mức so với thoại *khi có thoại cùng lúc* | Mức *khi không có thoại* |
|---|---|---|---|---|
| **0 — Thoại** *(không chấm, làm mốc)* | Truyền nội dung | `h*`, `v*`, `n*`, `l*` | 0 dB (mốc) | — |
| **1 — SFX hành động / va chạm** | Xác nhận một sự kiện trên hình | `s_slam`, `s_crash`, `s_boing`, `s_pop`, `s_shutter`, `s_door`, `s_pendrop` | thấp hơn **6–10 dB**, không trùng âm tiết quan trọng | có thể ngang thoại (đòn gag, cú chốt) |
| **2 — Môi trường (Ambience)** | Cho biết không gian, thời tiết, giờ giấc | `s_cafe`, `s_rain`, `s_wind`, `s_cicada`, `s_crickets`, `s_birds`, `s_crowd`, `s_scooter` | thấp hơn **18–24 dB** | thấp hơn **10–14 dB** |
| **3 — Nhạc nền (Music bed)** | Dẫn cảm xúc, nhịp kể | `m_main`, `m_love`, `m_piano`, `m_guitar`, `m_tired`, `m_kid`, `m_epic`, `m_fail`, `m_monster`, `m_drum`, `m_tet`, `m_flash` | thấp hơn **15–20 dB** | thấp hơn **6–10 dB** (dâng lên ở khoảng lặng thoại, chuyển cảnh, montage) |

> **Quy tắc vàng:** Không có lớp nào được che thoại. Khi thoại vào, nhạc và môi trường phải *nhường* (giảm âm lượng hoặc đã được đặt sẵn ở mức thấp); khi thoại dứt, chúng được phép dâng lên để lấp khoảng trống.

Quy đổi nhanh sang tham số trong code (`vol` là hệ số tuyến tính): −6 dB ≈ ×0.5 · −10 dB ≈ ×0.32 · −15 dB ≈ ×0.18 · −20 dB ≈ ×0.1. Mặc định hiện tại `musicBed(key, 0.16)` ≈ −16 dB và `SFX_GAIN = 0.55` ≈ −5 dB nằm đúng khung trên **nếu file nguồn đã cân bằng độ to** (xem lỗi số 1 ở Mục 7).

---

## 2. Ma trận Ngữ cảnh — Bối cảnh → Âm thanh môi trường

Mỗi bối cảnh cần **ít nhất 1 lớp môi trường** (trừ khi cố ý dùng im lặng, xem tiêu chí E). Cột "Cấm" là các lỗi lệch ngữ cảnh hay gặp.

| Bối cảnh (ảnh nền / set) | Môi trường bắt buộc | Có thể thêm | Cấm / tránh |
|---|---|---|---|
| Quán cà phê (`cafe.jpg`, `sets.mjs` cafe) | `s_cafe` (rì rầm, ly tách) | tiếng máy xay, `s_clink`, nhạc quán rất nhỏ | tiếng xe máy to như ngoài đường, tiếng chim |
| Đường Sài Gòn trời nắng (`saigon-hot.jpg`) | xe cộ / `s_scooter` xa | `s_cicada`, còi xe thưa | `s_crickets`, mưa, gió lạnh |
| Đường Sài Gòn mát / chiều (`saigon-cool.jpg`) | xe cộ nhẹ | `s_wind` nhẹ, `s_birds` | ve sầu dày đặc buổi trưa |
| Nhà Hoàng / nhà Vân ban ngày (`nha-hoang.jpg`, `van-room-day.jpg`) | phòng yên tĩnh (room tone rất nhỏ) hoặc vọng ngoài cửa sổ | `s_birds` xa, quạt, xe xa | tiếng đám đông, tiếng quán |
| Phòng ban đêm (`van-room-night.jpg`) | im lặng phòng / `s_crickets` rất nhỏ | đồng hồ `s_tick`, `s_vibrate` điện thoại | `s_cicada` (ve kêu ban ngày), chim hót |
| Ngoài trời mưa / cổng nhà Vân đêm mưa | `s_rain` liên tục + `s_thunder` thưa | nước nhỏ giọt khi mưa ngớt | mưa tắt đột ngột khi hình vẫn mưa |
| Trong nhà khi ngoài trời mưa | `s_rain` **nhỏ hơn 6–10 dB** so với cảnh ngoài trời | sấm vọng | mưa to như đứng ngoài đường |
| Bếp / ăn uống (`diningRoom`, `kitchen`) | `s_sizzle` khi đang nấu | `s_slurp`, `s_clink`, đũa bát | xèo xèo khi không có chảo trên hình |
| Trường học (`school.jpg`) | sân trường / `s_crowd` xa | trống trường, chuông | im lặng tuyệt đối giờ ra chơi |
| Tết (`tet-home.jpg`) | `s_firecracker` xa, rộn ràng | `s_firework`, `m_tet` | nhạc buồn nền khi cảnh vui Tết (trừ khi cố ý tương phản) |
| Giấc mơ / tưởng tượng (`dream.jpg`) | `s_dream` (chuông, shimmer) khi vào/ra | reverb dài cho SFX | tiếng môi trường thực giữ nguyên như ngoài đời |
| Phòng gương / nhà hàng Ý (`mirror-room.jpg`, `italian.jpg`) | room tone có độ vang | `s_clink`, nhạc quán nhỏ | tiếng ngoài trời |

**Khớp hình–tiếng (bắt buộc):** hiệu ứng hình nào đang chạy thì âm thanh tương ứng phải có mặt và dừng cùng lúc:
mưa rơi → `s_rain` · lá cây `rustle` / tóc bay → `s_wind` · pháo giấy, pháo hoa → `s_firework`/`s_pop` · hơi nóng/chảo → `s_sizzle` · sao đêm → không ve sầu.

---

## 3. Ma trận Cảm xúc — Nhịp truyện → Nhạc nền

| Nhịp truyện | Nhạc phù hợp (thư viện `audio/shared`) | Ghi chú |
|---|---|---|
| Mở tập, giới thiệu, đời thường | `m_main`, `m_guitar` | nhẹ, không lấn thoại kể chuyện |
| Rung động, lãng mạn, ngại ngùng | `m_love`, `m_piano` | vào nhạc **sau** ánh mắt/khoảnh khắc, không trước |
| Mệt mỏi, chán nản, thất vọng nhẹ | `m_tired` | tempo chậm |
| Hài nhẹ, trẻ con, tinh nghịch | `m_kid` | dùng ngắn, dễ gây "nhạc thiếu nhi" nếu kéo dài |
| Sự cố hài, thất bại, quê độ | `m_fail` / sting `s_fail`, `s_flat` | sting phải rơi **đúng frame chốt** |
| Căng thẳng, đối đầu, "boss" xuất hiện | `m_monster`, `m_drum`, sting `s_boss`, `s_roar` | |
| Cao trào, quyết tâm, haki | `m_epic`, `m_drum` | dâng lên ở khoảng không thoại |
| Hồi tưởng nhanh, flash, đóng băng | `m_flash`, `s_freeze`, `s_rewind` | |
| Tết, lễ hội | `m_tet` | |

Quy tắc nhạc nền:
1. **Một cảnh — một tâm trạng — một bed.** Đổi bed khi tâm trạng đổi, không đổi giữa câu thoại.
2. **Không nhạc trên mọi giây.** Tối thiểu 15–25% thời lượng tập không có nhạc nền (chỉ môi trường) để nhạc còn sức nặng khi vào.
3. **Tương phản có chủ đích** (nhạc vui dưới cảnh buồn để gây hài) được chấp nhận nhưng phải ghi chú trong `gen.mjs`, không phải do quên tắt bed.
4. Chuyển bed bằng `fade` ≥ 1 s (mặc định `musicBed` là 1.2 s); cắt cứng chỉ dùng cho gag "nhạc tắt phụt" (kèm `s_flat`/`s_freeze`).

---

## 4. Từ điển Hành động → SFX (`toonscript`)

| Hành động / sự kiện trên hình | SFX gợi ý | Điểm đặt (`at`) |
|---|---|---|
| `jump` | lấy đà nhẹ (tùy chọn) + tiếp đất `s_boing` (hài) hoặc thịch (thật) | frame chân chạm đất |
| `startle` | `s_freeze` / sting ngắn | frame nhân vật giật mình |
| `shoot` (slingshot) | dây bật khi bắn + "BỐP"/"BÙM" khi trúng | thả dây; frame chữ BỐP xuất hiện |
| `haki` conqueror / armament | `s_roar`, rung trầm, `s_whoosh` cho sóng xung kích | đầu đòn + mỗi vòng sóng |
| `appear` / `disappear` | `s_pop` / `s_whoosh` nhẹ | đầu fade |
| `camera` zoom/pan nhanh (≤ 0.4 s) | `s_whoosh` | đầu chuyển động |
| Cửa đóng / đập bàn | `s_slam`, `s_door` | frame tiếp xúc |
| Điện thoại: tin nhắn, rung, gọi | `s_notify`, `s_vibrate`, `s_ring` | lúc màn hình sáng / icon hiện |
| Chụp ảnh | `s_shutter` | frame flash trắng |
| Ý tưởng, nhận ra | `s_bulb` | lúc bóng đèn hiện |
| Tim bay, thả thính | `s_heart`, `s_giggle` | lúc biểu tượng xuất hiện |
| `walk` / `run` | bước chân **chỉ khi** là tiêu điểm (rình rập, bước vào phòng im lặng) | theo nhịp bước |
| `eat` | `s_slurp`, đũa bát | mỗi lần đưa lên miệng (thưa, không lặp từng lần) |

Nguyên tắc chất liệu & cỡ: vật to/nặng → tiếng trầm, dài; vật nhỏ/nhẹ → tiếng cao, ngắn. **Một cảnh giữ một "ngôn ngữ âm thanh"**: hoặc hoạt hình phóng đại (`boing`, `pop`), hoặc thực tế (tiếng gỗ, tiếng kính), không trộn lẫn trong cùng một gag.

---

## 5. Thang Điểm Đánh Giá (100 điểm — 6 Tiêu chí)

Chấm trên **toàn bộ tập** (nghe liền một lượt) + **nghe lại từng cảnh** theo bảng ghi điểm ở Mục 8. Nghe trên **2 thiết bị**: tai nghe và loa điện thoại.

- **Đạt chuẩn xuất bản:** Tổng **≥ 85 / 100** và **không tiêu chí nào dưới 70%** điểm tối đa.
- **Cần chỉnh mix trước khi xuất bản:** Tổng **70–84** hoặc có tiêu chí dưới 70%.
- **Không đạt (làm lại cue sheet):** Tổng **< 70**.

### A. Khớp ngữ cảnh không gian (Ambience) — **20 điểm** *(tối thiểu đạt: 14)*
- [ ] **(7đ)** Mỗi bối cảnh có lớp môi trường đúng theo ma trận Mục 2; nhắm mắt vẫn đoán được đang ở trong nhà/ngoài đường/quán/ban đêm.
- [ ] **(7đ)** Không có âm thanh lệch ngữ cảnh: không ve sầu ban đêm, không tiếng chim trong quán, không mưa khi trời nắng, không tiếng ngoài trời trong phòng kín.
- [ ] **(6đ)** Hiệu ứng hình và âm thanh môi trường bắt đầu/kết thúc cùng nhau (mưa, gió, pháo, chảo); trong nhà nghe tiếng ngoài trời nhỏ hơn ngoài trời.

### B. Khớp cảm xúc & nhịp kể (Nhạc nền) — **20 điểm** *(tối thiểu đạt: 14)*
- [ ] **(8đ)** Nhạc nền mỗi đoạn đúng tâm trạng theo ma trận Mục 3; mọi tương phản cảm xúc đều có chủ đích.
- [ ] **(6đ)** Nhạc đổi khi tâm trạng đổi và không đổi giữa câu thoại; chuyển bed có fade (≥ 1 s) trừ gag cắt cứng.
- [ ] **(6đ)** Có khoảng không nhạc (15–25% thời lượng); nhạc dâng ở montage, chuyển cảnh, cao trào và lùi lại khi có thoại quan trọng.

### C. Đồng bộ & độ chính xác SFX va chạm/hành động — **20 điểm** *(tối thiểu đạt: 14)*
- [ ] **(8đ)** Tiếng va chạm khớp frame tiếp xúc: lệch **≤ 2 frame (≈ 66 ms ở 30 fps)**, và **không sớm hơn hình quá 1 frame** (tai chấp nhận tiếng trễ dễ hơn tiếng sớm).
- [ ] **(6đ)** Chất liệu, độ nặng và phong cách đúng vật trên hình (Mục 4); một gag giữ một ngôn ngữ âm thanh.
- [ ] **(6đ)** Không "súng máy": cùng một mẫu không lặp **≥ 3 lần trong 5 s** với cùng âm lượng; nếu buộc lặp thì đổi `vol` ±15–25%, đổi mẫu hoặc thưa bớt. Sự kiện quan trọng trên hình không bị thiếu tiếng.

### D. Phân tầng mix & độ rõ thoại — **20 điểm** *(tối thiểu đạt: 14)*
- [ ] **(8đ)** Mọi câu thoại nghe rõ trên loa điện thoại; nhạc/môi trường nằm đúng khung dB ở Mục 1.
- [ ] **(6đ)** SFX không đè lên âm tiết quan trọng/cú chốt của thoại; khi trùng, SFX nhỏ lại hoặc dời 0.1–0.3 s.
- [ ] **(6đ)** Các mẫu cùng loại đồng đều độ to giữa các cảnh và giữa các tập (không cái nhỏ xíu, cái chói tai); không có cue nào to giật mình ngoài ý đồ.

### E. Chuyển cảnh, liền mạch & im lặng có chủ đích — **10 điểm** *(tối thiểu đạt: 7)*
- [ ] **(5đ)** Không có hố im lặng tuyệt đối ngoài ý muốn (> 1.5 s không có lớp nào); môi trường nối qua cắt cảnh hoặc được fade 0.3–0.8 s, không tắt phụt.
- [ ] **(5đ)** Loop môi trường/nhạc không lộ đường nối (không click, không nhảy nhịp); im lặng dùng như công cụ (trước cú chốt, khoảnh khắc sững sờ) được đặt có chủ đích.

### F. Kỹ thuật xuất âm — **10 điểm** *(tối thiểu đạt: 7)*
- [ ] **(4đ)** Độ to tích hợp nằm trong mục tiêu (Mục 6) với sai lệch ≤ ±1 LU giữa các tập; True Peak ≤ −1 dBTP.
- [ ] **(3đ)** Không méo/clip, không click ở đầu/cuối cue, không tiếng ồn nền/hiss từ file nguồn.
- [ ] **(3đ)** Xuất AAC stereo `192 kbps`, `44.1/48 kHz`; âm thanh dài khớp video (không bị cụt cuối, không lệch tiếng tích lũy).

---

## 6. Thông số Kỹ thuật Chuẩn

| Hạng mục | Quy chuẩn |
|---|---|
| Độ to tích hợp cả tập | **−16 LUFS ±1** cho bản đăng mạng xã hội/YouTube (nghe tốt trên điện thoại). Bản ghép `tron-bo` hiện dùng `FULL_LUFS = −19.5` trong `mix.mjs`: giữ nếu chủ đích là xem trên TV/máy tính |
| True Peak | ≤ −1 dBTP (`alimiter limit=0.9` ≈ −0.9 dBFS sample peak: nên hạ còn `0.85` hoặc dùng `loudnorm` để chắc chắn về true peak) |
| Chuẩn hóa thư viện SFX nguồn | Mỗi file `s_*` đưa về đỉnh **−3 dBFS**, môi trường dạng loop về **−23 LUFS**, nhạc `m_*` về **−16 LUFS** trước khi dùng, để `vol` trong cue sheet mang đúng nghĩa |
| Fade môi trường/nhạc | Vào/ra `0.3–1.2 s`; loop phải là file liền mạch (nối không click) |
| Độ lệch đồng bộ SFX | ≤ 2 frame (30 fps), không sớm hơn hình > 1 frame |
| Định dạng xuất | AAC-LC stereo `192 kbps`, `44.1 kHz` (như `mix.mjs`) |

---

## 7. Danh mục Lỗi Thường Gặp (Đã ghi nhận trong dự án)

| Lỗi | Dấu hiệu trong dự án | Cách phòng tránh chuẩn |
|---|---|---|
| File nguồn lệch độ to rất xa nhau | Bảng `gain` trong `series/chuyen-tinh-hoang-van/mix.mjs` phải bù tới `s_sizzle: 22`, `s_rain: 14`, `s_giggle: 12`, `s_crowd: 7`… và lặp lại ở từng tập | Chuẩn hóa thư viện `audio/shared` một lần theo Mục 6, rồi xóa dần các hệ số bù theo tập |
| Lặp mẫu kiểu "súng máy" | `dung-nhu-hieu-om.cues.json`: `s_whoosh` ×4 trong 5 s, `s_ting` ×4, `s_shutter` ×4 cách đều 0.95 s, cùng `vol` | Đổi `vol` từng lần, xen mẫu khác, hoặc giữ 1–2 lần quan trọng nhất |
| Môi trường bị cụt giữa cảnh | `mix.mjs` **bỏ qua `len` nếu thiếu `loop: true`**. Ví dụ: `tap-6` `s_scooter`/`s_traffic` `len=21.2` nhưng file chỉ dài 2.04 s / 1.04 s, nên tiếng đường phố tắt sau ~2 s; `tap-7` `s_rain` `len=15` chỉ phát 8.05 s; tương tự `s_crowd`, `s_wind` ở `tap-5` | Môi trường kéo dài suốt cảnh phải là `{ loop: true, len, fade }`; QA kiểm tra mọi cue có `len` > độ dài file trong `durations.json` |
| File môi trường quá ngắn để loop | `s_birds` 1.04 s, `s_traffic` 1.04 s, `s_scooter` 2.04 s: lặp lại nghe rõ là một mẫu lặp | Môi trường dạng loop nên dài ≥ 8–10 s (như `s_rain`, `s_wind`); thay các file ngắn bằng bản dài hơn |
| Mưa trong nhà to như ngoài trời | Cùng `s_rain` `vol` cho cả cảnh trong và ngoài | Trong nhà giảm 6–10 dB (lý tưởng thêm lọc thấp `lowpass≈1.5 kHz`) |
| Lộ đường nối loop | `-stream_loop -1` nối file không crossfade | Dùng file loop liền mạch, hoặc thêm crossfade khi dựng file loop |
| Ve sầu / chim trong cảnh đêm | Dùng lại ambience ngày cho cảnh đêm | Đối chiếu ma trận Mục 2 khi đặt cue cho mỗi bối cảnh |
| Nhạc bed kéo qua cảnh khác tâm trạng | Quên gọi `musicBed(null)` hoặc bed mới khi chuyển cảnh | Mỗi lần đổi set/tâm trạng trong `gen.mjs`, quyết định rõ bed giữ, đổi hay tắt |
| SFX đè lên câu chốt | Sting/hit đặt cùng `at` với đầu câu thoại | Dời SFX ra trước 0.1 s hoặc sau âm tiết chốt |

---

## 8. Quy trình Audio QA & Bảng Ghi Điểm

Chạy **sau khi hình đã duyệt** (theo Visual QA) và đã có giọng:

```powershell
# 1. Đo độ dài clip và mix
node series/chuyen-tinh-hoang-van/mix.mjs probe
node series/chuyen-tinh-hoang-van/mix.mjs tap-N

# 2. Đo độ to tích hợp + True Peak của bản final (dòng "Summary" cuối)
$ff = node -e "process.stdout.write(require('ffmpeg-static'))"
& $ff -hide_banner -i out/chuyen-tinh-hoang-van/tap-N.final.mp4 -vn -af ebur128=peak=true -f null - 2>&1 | Select-String -Pattern 'I:|Peak:' | Select-Object -Last 2

# 3. Tìm hố im lặng ngoài ý muốn (> 1.5 s dưới -50 dB)
& $ff -hide_banner -i out/chuyen-tinh-hoang-van/tap-N.final.mp4 -vn -af silencedetect=n=-50dB:d=1.5 -f null - 2>&1 | Select-String silence_
```

4. **Nghe liền một lượt** trên tai nghe, ghi các điểm vấp vào bảng dưới.
5. **Nghe lại trên loa điện thoại** chỉ để chấm tiêu chí D (độ rõ thoại).
6. **Nghe mù** (tắt hình) 2–3 cảnh bất kỳ: có đoán đúng nơi chốn và tâm trạng không → chấm A, B.
7. Sửa cue trong `gen.mjs` / mức trong `mix.mjs` → mix lại → nghe lại đúng các đoạn đã sửa → mới xuất bản.

**Bảng ghi điểm theo cảnh** (chép vào ghi chú QA của mỗi tập):

| Cảnh | Thời gian | Bối cảnh / tâm trạng | Ambience đúng? | Nhạc đúng? | SFX lệch/thiếu/lặp | Thoại rõ? | Ghi chú sửa |
|---|---|---|---|---|---|---|---|
| 1 | 0:00–0:24 | Cổng nhà, đêm mưa / căng thẳng | ✅ / ❌ | ✅ / ❌ | | ✅ / ❌ | |

**Tổng kết tập:** A __/20 · B __/20 · C __/20 · D __/20 · E __/10 · F __/10 = **__/100** → Đạt / Cần chỉnh / Không đạt.
