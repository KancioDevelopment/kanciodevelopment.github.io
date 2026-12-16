---
title: "Berawal dari Meja Kasir Apotek: Mengapa Kami Membangun Perangkat Lunak dari Persoalan Operasional"
date: "2026-12-15"
excerpt: "Catatan tentang bagaimana pengalaman mengelola stok obat, resep BPJS, dan pembelian PBF membentuk cara kami merancang perangkat lunak di Kancio."
image: "/images/apotekapp-bpjs-dashboard.webp"
category: "Catatan Produk"
readTime: "4 menit baca"
author: "Tim Kancio"
tags: ["apotekapp", "operasional", "engineering", "kancio"]
---

Ketika pertama kali ikut mengelola operasional sebuah apotek, kami menyadari ada jarak yang cukup lebar antara laporan di layar komputer dan kenyataan di rak obat.

Di atas kertas, penjualan terlihat berjalan baik. Namun begitu dilakukan pemeriksaan stok fisik, persoalan yang sesungguhnya baru muncul: ada batch obat yang selisih tanpa jejak mutasi yang jelas, ada obat yang mendekati tanggal kedaluwarsa karena batch baru terjual lebih dulu, dan ada perubahan harga beli dari distributor PBF yang baru disadari ketika margin sudah tergerus.

Di sisi lain, staf kasir dan apoteker setiap hari juga berhadapan dengan administrasi resep BPJS PRB dan Kapitasi, pencatatan faktur pembelian, serta pergantian shift yang membuat pencatatan manual mudah tercecer.

## Apa yang Kami Pelajari di Lapangan

Pengalaman langsung di apotek mengajarkan kami beberapa hal sederhana yang kini menjadi pegangan saat membangun perangkat lunak di Kancio:

1. **Pencatatan harus mengikuti ritme kerja kasir dan gudang.** Jika sebuah fitur membutuhkan terlalu banyak langkah saat antrean ramai, staf akan mencari jalan pintas dan data menjadi tidak dapat dipercaya.
2. **Alokasi FEFO bukan sekadar label.** Batch obat dengan tanggal kedaluwarsa terdekat perlu diarahkan sejak transaksi dibuat, agar pemeriksaan stock opname memiliki riwayat mutasi yang bisa ditelusuri.
3. **Kepatuhan operasional tidak boleh bergantung pada satu orang.** Ketika ada staf baru atau migrasi sistem, alur kerja dan panduan penggunaan harus cukup jelas agar operasional tetap berjalan.
4. **Teknologi AI hanya berguna jika manfaatnya konkret.** Di ApotekApp, kami memakainya untuk membantu pemilik melihat perubahan harga beli obat yang tidak biasa dibanding riwayat faktur—bukan sekadar hiasan tampilan.

## Cara Kami Merawat Produk

Setiap pembaruan di ApotekApp maupun PulsaApp kami uji kembali melalui penggunaan sehari-hari. Kami lebih memilih merilis perbaikan kecil yang benar-benar mengurangi pekerjaan administratif di meja kasir dibandingkan menambah fitur yang jarang dipakai.

Jika Anda sedang menghadapi persoalan serupa di apotek atau operasional bisnis Anda, Anda dapat menghubungi kami secara langsung melalui halaman kontak di Kancio.
