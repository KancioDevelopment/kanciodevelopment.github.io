import React from 'react'
import apotekBpjsScreenshot from '../assets/screenshots/apotekapp-bpjs-dashboard.webp'
import './Hero.css'

const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
    e.preventDefault()
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero__inner">
          <p className="hero__kicker">Kancio — Perusahaan Perangkat Lunak Independen</p>

          <h1 className="hero__title">
            Kami membangun perangkat lunak dari persoalan bisnis sehari-hari.
          </h1>

          <p className="hero__subtitle">
            Dari pengelolaan stok obat di apotek hingga transaksi produk digital, Kancio mengembangkan aplikasi berdasarkan pengalaman langsung di lapangan.
          </p>

          <div className="hero__actions">
            <a
              href="#produk"
              className="btn btn--primary btn--large"
              onClick={(e) => scrollToSection(e, '#produk')}
            >
              Jelajahi Produk
            </a>
            <a
              href="#kontak"
              className="btn btn--secondary btn--large"
              onClick={(e) => scrollToSection(e, '#kontak')}
            >
              Diskusikan Kebutuhan Anda
            </a>
          </div>
        </div>

        <figure className="hero__showcase">
          <div className="hero__frame">
            <div className="hero__frame-bar" aria-hidden="true">
              <span className="hero__frame-dots">
                <span />
                <span />
                <span />
              </span>
              <span className="hero__frame-url">apotek.kancio.com — Daftar Penjualan BPJS PRB</span>
            </div>
            <img
              src={apotekBpjsScreenshot}
              alt="Tampilan asli modul Daftar Penjualan BPJS PRB di ApotekApp yang menampilkan daftar transaksi resep, status tinjauan, dan filter bulan dengan data pasien yang telah dianonimkan"
              className="hero__screenshot"
              fetchPriority="high"
              width="1600"
              height="993"
            />
          </div>
          <figcaption className="hero__caption">
            <strong>ApotekApp di operasional nyata:</strong> pengelolaan daftar penjualan dan resep BPJS PRB (Kronis) beserta status tinjauan sebelum pelaporan. Nama pasien pada tangkapan layar telah dianonimkan.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

export default Hero
