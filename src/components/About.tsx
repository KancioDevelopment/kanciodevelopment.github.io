import React from 'react'
import './About.css'

const fieldLessons = [
  {
    area: 'Kasir & transaksi',
    detail: 'Pencatatan cepat di kasir harus tetap menjaga akurasi persediaan di belakang layar.',
  },
  {
    area: 'Stok & kedaluwarsa',
    detail: 'Selisih stok dan obat kedaluwarsa paling mudah dicegah bila setiap batch tercatat sejak penerimaan.',
  },
  {
    area: 'Pembelian PBF',
    detail: 'Riwayat harga beli antar-supplier membantu pemilik segera melihat perubahan harga yang janggal.',
  },
  {
    area: 'Adaptasi tim',
    detail: 'Alur kerja harus cukup jelas dipelajari staf baru agar bisnis tidak bergantung pada satu orang.',
  },
]

const About: React.FC = () => {
  return (
    <section id="pengalaman" className="practice-section section">
      <div className="container">
        <article className="practice-editorial">
          <span className="section-kicker">Cerita kami</span>
          <h2 className="practice-editorial__title">
            Berawal dari meja kasir sebuah apotek.
          </h2>

          <div className="practice-editorial__body">
            <p>
              Saat mengelola apotek sendiri, kami mendapati laporan penjualan yang rapi di layar belum tentu sesuai dengan isi rak. Obat sulit ditelusuri keluar-masuknya, kenaikan harga dari PBF luput terpantau, dan administrasi resep BPJS menyita waktu pelayanan.
            </p>
            <p>
              Dari sana kami mulai menulis ApotekApp untuk dipakai sendiri—memperbaiki satu persoalan demi satu persoalan, lalu mengujinya langsung setiap hari bersama tim apotek.
            </p>
            <blockquote className="practice-editorial__quote">
              “Perangkat lunak bisnis yang baik tidak perlu penuh istilah besar. Ia cukup dapat diandalkan saat kasir melayani pelanggan dan saat pemilik meninjau laporan di akhir hari.”
            </blockquote>
          </div>
        </article>

        <div className="practice-learnings">
          <h3 className="practice-learnings__heading">Yang kami pelajari</h3>
          <div className="practice-learnings__grid">
            {fieldLessons.map((item) => (
              <div key={item.area} className="practice-learning">
                <h4>{item.area}</h4>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
