CREATE TABLE nguoi_dung(
	nguoi_dung_id SERIAL PRIMARY KEY,
	email VARCHAR(100),
	mat_khau VARCHAR(255),
	ho_ten VARCHAR(50),
	tuoi INTEGER,
	anh_dai_dien VARCHAR(255)
);

CREATE TABLE hinh_anh(
	hinh_id SERIAL PRIMARY KEY,
	ten_hinh VARCHAR(100),
	duong_dan VARCHAR(255),
	mo_ta VARCHAR(255),
	nguoi_dung_id INTEGER REFERENCES nguoi_dung(nguoi_dung_id),
);

CREATE TABLE binh_luan(
	binh_luan_id SERIAL PRIMARY KEY,
	nguoi_dung_id INTEGER REFERENCES nguoi_dung(nguoi_dung_id),
	hinh_id INTEGER REFERENCES hinh_anh(hinh_id),
	ngay_binh_luan DATE DEFAULT CURRENT_DATE,
	noi_dung VARCHAR(255)
);

CREATE TABLE luu_anh(
	nguoi_dung_id INT REFERENCES nguoi_dung(nguoi_dung_id) ON DELETE CASCADE,
    hinh_id INT REFERENCES hinh_anh(hinh_id)  ON DELETE CASCADE,
	ngay_luu DATE DEFAULT CURRENT_DATE,
	
	PRIMARY KEY(nguoi_dung_id, hinh_id)
);
