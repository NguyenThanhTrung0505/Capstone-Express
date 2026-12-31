INSERT INTO nguoi_dung (email, mat_khau, ho_ten, tuoi, anh_dai_dien) VALUES
('an.nguyen@gmail.com', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'Nguyễn Văn An', 22, 'https://picsum.photos/id/64/200/200'),
('binh.tran@gmail.com', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'Trần Thị Bình', 20, 'https://picsum.photos/id/65/200/200'),
('cuong.le@gmail.com', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'Lê Minh Cường', 24, 'https://picsum.photos/id/91/200/200'),
('dung.pham@gmail.com', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'Phạm Mỹ Dung', 21, 'https://picsum.photos/id/177/200/200');

INSERT INTO hinh_anh (ten_hinh, duong_dan, mo_ta, nguoi_dung_id) VALUES
('Hoàng hôn trên biển', 'https://picsum.photos/id/1015/800/600', 'Khoảnh khắc mặt trời lặn ở Vũng Tàu', 1),
('Mèo mướp ngủ trưa', 'https://picsum.photos/id/40/800/600', 'Bé mèo nhà mình rất lười', 2),
('Góc làm việc tối giản', 'https://picsum.photos/id/180/800/600', 'Setup bàn code tại nhà', 1),
('Đà Lạt sương mù', 'https://picsum.photos/id/1036/800/600', 'Buổi sáng se lạnh trên đồi thông', 3),
('Cà phê sữa đá', 'https://picsum.photos/id/425/800/600', 'Khởi đầu ngày mới tỉnh táo', 2),
('Đường phố về đêm', 'https://picsum.photos/id/1067/800/600', 'Ánh đèn lung linh trung tâm thành phố', 4),
('Núi rừng Tây Bắc', 'https://picsum.photos/id/1018/800/600', 'Chuyến đi phượt đáng nhớ', 3);

INSERT INTO binh_luan (nguoi_dung_id, hinh_id, noi_dung) VALUES
(2, 1, 'Màu ảnh đẹp quá bạn ơi!'),
(3, 1, 'Nhìn yên bình thật sự.'),
(1, 2, 'Mèo béo dễ thương xỉu.'),
(4, 3, 'Cho mình xin tên bàn phím với bạn.'),
(1, 4, 'Lâu rồi chưa quay lại Đà Lạt, nhớ quá.'),
(3, 5, 'Nhìn ly cà phê là thấy tỉnh ngủ rồi.'),
(2, 6, 'Góc chụp này ở quận mấy vậy?');

INSERT INTO luu_anh (nguoi_dung_id, hinh_id) VALUES
(1, 2),
(1, 4),
(2, 1),
(2, 3),
(3, 1),
(3, 6),
(4, 1),
(4, 5);