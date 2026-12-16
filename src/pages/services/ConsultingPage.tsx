import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSEO } from '../../hooks/useSEO'
import './EditorialServicePage.css'

const auditQuestions = [
  {
    id: 'data',
    question: '1. Bagaimana pencatatan transaksi dan stok Anda dijalankan saat ini?',
    options: [
      { text: 'Sebagian besar masih di buku catatan atau file spreadsheet terpisah', score: 1 },
      { text: 'Sudah memakai aplikasi, namun data antar-bagian belum saling terhubung', score: 2 },
      { text: 'Sudah terpusat di satu sistem dan rutin diperiksa berkala', score: 3 },
    ],
  },
  {
    id: 'backup',
    question: '2. Bagaimana kondisi penyimpanan data dan cadangan (backup) sistem Anda?',
    options: [
      { text: 'Tersimpan di satu komputer lokal tanpa backup terjadwal', score: 1 },
      { text: 'Sudah memakai server/cloud namun backup masih dilakukan manual', score: 2 },
      { text: 'Backup terjadwal otomatis dan prosedur pemulihan sudah diuji', score: 3 },
    ],
  },
  {
    id: 'team',
    question: '3. Seberapa mudah staf baru mempelajari alur sistem operasional Anda?',
    options: [
      { text: 'Masih sangat bergantung pada satu atau dua orang lama', score: 1 },
      { text: 'Ada alur kerja dasar, tetapi panduan tertulis belum lengkap', score: 2 },
      { text: 'Alur jelas, terdokumentasi, dan staf baru cepat beradaptasi', score: 3 },
    ],
  },
]

const consultingPillars = [
  {
    kicker: 'Audit Operasional',
    title: 'Evaluasi Sistem & Alur Kerja',
    desc: 'Meninjau bagaimana staf bekerja di kasir, gudang, dan administrasi untuk menemukan titik hambatan, duplikasi input, dan celah ketidaksesuaian data.',
  },
  {
    kicker: 'Migrasi Sistem',
    title: 'Pendampingan Perpindahan Sistem Lama',
    desc: 'Merencanakan pembersihan data master, migrasi saldo awal stok, serta masa transisi dari pencatatan lama agar pelayanan harian tetap berjalan.',
  },
  {
    kicker: 'Perencanaan',
    title: 'Prioritas Pengembangan Bertahap',
    desc: 'Menyusun urutan perbaikan yang realistis sesuai kapasitas tim dan anggaran—membedakan mana yang perlu dibeli, diperbaiki, atau dibangun sendiri.',
  },
  {
    kicker: 'Pelatihan',
    title: 'Dokumentasi & Pendampingan Staf',
    desc: 'Menyusun panduan operasional praktis dan mendampingi tim di lapangan agar sistem benar-benar dipakai secara konsisten.',
  },
]

const ConsultingPage: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, number>>({
    data: 1,
    backup: 1,
    team: 1,
  })

  const [booking, setBooking] = useState({
    name: '',
    company: '',
    preferredDate: '',
    preferredTime: '10:00 WIB',
    notes: '',
  })

  const totalScore = (answers.data || 1) + (answers.backup || 1) + (answers.team || 1)

  let readinessLabel = 'Tahap Dasar — Perlu Fondasi Pencatatan'
  let recommendation =
    'Prioritaskan pemusatan data transaksi dan stok, penjadwalan backup otomatis, serta dokumentasi alur kerja inti agar operasional tidak bergantung pada satu perangkat atau satu orang.'

  if (totalScore >= 8) {
    readinessLabel = 'Siap Pengembangan Lanjut'
    recommendation =
      'Fondasi pencatatan dan tim Anda sudah tertata. Fokus berikutnya dapat diarahkan ke integrasi antar-sistem, pemantauan anomali data, atau ekspansi cabang.'
  } else if (totalScore >= 5) {
    readinessLabel = 'Tahap Transisi — Perlu Penyatuan Alur'
    recommendation =
      'Fokus pada penyatuan data antar-bagian, pembersihan data master, dan penyusunan panduan tertulis agar migrasi serta penambahan staf berjalan lebih mulus.'
  }

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!booking.name.trim()) return

    const lines = [
      'Halo tim Kancio,',
      '',
      'Saya ingin menjadwalkan sesi konsultasi & pendampingan implementasi:',
      `- Nama: ${booking.name.trim()}`,
      `- Usaha / Organisasi: ${booking.company.trim() || '-'}`,
      `- Perkiraan Jadwal: ${booking.preferredDate || 'Fleksibel'} (${booking.preferredTime})`,
      `- Kondisi Awal: ${readinessLabel}`,
      booking.notes.trim() ? `- Catatan: ${booking.notes.trim()}` : '- Catatan: Ingin membahas penataan alur kerja & migrasi sistem.',
    ]
    window.open(
      `https://wa.me/6282325600996?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  useSEO({
    title: 'Konsultasi & Pendampingan Implementasi Sistem — Kancio',
    description:
      'Pendampingan evaluasi alur kerja, perencanaan migrasi dari sistem lama, penyusunan prioritas pengembangan, dan pelatihan staf operasional.',
    keywords:
      'konsultasi sistem bisnis, migrasi aplikasi, audit alur kerja operasional, pelatihan staf sistem, kancio',
    canonicalUrl: 'https://kancio.com/services/consulting',
  })

  return (
    <main className="es-page">
      {/* Hero */}
      <section className="es-hero">
        <div className="container">
          <nav className="es-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <Link to="/services">Layanan</Link>
            <span aria-hidden="true">/</span>
            <span>Konsultasi &amp; Implementasi</span>
          </nav>

          <div className="es-hero__inner">
            <span className="section-kicker">Dukungan Implementasi · Konsultasi</span>
            <h1 className="es-hero__title">
              Menata alur kerja dan arsitektur sebelum menulis baris kode pertama.
            </h1>
            <p className="es-hero__desc">
              Banyak proyek perangkat lunak tersendat bukan karena teknologinya, melainkan karena alur kerja dan proses migrasi staf belum siap. Kami mendampingi pemetaan kebutuhan hingga tim Anda benar-benar nyaman memakai sistem baru.
            </p>
            <div className="es-hero__actions">
              <a href="#evaluasi" className="btn btn--primary btn--large">
                Cek Kesiapan Sistem Anda
              </a>
              <a href="#diskusi" className="btn btn--secondary btn--large">
                Jadwalkan Diskusi
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Evaluasi Mandiri */}
      <section className="es-section es-section--alt" id="evaluasi">
        <div className="container">
          <div className="es-section__header">
            <span className="section-kicker">Evaluasi Singkat</span>
            <h2>Gambaran kesiapan sistem operasional Anda saat ini.</h2>
            <p>
              Jawab tiga pertanyaan berikut untuk memetakan prioritas pembenahan yang paling relevan dengan kondisi usaha Anda.
            </p>
          </div>

          <div className="es-workspace">
            <div className="es-workspace__grid">
              <div>
                {auditQuestions.map((q) => (
                  <div key={q.id} className="es-group">
                    <span className="es-group__label">{q.question}</span>
                    <div className="es-options es-options--stack">
                      {q.options.map((opt) => (
                        <button
                          key={opt.text}
                          type="button"
                          className={`es-option-btn ${answers[q.id] === opt.score ? 'es-option-btn--active' : ''}`}
                          onClick={() => setAnswers({ ...answers, [q.id]: opt.score })}
                        >
                          {opt.text}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="es-summary">
                <span className="es-summary__kicker">Ringkasan Kondisi</span>
                <div className="es-summary__metric" style={{ fontSize: '1.45rem' }}>
                  {readinessLabel}
                </div>

                <div className="es-summary__block">
                  <span className="es-summary__block-title">Langkah awal yang disarankan</span>
                  <p className="es-summary__sub" style={{ marginBottom: 0 }}>
                    {recommendation}
                  </p>
                </div>

                <p className="es-summary__note">
                  Hasil ini dapat dijadikan bahan awal saat kita berdiskusi mengenai prioritas perbaikan di usaha Anda.
                </p>

                <a href="#diskusi" className="btn btn--primary" style={{ width: '100%' }}>
                  Bahas Langkah Berikutnya
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fokus Pendampingan */}
      <section className="es-section">
        <div className="container">
          <div className="es-section__header">
            <span className="section-kicker">Fokus Pendampingan</span>
            <h2>Empat hal yang biasa kami bantu di lapangan.</h2>
          </div>

          <div className="es-grid-2">
            {consultingPillars.map((pillar) => (
              <article key={pillar.title} className="es-card">
                <span className="es-card__kicker">{pillar.kicker}</span>
                <h3 className="es-card__title">{pillar.title}</h3>
                <p className="es-card__desc" style={{ marginBottom: 0 }}>
                  {pillar.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Jadwalkan Diskusi */}
      <section className="es-section es-section--alt" id="diskusi">
        <div className="container">
          <div className="es-form-grid">
            <div>
              <span className="section-kicker">Jadwalkan Sesi</span>
              <h2>Diskusikan kendala sistem atau rencana migrasi Anda.</h2>
              <p>
                Sesi awal berlangsung sekitar 30 menit melalui WhatsApp atau Google Meet untuk memahami konteks bisnis Anda sebelum menentukan bentuk pendampingan yang sesuai.
              </p>

              <div className="es-points">
                <div className="es-point">
                  <h4>Berangkat dari praktik nyata</h4>
                  <p>Saran yang kami berikan disusun dari pengalaman langsung mendampingi operasional harian, bukan teori semata.</p>
                </div>
                <div className="es-point">
                  <h4>Catatan rangkuman tertulis</h4>
                  <p>Setelah diskusi, Anda akan menerima poin-poin langkah perbaikan yang dapat langsung ditindaklanjuti.</p>
                </div>
              </div>
            </div>

            <div className="es-form-card">
              <form onSubmit={handleBookingSubmit} className="es-form">
                <div className="es-field">
                  <label htmlFor="cons-name">Nama Anda</label>
                  <input
                    id="cons-name"
                    type="text"
                    required
                    placeholder="Misalnya: Dian Prasetyo"
                    value={booking.name}
                    onChange={(e) => setBooking({ ...booking, name: e.target.value })}
                  />
                </div>

                <div className="es-field">
                  <label htmlFor="cons-company">Nama usaha / organisasi (opsional)</label>
                  <input
                    id="cons-company"
                    type="text"
                    placeholder="Misalnya: PT Surya Logistik"
                    value={booking.company}
                    onChange={(e) => setBooking({ ...booking, company: e.target.value })}
                  />
                </div>

                <div className="es-form__row">
                  <div className="es-field">
                    <label htmlFor="cons-date">Pilihan tanggal (opsional)</label>
                    <input
                      id="cons-date"
                      type="date"
                      value={booking.preferredDate}
                      onChange={(e) => setBooking({ ...booking, preferredDate: e.target.value })}
                    />
                  </div>
                  <div className="es-field">
                    <label htmlFor="cons-time">Waktu diskusi</label>
                    <select
                      id="cons-time"
                      name="preferredTime"
                      value={booking.preferredTime}
                      onChange={(e) => setBooking({ ...booking, preferredTime: e.target.value })}
                    >
                      <option value="10:00 WIB">10:00 WIB</option>
                      <option value="14:00 WIB">14:00 WIB</option>
                      <option value="16:00 WIB">16:00 WIB</option>
                      <option value="19:30 WIB">19:30 WIB</option>
                    </select>
                  </div>
                </div>

                <div className="es-field">
                  <label htmlFor="cons-notes">Topik utama yang ingin dibahas (opsional)</label>
                  <textarea
                    id="cons-notes"
                    rows={3}
                    placeholder="Contoh: Kami ingin memindahkan pencatatan stok dari Excel ke sistem terpusat tanpa mengganggu operasional."
                    value={booking.notes}
                    onChange={(e) => setBooking({ ...booking, notes: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn--primary" style={{ width: '100%' }}>
                  Lanjutkan ke WhatsApp Kancio ↗
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default ConsultingPage
