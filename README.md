# Lớp học – Lớp Toán tư duy cô Oanh

Trang lớp học có đăng nhập: giáo viên tạo lớp, thêm học sinh, giao bài tập về nhà và xem kết quả; học sinh đăng nhập làm bài.
Dữ liệu lưu trên Firebase (dự án `lop-toan-co-oanh`). Luật bảo mật Firestore nằm trong `firestore.rules`.

## Bản quyền

© 2026 Kiều Oanh Võ – TT Toán Tư Duy Satamath. Bảo lưu mọi quyền (xem `LICENSE`). Kho mã công khai chỉ để chạy trang web, không phải mã nguồn mở: không được sao chép, phân phối lại hay bán lại.

## Luật bảo mật Firestore

`firestore.rules` phải được dán vào Firebase Console → Firestore → Rules mỗi khi thay đổi. Luật mới yêu cầu giấy phép còn hạn (hàm `licOk()`) khi tạo lớp, học sinh, bài giảng, bài giao, quiz và khi bật phòng chiếu trực tiếp.

## Game thi đua (kho câu hỏi)
Bộ câu hỏi của giáo viên lưu ở collection `qbank` (chỉ chủ bộ đọc/sửa/xóa, tối đa 300 câu/bộ). Phòng game cho học sinh chơi trên máy mình dùng lại collection `quizzes` (trường `game`). Sau khi cập nhật, phải dán lại toàn bộ `firestore.rules` vào Firebase Console → Firestore → Rules → Publish.
