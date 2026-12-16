import React from 'react'
import { Link } from 'react-router-dom'
import apotekLiveScreenshot from '../assets/screenshots/apotekapp-live.webp'
import pulsaLiveScreenshot from '../assets/screenshots/pulsaapp-live.webp'
import './ProductsSection.css'

const ProductsSection: React.FC = () => {
  return (
    <section id="produk" className="products-section section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Produk Kami</span>
          <h2>Dua aplikasi untuk pekerjaan operasional yang nyata.</h2>
          <p>
            Kancio berfokus mengembangkan dan merawat dua produk perangkat lunak utama yang digunakan langsung dalam operasional harian: pengelolaan apotek dan layanan transaksi produk digital.
          </p>
        </div>

        <div className="products-stack">
          {/* Produk Utama 1: ApotekApp */}
          <article className="product-row product-row--flagship">
            <div className="product-row__content">
              <div className="product-row__meta">
                <span className="product-row__role">Produk Utama</span>
                <span className="product-row__domain">apotek.kancio.com</span>
              </div>

              <h3 className="product-row__title">ApotekApp</h3>
              <p className="product-row__lead">
                Perangkat lunak operasional apotek yang dirancang dari rutinitas kasir, gudang obat, pembelian ke PBF, hingga administrasi resep BPJS.
              </p>

              <ul className="product-row__list">
                <li>
                  <strong>Alokasi stok berbasis FEFO:</strong> membantu kasir mengeluarkan batch obat dengan tanggal kedaluwarsa terdekat terlebih dahulu dan mencatat mutasi kartu stok secara terurut.
                </li>
                <li>
                  <strong>Stock opname &amp; penelusuran selisih:</strong> memudahkan pemeriksaan stok fisik per rak dan pelacakan riwayat transaksi saat ditemukan ketidaksesuaian.
                </li>
                <li>
                  <strong>Pengelolaan resep BPJS PRB &amp; Kapitasi:</strong> menyediakan alur tinjauan resep dan pencocokan transaksi sebelum pelaporan klaim.
                </li>
                <li>
                  <strong>Pencatatan pembelian &amp; harga PBF:</strong> membantu pemilik membandingkan riwayat harga beli antar-supplier dan menandai lonjakan harga yang tidak biasa.
                </li>
              </ul>

              <div className="product-row__actions">
                <a
                  href="https://apotek.kancio.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  Buka ApotekApp ↗
                </a>
                <Link to="/products/apotekapp" className="btn btn--secondary">
                  Pelajari Fitur &amp; Panduan
                </Link>
              </div>

              <div className="product-row__docs">
                <span>Panduan operasional:</span>
                <Link to="/products/apotekapp/bpjs-guide">Alur Resep BPJS</Link>
                <span aria-hidden="true">·</span>
                <Link to="/products/apotekapp/presensi-guide">Presensi Staf Apotek</Link>
              </div>
            </div>

            <div className="product-row__visual">
              <a
                href="https://apotek.kancio.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="product-visual-frame"
                title="Buka apotek.kancio.com"
              >
                <div className="product-visual-bar" aria-hidden="true">
                  <span className="product-visual-dots">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span className="product-visual-url">apotek.kancio.com</span>
                </div>
                <img
                  src={apotekLiveScreenshot}
                  alt="Tangkapan layar portal ApotekApp di apotek.kancio.com menampilkan pencarian obat, alur stok FEFO, dan akses demo aplikasi"
                  loading="lazy"
                  width="1440"
                  height="900"
                />
              </a>
              <p className="product-visual-note">
                Tampilan portal web <strong>apotek.kancio.com</strong> — pencarian katalog obat, akses demo tanpa daftar, dan informasi modul operasional.
              </p>
            </div>
          </article>

          {/* Produk Utama 2: PulsaApp */}
          <article className="product-row">
            <div className="product-row__content">
              <div className="product-row__meta">
                <span className="product-row__role">Transaksi Produk Digital</span>
                <span className="product-row__domain">ppob.kancio.com</span>
              </div>

              <h3 className="product-row__title">PulsaApp</h3>
              <p className="product-row__lead">
                Aplikasi transaksi produk digital dan PPOB untuk konter, loket pembayaran, maupun kebutuhan transaksi harian dengan pencatatan riwayat yang rapi.
              </p>

              <ul className="product-row__list">
                <li>
                  <strong>Layanan produk digital harian:</strong> pengisian pulsa berbagai operator, paket data, token listrik PLN, dompet digital, dan pembayaran tagihan rutin.
                </li>
                <li>
                  <strong>Pengisian saldo fleksibel:</strong> mendukung metode pembayaran QRIS dan Virtual Account yang tercatat langsung ke saldo akun.
                </li>
                <li>
                  <strong>Cetak struk &amp; riwayat transaksi:</strong> setiap transaksi dapat dicetak melalui printer Bluetooth atau disimpan sebagai PDF untuk bukti pelanggan.
                </li>
                <li>
                  <strong>Penanganan transaksi gagal:</strong> status transaksi dipantau per permintaan dengan mekanisme pengembalian saldo apabila penyedia mengalami gangguan.
                </li>
              </ul>

              <div className="product-row__actions">
                <a
                  href="https://ppob.kancio.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  Buka PulsaApp ↗
                </a>
                <Link to="/products/pulsaapp" className="btn btn--secondary">
                  Lihat Katalog &amp; Informasi
                </Link>
              </div>
            </div>

            <div className="product-row__visual">
              <a
                href="https://ppob.kancio.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="product-visual-frame"
                title="Buka ppob.kancio.com"
              >
                <div className="product-visual-bar" aria-hidden="true">
                  <span className="product-visual-dots">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span className="product-visual-url">ppob.kancio.com</span>
                </div>
                <img
                  src={pulsaLiveScreenshot}
                  alt="Tangkapan layar portal Kancio PPOB di ppob.kancio.com menampilkan katalog pulsa, paket data, token PLN, e-wallet, dan deteksi operator"
                  loading="lazy"
                  width="1440"
                  height="900"
                />
              </a>
              <p className="product-visual-note">
                Tampilan portal web <strong>ppob.kancio.com</strong> — katalog prabayar dan pascabayar, deteksi operator otomatis, serta pelacakan pesanan.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default ProductsSection
