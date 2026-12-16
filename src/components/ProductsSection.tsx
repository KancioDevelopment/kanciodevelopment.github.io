import React from 'react'
import apotekLiveScreenshot from '../assets/screenshots/apotekapp-live.webp'
import pulsaLiveScreenshot from '../assets/screenshots/pulsaapp-live.webp'
import './ProductsSection.css'

const ProductsSection: React.FC = () => {
  return (
    <section id="produk" className="products-section section">
      <div className="container">
        <div className="products-header">
          <span className="section-kicker">Produk</span>
          <h2>Dua produk kami.</h2>
        </div>

        <div className="products-grid">
          {/* Produk 1: ApotekApp */}
          <article className="product-item">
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
                alt="Tampilan situs ApotekApp di apotek.kancio.com"
                loading="lazy"
                width="1440"
                height="900"
              />
            </a>

            <div className="product-item__body">
              <h3 className="product-item__title">ApotekApp</h3>
              <p className="product-item__lead">
                Kelola apotek dari kasir hingga pengadaan obat.
              </p>
              <p className="product-item__desc">
                Pantau pergerakan stok, telusuri selisih persediaan, bandingkan harga pembelian dari PBF, dan kelola administrasi resep BPJS.
              </p>
              <a
                href="https://apotek.kancio.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="product-item__link"
              >
                Pelajari ApotekApp ↗
              </a>
            </div>
          </article>

          {/* Produk 2: PulsaApp */}
          <article className="product-item">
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
                alt="Tampilan situs PulsaApp di ppob.kancio.com"
                loading="lazy"
                width="1440"
                height="900"
              />
            </a>

            <div className="product-item__body">
              <h3 className="product-item__title">PulsaApp</h3>
              <p className="product-item__lead">
                Satu tempat untuk transaksi produk digital.
              </p>
              <p className="product-item__desc">
                Layani pembelian pulsa, paket data, token listrik, dan pembayaran tagihan dengan riwayat transaksi serta bukti pembayaran yang mudah diakses.
              </p>
              <a
                href="https://ppob.kancio.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="product-item__link"
              >
                Pelajari PulsaApp ↗
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default ProductsSection
