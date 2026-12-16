import React from 'react'
import { Link } from 'react-router-dom'
import './CaseStudiesSection.css'

const usageExamples = [
  {
    index: '01',
    product: 'ApotekApp',
    title: 'Menata tinjauan resep BPJS sebelum pelaporan klaim',
    summary:
      'Transaksi resep berstatus tertunda dipisahkan dari kasir reguler agar apoteker dapat melengkapi detail dan mencocokkan berkas secara bertahap sebelum akhir bulan.',
    linkLabel: 'Baca panduan alur BPJS',
    linkTo: '/products/apotekapp/bpjs-guide',
    isExternal: false,
  },
  {
    index: '02',
    product: 'ApotekApp',
    title: 'Menelusuri selisih stok saat opname per rak',
    summary:
      'Setiap penerimaan faktur dan penjualan kasir terhubung ke riwayat mutasi item, sehingga penyebab selisih dan obat mendekati kedaluwarsa dapat dilacak lebih cepat.',
    linkLabel: 'Pelajari ApotekApp',
    linkTo: 'https://apotek.kancio.com/',
    isExternal: true,
  },
  {
    index: '03',
    product: 'PulsaApp',
    title: 'Menyatukan transaksi produk digital dan bukti pembayaran',
    summary:
      'Penjualan pulsa, token listrik, dan pembayaran tagihan tercatat dalam satu riwayat dengan bukti transaksi yang mudah dicetak atau dibagikan ke pelanggan.',
    linkLabel: 'Pelajari PulsaApp',
    linkTo: 'https://ppob.kancio.com/',
    isExternal: true,
  },
]

const CaseStudiesSection: React.FC = () => {
  return (
    <section id="contoh-penggunaan" className="cases-section section">
      <div className="container">
        <div className="cases-header">
          <span className="section-kicker">Contoh penggunaan</span>
          <h2>Alur kerja yang ditangani produk kami.</h2>
        </div>

        <ol className="cases-list">
          {usageExamples.map((item) => (
            <li key={item.index} className="case-row">
              <div className="case-row__meta">
                <span className="case-row__index">{item.index}</span>
                <span className="case-row__product">{item.product}</span>
              </div>

              <div className="case-row__content">
                <h3 className="case-row__title">{item.title}</h3>
                <p className="case-row__summary">{item.summary}</p>
              </div>

              <div className="case-row__action">
                {item.isExternal ? (
                  <a
                    href={item.linkTo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="case-row__link"
                  >
                    {item.linkLabel} ↗
                  </a>
                ) : (
                  <Link to={item.linkTo} className="case-row__link">
                    {item.linkLabel} →
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="cases-footer">
          <Link to="/blogs" className="cases-notes-link">
            Baca catatan &amp; panduan lainnya di Blog Kancio →
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CaseStudiesSection
