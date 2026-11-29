INSERT INTO kategori (nama_kategori, deskripsi) VALUES
('Alat Tulis', 'Pulpen, pensil, spidol, penghapus, dan korektor'),
('Kertas & Buku', 'Kertas HVS, buku tulis, sticky notes, dan amplop'),
('Kantor & Arsip', 'Map plastik, ordner, stapler, dan penjepit kertas');

INSERT INTO produk (kategori_id, kode_produk, nama_produk, harga, stok) VALUES
(1, 'ATK-001', 'Pulpen Gel Hitam 0.5mm (1 Pak)', 24000, 35),
(2, 'ATK-002', 'Kertas HVS A4 80gsm (1 Rim)', 54000, 20),
(2, 'ATK-003', 'Buku Tulis Campus 58 Lbr (1 Pak)', 42000, 25),
(3, 'ATK-004', 'Stapler HD-10 + Isi (1 Set)', 17500, 40),
(2, 'ATK-005', 'Sticky Notes Warna 3x3 (1 Pad)', 8500, 60),
(3, 'ATK-006', 'Map Plastik Kancing Folio (1 Lusin)', 30000, 18);
