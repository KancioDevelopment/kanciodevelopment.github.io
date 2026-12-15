import React from 'react'
import { Link } from 'react-router-dom'
import './CompanySection.css'

const principles = [
  {
    title: 'Mengamati langsung di lapangan',
    desc: 'Kami mempelajari cara staf bekerja di kasir, gudang, dan bagian pembelian sebelum menulis fitur baru.',
  },
  {
    title: 'Komunikasi yang jujur dan terukur',
    desc: 'Kami menghindari janji absolut dan hanya menyampaikan kemampuan sistem yang benar-benar bisa diuji oleh pengguna.',
  },
  {
    title: 'Dokumentasi sebagai bagian dari produk',
    desc: 'Panduan penggunaan kami tulis agar tim operasional dapat belajar mandiri tanpa selalu bergantung pada satu orang.',
  },
]

const CompanySection: React.FC = () => {
  return (
    <section id="tentang-kami" className="company-section section">
      <div className="container">
        <div className="company-grid">
          <div className="company-intro">
            <span className="section-kicker">Tentang Kami</span>
            <h2>Perusahaan perangkat lunak independen dari Indonesia.</h2>
            <p>
              Kancio dibangun oleh tim kecil yang terbiasa berada di dua sisi sekaligus: menjalankan operasional bisnis harian dan merancang perangkat lunak untuk menopangnya.
            </p>
            <p>
              Kami percaya perangkat lunak bisnis yang baik tidak harus rumit atau penuh istilah besar. Ia cukup dapat diandalkan setiap hari saat kasir melayani pelanggan, saat gudang menghitung stok, dan saat pemilik meninjau laporan di akhir hari.
            </p>

            <div className="company-links">
              <Link to="/blogs" className="company-link">
                Baca Catatan &amp; Artikel →
              </Link>
              <Link to="/support" className="company-link">
                Pusat Bantuan →
              </Link>
              <a
                href="https://github.com/KancioDevelopment"
                target="_blank"
                rel="noopener noreferrer"
                className="company-link"
              >
                GitHub Kancio ↗
              </a>
            </div>
          </div>

          <div className="company-principles">
            <h3 className="company-principles__heading">Cara kami bekerja</h3>
            <div className="company-principles__list">
              {principles.map((item) => (
                <div key={item.title} className="company-principle">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CompanySection
