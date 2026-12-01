# Lớp học – Lớp Toán tư duy cô Oanh

Trang lớp học có đăng nhập: giáo viên tạo lớp, thêm học sinh, giao bài tập về nhà và xem kết quả; học sinh đăng nhập làm bài.
Dữ liệu lưu trên Firebase (dự án `lop-toan-co-oanh`). Luật bảo mật Firestore nằm trong `firestore.rules`.

## Bản quyền

© 2026 Kiều Oanh Võ – TT Toán Tư Duy Satamath. Bảo lưu mọi quyền (xem `LICENSE`). Kho mã công khai chỉ để chạy trang web, không phải mã nguồn mở: không được sao chép, phân phối lại hay bán lại.

## Luật bảo mật Firestore

`firestore.rules` phải được dán vào Firebase Console → Firestore → Rules mỗi khi thay đổi. Luật mới yêu cầu giấy phép còn hạn (hàm `licOk()`) khi tạo lớp, học sinh, bài giảng, bài giao, quiz và khi bật phòng chiếu trực tiếp.
