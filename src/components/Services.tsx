import React from 'react'
import { Link } from 'react-router-dom'
import './Services.css'

const engineeringServices = [
  {
    title: 'Perangkat Lunak Kustom',
    description:
      'Aplikasi web dan mobile untuk alur kerja internal, manajemen stok, integrasi sistem, hingga migrasi dari pencatatan lama.',
    path: '/services/custom-solution',
  },
  {
    title: 'Integrasi AI Praktis',
    description:
      'Penerapan AI pada titik yang mudah diverifikasi—seperti deteksi anomali harga supplier, pembacaan faktur (OCR), dan asisten dokumen internal.',
    path: '/services/ai-integration',
  },
  {
    title: 'Konsultasi & Pendampingan',
    description:
      'Evaluasi alur kerja bisnis, perencanaan migrasi sistem, serta pelatihan langsung bagi staf pengguna.',
    path: '/services/consulting',
  },
]

const Services: React.FC = () => {
  return (
    <section id="layanan" className="services-section section">
      <div className="container">
        <div className="services-split">
          <div className="services-intro">
            <span className="section-kicker">Layanan</span>
            <h2>Layanan pengembangan</h2>
            <p>
              Selain merawat ApotekApp dan PulsaApp, kami menerima pekerjaan pengembangan perangkat lunak kustom secara selektif.
            </p>
            <Link to="/services" className="services-all-link">
              Lihat ruang lingkup layanan →
            </Link>
          </div>

          <div className="services-list">
            {engineeringServices.map((service) => (
              <Link key={service.title} to={service.path} className="service-item">
                <div className="service-item__head">
                  <h3>{service.title}</h3>
                  <span className="service-item__arrow" aria-hidden="true">→</span>
                </div>
                <p>{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
