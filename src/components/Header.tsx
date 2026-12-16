import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext'
import './Header.css'
import logoImage from '../assets/logo.webp'

interface NavDropdownItem {
  label: string
  path: string
  description: string
  externalUrl?: string
}

const productItems: NavDropdownItem[] = [
  {
    label: 'ApotekApp',
    path: '/products/apotekapp',
    externalUrl: 'https://apotek.kancio.com/',
    description: 'Pengelolaan kasir, stok FEFO, pembelian PBF, dan resep BPJS apotek',
  },
  {
    label: 'PulsaApp',
    path: '/products/pulsaapp',
    externalUrl: 'https://ppob.kancio.com/',
    description: 'Transaksi pulsa, paket data, token PLN, dan pembayaran tagihan PPOB',
  },
]

const serviceItems: NavDropdownItem[] = [
  {
    label: 'Pengembangan Perangkat Lunak Kustom',
    path: '/services/custom-solution',
    description: 'Aplikasi web dan mobile yang mengikuti alur kerja operasional Anda',
  },
  {
    label: 'Integrasi AI Praktis',
    path: '/services/ai-integration',
    description: 'Deteksi anomali harga, pembacaan dokumen, dan otomasi yang terukur',
  },
  {
    label: 'Konsultasi & Implementasi',
    path: '/services/consulting',
    description: 'Pendampingan migrasi sistem, audit alur kerja, dan pelatihan staf',
  },
]

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<'products' | 'services' | null>(null)
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        e.preventDefault()
        navigate('/admin')
      }
      if (e.key === 'Escape') {
        setActiveDropdown(null)
        setIsMobileMenuOpen(false)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [navigate])

  useEffect(() => {
    document.body.classList.toggle('menu-open', isMobileMenuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [isMobileMenuOpen])

  useEffect(() => {
    setIsMobileMenuOpen(false)
    setActiveDropdown(null)
  }, [location.pathname])

  const handleDropdownEnter = (menu: 'products' | 'services') => {
    if (isMobileMenuOpen) return
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current)
    setActiveDropdown(menu)
  }

  const handleDropdownLeave = () => {
    if (isMobileMenuOpen) return
    dropdownTimeout.current = setTimeout(() => setActiveDropdown(null), 140)
  }

  const toggleDropdown = (e: React.MouseEvent, menu: 'products' | 'services') => {
    e.preventDefault()
    e.stopPropagation()
    setActiveDropdown((prev) => (prev === menu ? null : menu))
  }

  const handleSectionLink = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault()
    setIsMobileMenuOpen(false)
    setActiveDropdown(null)
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      }, 150)
    } else {
      document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false)
    setActiveDropdown(null)
  }

  return (
    <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
      <div className="container">
        <nav className="nav" aria-label="Navigasi utama">
          <div className="nav__brand">
            <Link to="/" className="logo" onClick={handleLinkClick}>
              <img src={logoImage} alt="Logo Kancio" className="logo__image" width="28" height="28" />
              <span className="logo__text">Kancio</span>
            </Link>
          </div>

          <div
            className={`nav__menu ${isMobileMenuOpen ? 'nav__menu--open' : ''}`}
            role={isMobileMenuOpen ? 'dialog' : undefined}
            aria-modal={isMobileMenuOpen ? 'true' : undefined}
            aria-label={isMobileMenuOpen ? 'Menu navigasi' : undefined}
          >
            <div className="nav__drawer-header">
              <Link to="/" className="logo" onClick={handleLinkClick}>
                <img src={logoImage} alt="Logo Kancio" className="logo__image" width="26" height="26" />
                <span className="logo__text">Kancio</span>
              </Link>
              <button
                type="button"
                className="drawer__close-btn"
                onClick={() => {
                  setIsMobileMenuOpen(false)
                  setActiveDropdown(null)
                }}
                aria-label="Tutup menu navigasi"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <ul className="nav__list">
              {/* Produk */}
              <li
                className={`nav__item nav__item--dropdown ${activeDropdown === 'products' ? 'nav__item--active' : ''}`}
                onMouseEnter={() => handleDropdownEnter('products')}
                onMouseLeave={handleDropdownLeave}
              >
                <button
                  type="button"
                  className={`nav__link nav__dropdown-trigger ${location.pathname.startsWith('/products') ? 'nav__link--active' : ''}`}
                  aria-expanded={activeDropdown === 'products'}
                  onClick={(e) => toggleDropdown(e, 'products')}
                >
                  <span>Produk</span>
                  <svg className="nav__chevron" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <div className="nav__dropdown">
                  <div className="dropdown__inner">
                    {productItems.map((item) => (
                      <div key={item.path} className="dropdown__product-group">
                        <Link to={item.path} className="dropdown__item" onClick={handleLinkClick}>
                          <span className="dropdown__item-label">{item.label}</span>
                          <span className="dropdown__item-desc">{item.description}</span>
                        </Link>
                        {item.externalUrl && (
                          <a
                            href={item.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dropdown__portal-link"
                            onClick={handleLinkClick}
                          >
                            Buka {item.externalUrl.replace('https://', '').replace(/\/$/, '')} ↗
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </li>

              {/* Layanan */}
              <li
                className={`nav__item nav__item--dropdown ${activeDropdown === 'services' ? 'nav__item--active' : ''}`}
                onMouseEnter={() => handleDropdownEnter('services')}
                onMouseLeave={handleDropdownLeave}
              >
                <button
                  type="button"
                  className={`nav__link nav__dropdown-trigger ${location.pathname.startsWith('/services') ? 'nav__link--active' : ''}`}
                  aria-expanded={activeDropdown === 'services'}
                  onClick={(e) => toggleDropdown(e, 'services')}
                >
                  <span>Layanan</span>
                  <svg className="nav__chevron" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <div className="nav__dropdown">
                  <div className="dropdown__inner">
                    {serviceItems.map((item) => (
                      <Link key={item.path} to={item.path} className="dropdown__item" onClick={handleLinkClick}>
                        <span className="dropdown__item-label">{item.label}</span>
                        <span className="dropdown__item-desc">{item.description}</span>
                      </Link>
                    ))}
                    <Link to="/services" className="dropdown__item dropdown__item--footer" onClick={handleLinkClick}>
                      Lihat semua layanan →
                    </Link>
                  </div>
                </div>
              </li>

              {/* Tentang Kami */}
              <li className="nav__item">
                <a
                  href="#tentang-kami"
                  className="nav__link"
                  onClick={(e) => handleSectionLink(e, '#tentang-kami')}
                >
                  Tentang Kami
                </a>
              </li>

              {/* Catatan */}
              <li className="nav__item">
                <Link
                  to="/blogs"
                  className={`nav__link ${location.pathname.startsWith('/blog') ? 'nav__link--active' : ''}`}
                  onClick={handleLinkClick}
                >
                  Catatan
                </Link>
              </li>

              {/* Kontak */}
              <li className="nav__item">
                <a
                  href="#kontak"
                  className="nav__link"
                  onClick={(e) => handleSectionLink(e, '#kontak')}
                >
                  Kontak
                </a>
              </li>
            </ul>

            <div className="nav__drawer-footer">
              <div className="drawer__theme-row">
                <span className="drawer__theme-label">Tampilan</span>
                <div className="drawer__theme-switch">
                  <button
                    type="button"
                    className={`drawer__theme-btn ${theme === 'light' ? 'drawer__theme-btn--active' : ''}`}
                    onClick={() => theme !== 'light' && toggleTheme()}
                    aria-pressed={theme === 'light'}
                  >
                    Terang
                  </button>
                  <button
                    type="button"
                    className={`drawer__theme-btn ${theme === 'dark' ? 'drawer__theme-btn--active' : ''}`}
                    onClick={() => theme !== 'dark' && toggleTheme()}
                    aria-pressed={theme === 'dark'}
                  >
                    Gelap
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="nav__actions">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Ganti ke mode gelap' : 'Ganti ke mode terang'}
              title={theme === 'light' ? 'Mode gelap' : 'Mode terang'}
            >
              {theme === 'dark' ? (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              className={`nav__toggle ${isMobileMenuOpen ? 'nav__toggle--open' : ''}`}
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-label={isMobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={isMobileMenuOpen}
            >
              <span />
              <span />
            </button>
          </div>

          {isMobileMenuOpen && (
            <div
              className="nav__mobile-backdrop"
              onClick={() => {
                setIsMobileMenuOpen(false)
                setActiveDropdown(null)
              }}
              aria-hidden="true"
            />
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header
