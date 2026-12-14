# Thiệp Giáng Sinh An Lành 🎄❄

Trang web Giáng Sinh có khóa mật khẩu, tuyết rơi, ảnh đôi bao quanh thiệp trung tâm và 2 tấm ảnh quan trọng ở cuối trang.

## Mật khẩu mở trang web
- Mật khẩu mặc định: `giangsinhanlanh` (có thể đổi trong `CHRISTMAS_CONFIG.password` ở đầu file `script.js`).

## Bố cục hình ảnh
- `assets/images/couple-01.jpg` → `couple-13.jpg`: 13 tấm ảnh đôi sắp xếp xung quanh thiệp lời chúc ở trung tâm (bên trái, bên phải và phía dưới), bấm vào từng ảnh để xem phóng to.
- `assets/images/important-1.jpg` và `important-2.jpg`: 2 tấm ảnh riêng quan trọng nhất được trưng bày nổi bật ở phần cuối trang (`#important-finale`).

## Nhạc nền "All I Want for Christmas Is You" — Mariah Carey
Trang web đã cấu hình sẵn trình phát nhạc trỏ tới:
`assets/audio/all-i-want-for-christmas-is-you.mp3`

- **Cách dùng bản nhạc gốc của Mariah Carey**: Tải/chép file `.mp3` bài *"All I Want for Christmas Is You"* và đặt vào đúng đường dẫn `assets/audio/all-i-want-for-christmas-is-you.mp3`, hoặc bấm nút **Chọn MP3** trên thanh nhạc góc phải màn hình khi đang mở web.
- **Khi chưa có file MP3**: Trang web tự động phát giai điệu chuông Giáng sinh (Web Audio API) ngay khi mở khóa thành công để trang vẫn có âm thanh ấm áp.

## Chỉnh sửa lời chúc
Mở `script.js` và chỉnh các mục trong `CHRISTMAS_CONFIG` (`recipientName`, `senderName`, `letterParagraphs`, chú thích ảnh...).
