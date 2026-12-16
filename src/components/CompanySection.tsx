import React from 'react'
import { Link } from 'react-router-dom'
import './CompanySection.css'

const principles = [
  {
    title: 'Mengamati sebelum membangun',
    desc: 'Setiap fitur berangkat dari cara tim bekerja sehari-hari, bukan dari daftar asumsi.',
  },
  {
    title: 'Jujur terhadap batas sistem',
    desc: 'Kami hanya menyampaikan kemampuan yang benar-benar tersedia dan dapat langsung diuji.',
  },
  {
    title: 'Dokumentasi yang bisa dipakai',
    desc: 'Panduan ditulis ringkas agar staf baru dapat belajar mandiri tanpa bergantung pada satu orang.',
  },
]

const CompanySection: React.FC = () => {
  return (
    <section id="tentang-kami" className="company-section section">
      <div className="container">
        <div className="company-top">
          <div className="company-statement">
            <span className="section-kicker">Tentang Kancio</span>
            <h2>Tim kecil yang membangun dan merawat produknya sendiri.</h2>
          </div>

          <div className="company-narrative">
            <p>
              Kancio berdiri di Indonesia sebagai perusahaan perangkat lunak independen. Kami tumbuh dari tim kecil yang merancang, menulis kode, sekaligus mendampingi pengguna secara langsung.
            </p>
            <div className="company-links">
              <Link to="/blogs" className="company-link">
                Catatan &amp; Artikel →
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
                GitHub ↗
              </a>
            </div>
          </div>
        </div>

        <div className="company-principles">
          {principles.map((item) => (
            <div key={item.title} className="company-principle">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CompanySection
