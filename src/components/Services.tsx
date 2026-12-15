import React from 'react'
import { Link } from 'react-router-dom'
import './Services.css'

const engineeringServices = [
  {
    tier: 'Layanan Rekayasa',
    title: 'Pengembangan Perangkat Lunak Kustom',
    description:
      'Kami merancang aplikasi web dan mobile untuk alur kerja internal yang tidak cukup ditangani oleh perangkat lunak siap pakai—seperti pencatatan operasional, manajemen stok, dan pelaporan.',
    examples: [
      'Aplikasi web operasional & portal internal',
      'Aplikasi mobile untuk tim lapangan atau kasir',
      'Integrasi antar-sistem dan migrasi data lama',
    ],
    path: '/services/custom-solution',
  },
  {
    tier: 'Kapabilitas Rekayasa',
    title: 'Integrasi AI Praktis',
    description:
      'Kami menerapkan AI hanya pada titik yang manfaatnya konkret dan mudah diverifikasi—bukan sekadar pelengkap tampilan.',
    examples: [
      'Mendeteksi perubahan harga beli obat yang tidak biasa dari supplier',
      'Ekstraksi data otomatis dari dokumen atau faktur (OCR)',
      'Asisten layanan pelanggan berbasis dokumen operasional',
    ],
    path: '/services/ai-integration',
  },
  {
    tier: 'Dukungan Implementasi',
    title: 'Konsultasi & Pendampingan',
    description:
      'Membantu tim bisnis menata alur kerja sebelum memilih atau membangun sistem, termasuk pendampingan migrasi dan pelatihan staf operasional.',
    examples: [
      'Evaluasi alur kerja kasir, gudang, dan pembelian',
      'Perencanaan migrasi dari pencatatan manual atau aplikasi lama',
      'Pelatihan penggunaan sistem untuk staf operasional',
    ],
    path: '/services/consulting',
  },
]

const Services: React.FC = () => {
  return (
    <section id="layanan" className="services-section section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Layanan Rekayasa</span>
          <h2>Dukungan pengembangan untuk kebutuhan di luar produk utama kami.</h2>
          <p>
            Selain merawat ApotekApp dan PulsaApp, kami menerima pekerjaan pengembangan perangkat lunak kustom dan integrasi AI secara selektif bagi bisnis yang memiliki persoalan operasional spesifik.
          </p>
        </div>

        <div className="services-list">
          {engineeringServices.map((service) => (
            <article key={service.title} className="service-row">
              <div className="service-row__head">
                <span className="service-row__tier">{service.tier}</span>
                <h3 className="service-row__title">{service.title}</h3>
              </div>

              <div className="service-row__body">
                <p className="service-row__desc">{service.description}</p>
                <ul className="service-row__examples">
                  {service.examples.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ul>
                <Link to={service.path} className="service-row__link">
                  Pelajari ruang lingkup layanan →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
