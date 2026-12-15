import React from 'react'
import { Link } from 'react-router-dom'
import './CaseStudiesSection.css'

const caseStudies = [
  {
    context: 'ApotekApp · Administrasi BPJS',
    title: 'Menata alur tinjauan resep BPJS PRB sebelum pelaporan klaim',
    problem:
      'Di banyak apotek, resep BPJS PRB dicatat terpisah dari kasir reguler sehingga kelengkapan data dan penyesuaian item baru diperiksa menjelang akhir bulan.',
    approach:
      'ApotekApp memisahkan daftar transaksi berstatus tertunda agar apoteker dapat meninjau, melengkapi detail resep, dan mencocokkan berkas CSV secara bertahap.',
    linkLabel: 'Baca panduan alur BPJS',
    linkTo: '/products/apotekapp/bpjs-guide',
  },
  {
    context: 'ApotekApp · Pengendalian Persediaan',
    title: 'Menelusuri selisih stok dan mencegah obat kedaluwarsa di rak',
    problem:
      'Tanpa pencatatan per batch dan tanggal kedaluwarsa, selisih stok saat opname sulit dilacak penyebabnya dan batch lama berisiko tertinggal di gudang.',
    approach:
      'Setiap penerimaan faktur dan penjualan kasir terhubung ke batch FEFO dan kartu stok, sehingga riwayat mutasi dapat diaudit per item saat opname dilakukan.',
    linkLabel: 'Lihat dokumentasi ApotekApp',
    linkTo: '/products/apotekapp',
  },
  {
    context: 'PulsaApp · Operasional Loket',
    title: 'Menyatukan transaksi produk digital dan bukti struk pelanggan',
    problem:
      'Loket pembayaran dan konter sering mencatat transaksi secara manual di buku atau berpindah-pindah aplikasi sehingga rekap harian memakan waktu.',
    approach:
      'PulsaApp mencatat seluruh transaksi pulsa, token listrik, dompet digital, dan tagihan dalam satu riwayat dengan dukungan cetak struk Bluetooth dan PDF.',
    linkLabel: 'Lihat informasi PulsaApp',
    linkTo: '/products/pulsaapp',
  },
]

const CaseStudiesSection: React.FC = () => {
  return (
    <section id="studi-kasus" className="cases-section section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Implementasi &amp; Studi Kasus</span>
          <h2>Bagaimana perangkat lunak kami bekerja di lapangan.</h2>
          <p>
            Alih-alih menampilkan angka klaim tanpa konteks, berikut adalah persoalan operasional yang kami tangani dan alur kerja nyata yang tersedia di produk Kancio.
          </p>
        </div>

        <div className="cases-grid">
          {caseStudies.map((item) => (
            <article key={item.title} className="case-card">
              <span className="case-card__context">{item.context}</span>
              <h3 className="case-card__title">{item.title}</h3>

              <div className="case-card__block">
                <span className="case-card__label">Persoalan</span>
                <p>{item.problem}</p>
              </div>

              <div className="case-card__block">
                <span className="case-card__label">Pendekatan Sistem</span>
                <p>{item.approach}</p>
              </div>

              <Link to={item.linkTo} className="case-card__link">
                {item.linkLabel} →
              </Link>
            </article>
          ))}
        </div>

        <div className="cases-notes-bar">
          <p>
            Ingin membaca catatan teknis, panduan fitur, dan tulisan seputar pengembangan produk Kancio?
          </p>
          <Link to="/blogs" className="cases-notes-link">
            Buka Catatan &amp; Artikel →
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CaseStudiesSection
