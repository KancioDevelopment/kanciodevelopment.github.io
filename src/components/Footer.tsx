import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import logoImage from '../assets/logo.webp'
import './Footer.css'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()
  const navigate = useNavigate()
  const location = useLocation()

  const handleSectionNav = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault()
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      }, 150)
    } else {
      document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <img src={logoImage} alt="Logo Kancio" width="26" height="26" loading="lazy" />
              <span>Kancio</span>
            </Link>
            <p className="footer__desc">
              Perusahaan perangkat lunak independen yang membangun aplikasi operasional dari pengalaman bisnis sehari-hari di Indonesia.
            </p>
            <div className="footer__contact-inline">
              <a href="mailto:kancio.indonesia@gmail.com">kancio.indonesia@gmail.com</a>
              <span aria-hidden="true">·</span>
              <a href="https://wa.me/6282325600996" target="_blank" rel="noopener noreferrer">
                +62 823-2560-0996
              </a>
            </div>
          </div>

          <div className="footer__columns">
            <div className="footer__col">
              <h4 className="footer__col-title">Produk</h4>
              <ul>
                <li>
                  <a href="https://apotek.kancio.com/" target="_blank" rel="noopener noreferrer">
                    ApotekApp ↗
                  </a>
                </li>
                <li>
                  <a href="https://ppob.kancio.com/" target="_blank" rel="noopener noreferrer">
                    PulsaApp ↗
                  </a>
                </li>
                <li>
                  <Link to="/products/apotekapp/bpjs-guide">Panduan BPJS ApotekApp</Link>
                </li>
                <li>
                  <Link to="/products/apotekapp/presensi-guide">Panduan Presensi ApotekApp</Link>
                </li>
              </ul>
            </div>

            <div className="footer__col">
              <h4 className="footer__col-title">Layanan</h4>
              <ul>
                <li>
                  <Link to="/services/custom-solution">Perangkat Lunak Kustom</Link>
                </li>
                <li>
                  <Link to="/services/ai-integration">Integrasi AI Praktis</Link>
                </li>
                <li>
                  <Link to="/services/consulting">Konsultasi &amp; Implementasi</Link>
                </li>
                <li>
                  <Link to="/services">Semua Layanan</Link>
                </li>
              </ul>
            </div>

            <div className="footer__col">
              <h4 className="footer__col-title">Perusahaan</h4>
              <ul>
                <li>
                  <a href="#tentang-kami" onClick={(e) => handleSectionNav(e, '#tentang-kami')}>
                    Tentang Kami
                  </a>
                </li>
                <li>
                  <Link to="/blogs">Catatan &amp; Artikel</Link>
                </li>
                <li>
                  <Link to="/support">Pusat Bantuan</Link>
                </li>
                <li>
                  <a href="#kontak" onClick={(e) => handleSectionNav(e, '#kontak')}>
                    Kontak
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer__col">
              <h4 className="footer__col-title">Legalitas &amp; Kanal</h4>
              <ul>
                <li>
                  <Link to="/kebijakan-privasi">Kebijakan Privasi</Link>
                </li>
                <li>
                  <Link to="/syarat-layanan">Syarat Layanan</Link>
                </li>
                <li>
                  <a
                    href="https://github.com/KancioDevelopment"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/kancio-bima-indonesia?originalSubdomain=id"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © {currentYear} Kancio Development. Hak cipta dilindungi.
          </p>
          <button
            type="button"
            className="footer__back-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Kembali ke atas ↑
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
