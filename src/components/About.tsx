import React from 'react'
import './About.css'

const fieldLessons = [
  {
    area: 'Kasir & Pencatatan Transaksi',
    detail:
      'Laporan penjualan yang terlihat baik belum tentu menggambarkan kondisi persediaan yang sebenarnya. Sistem perlu mencatat transaksi dengan cepat tanpa membuka celah kekeliruan pencatatan.',
  },
  {
    area: 'Stok Fisik & Batch Kedaluwarsa',
    detail:
      'Ketidaksesuaian stok fisik dengan catatan sistem sering muncul karena perpindahan obat antar-rak, stok minus yang tidak terlacak, atau batch lama yang terlewat dijual.',
  },
  {
    area: 'Pembelian & Perbandingan PBF',
    detail:
      'Dengan modal pengadaan yang terbatas, pemilik apotek perlu melihat riwayat harga beli antar-supplier secara jujur agar perubahan harga yang tidak biasa segera terlihat.',
  },
  {
    area: 'Migrasi & Kepatuhan Staf',
    detail:
      'Perangkat lunak yang baik tidak boleh membuat operasional bergantung pada satu orang. Alur kerja harus cukup jelas untuk dipelajari staf baru saat migrasi sistem.',
  },
]

const About: React.FC = () => {
  return (
    <section id="pengalaman" className="practice-section section">
      <div className="container">
        <div className="practice-grid">
          <div className="practice-story">
            <span className="section-kicker">Lahir dari Operasional Nyata</span>
            <h2 className="practice-story__title">
              Berawal dari meja kasir sebuah apotek.
            </h2>

            <div className="practice-story__body">
              <p>
                Saat mengelola apotek secara langsung, kami menemukan bahwa laporan penjualan yang terlihat rapi di layar belum tentu mencerminkan kondisi persediaan yang sebenarnya di rak.
              </p>
              <p>
                Ada obat yang sulit ditelusuri riwayat keluar-masuknya, perbedaan harga beli antar-supplier PBF yang luput diperhatikan, beban administrasi resep BPJS yang menyita waktu pelayanan, hingga proses migrasi sistem yang kerap tersendat saat staf harus beradaptasi.
              </p>
              <p>
                Kami mulai membangun ApotekApp untuk menyelesaikan persoalan-persoalan tersebut satu per satu. Setiap perubahan pada sistem kami pelajari kembali melalui penggunaannya dalam operasional sehari-hari.
              </p>
              <p className="practice-story__closing">
                Pengalaman lapangan inilah yang membentuk cara kami merancang dan membangun perangkat lunak di Kancio.
              </p>
            </div>
          </div>

          <div className="practice-lessons">
            <h3 className="practice-lessons__heading">
              Persoalan lapangan yang membentuk produk kami
            </h3>
            <div className="practice-lessons__list">
              {fieldLessons.map((item) => (
                <div key={item.area} className="practice-lesson">
                  <h4>{item.area}</h4>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
