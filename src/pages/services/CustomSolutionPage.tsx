import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSEO } from '../../hooks/useSEO'
import './EditorialServicePage.css'

const capabilities = [
  {
    kicker: 'Aplikasi Web',
    title: 'Portal Operasional & Backoffice',
    desc: 'Sistem berbasis browser untuk pencatatan harian, pembagian hak akses staf, persetujuan dokumen, dan pemantauan laporan antar-bagian.',
  },
  {
    kicker: 'Aplikasi Mobile',
    title: 'Aplikasi untuk Tim Lapangan & Kasir',
    desc: 'Antarmuka yang ringkas untuk staf yang bekerja langsung di rak, gudang, atau kunjungan lapangan dengan fokus pada kecepatan input.',
  },
  {
    kicker: 'Operasional Harian',
    title: 'Sistem Kasir, Stok & Pembelian',
    desc: 'Pencatatan kartu stok, mutasi barang, stock opname, alokasi batch kedaluwarsa (FEFO/FIFO), serta pencatatan faktur supplier.',
  },
  {
    kicker: 'Layanan Pelanggan',
    title: 'Katalog & Pemesanan Online',
    desc: 'Halaman publik agar pelanggan dapat memeriksa ketersediaan produk, mengirim permintaan, atau melacak status pesanan secara mandiri.',
  },
  {
    kicker: 'Integrasi',
    title: 'Koneksi Perangkat & Pihak Ketiga',
    desc: 'Penghubungan sistem dengan printer struk thermal/Bluetooth, barcode scanner, kanal pembayaran (QRIS/VA), WhatsApp, dan API mitra.',
  },
  {
    kicker: 'Keberlanjutan',
    title: 'Migrasi Data & Pemeliharaan',
    desc: 'Pemindahan data master dari pencatatan lama, penjadwalan backup berkala, serta pendampingan saat tim Anda mulai menggunakan sistem.',
  },
]

const platformChoices = [
  {
    id: 'web',
    label: 'Aplikasi Web Operasional',
    note: 'Cocok untuk kasir komputer, backoffice, gudang, dan akses lintas perangkat tanpa instalasi.',
  },
  {
    id: 'mobile',
    label: 'Aplikasi Mobile (Android / iOS)',
    note: 'Cocok untuk staf lapangan, kurir, presensi, atau penggunaan harian lewat ponsel.',
  },
  {
    id: 'both',
    label: 'Web Backoffice + Mobile Lapangan',
    note: 'Cocok bila tim operasional di lapangan dan tim administrasi di kantor berbagi satu data.',
  },
]

const focusChoices = [
  { id: 'pos', label: 'Kasir & Pencatatan Transaksi' },
  { id: 'inventory', label: 'Stok, Gudang & Pembelian' },
  { id: 'portal', label: 'Portal Pelanggan / Pemesanan' },
  { id: 'internal', label: 'Persetujuan & Laporan Internal' },
]

const integrationChoices = [
  { id: 'hardware', label: 'Printer struk / barcode scanner' },
  { id: 'payment', label: 'Pembayaran QRIS / Virtual Account' },
  { id: 'wa', label: 'Notifikasi WhatsApp / email' },
  { id: 'migration', label: 'Impor data dari Excel / sistem lama' },
]

const CustomSolutionPage: React.FC = () => {
  const [selectedPlatform, setSelectedPlatform] = useState(platformChoices[0].id)
  const [selectedFocus, setSelectedFocus] = useState(focusChoices[0].id)
  const [selectedIntegrations, setSelectedIntegrations] = useState<string[]>(['migration'])

  const [booking, setBooking] = useState({
    name: '',
    company: '',
    preferredDate: '',
    preferredTime: '10:00 WIB',
    notes: '',
  })

  const currentPlatform =
    platformChoices.find((item) => item.id === selectedPlatform) || platformChoices[0]
  const currentFocus =
    focusChoices.find((item) => item.id === selectedFocus) || focusChoices[0]

  const toggleIntegration = (id: string) => {
    setSelectedIntegrations((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!booking.name.trim()) return

    const chosenIntegrations = integrationChoices
      .filter((item) => selectedIntegrations.includes(item.id))
      .map((item) => item.label)

    const lines = [
      'Halo tim Kancio,',
      '',
      'Saya ingin mendiskusikan pengembangan perangkat lunak kustom:',
      `- Nama: ${booking.name.trim()}`,
      `- Usaha / Organisasi: ${booking.company.trim() || '-'}`,
      `- Perkiraan Jadwal: ${booking.preferredDate || 'Fleksibel'} (${booking.preferredTime})`,
      `- Platform: ${currentPlatform.label}`,
      `- Fokus Utama: ${currentFocus.label}`,
      `- Integrasi: ${chosenIntegrations.length > 0 ? chosenIntegrations.join(', ') : 'Belum ditentukan'}`,
      booking.notes.trim() ? `- Catatan: ${booking.notes.trim()}` : '- Catatan: Ingin membahas ruang lingkup dan tahapan pengerjaan.',
    ]
    window.open(
      `https://wa.me/6282325600996?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  useSEO({
    title: 'Pengembangan Perangkat Lunak Kustom — Kancio',
    description:
      'Layanan pengembangan aplikasi web dan mobile kustom dari Kancio yang disesuaikan dengan alur kerja operasional bisnis Anda, lengkap dengan serah terima kode sumber dan pendampingan.',
    keywords:
      'pengembangan perangkat lunak kustom, aplikasi web operasional, aplikasi mobile bisnis, sistem kasir stok kustom, kancio',
    canonicalUrl: 'https://kancio.com/services/custom-solution',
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
            <span>Perangkat Lunak Kustom</span>
          </nav>

          <div className="es-hero__inner">
            <span className="section-kicker">Layanan Rekayasa · Perangkat Lunak Kustom</span>
            <h1 className="es-hero__title">
              Aplikasi yang dibangun mengikuti alur kerja nyata di usaha Anda.
            </h1>
            <p className="es-hero__desc">
              Ketika perangkat lunak siap pakai tidak lagi cocok dengan cara kerja kasir, gudang, atau tim administrasi Anda, kami merancang aplikasi web dan mobile yang sederhana, terstruktur, dan mudah dirawat.
            </p>
            <div className="es-hero__actions">
              <a href="#kebutuhan" className="btn btn--primary btn--large">
                Petakan Kebutuhan Awal
              </a>
              <a href="#diskusi" className="btn btn--secondary btn--large">
                Jadwalkan Diskusi
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Pemetaan Kebutuhan Awal */}
      <section className="es-section es-section--alt" id="kebutuhan">
        <div className="container">
          <div className="es-section__header">
            <span className="section-kicker">Pemetaan Awal</span>
            <h2>Susun gambaran ringkas sistem yang Anda butuhkan.</h2>
            <p>
              Pilih bentuk platform, fokus operasional, dan kebutuhan integrasi agar kami mendapat konteks awal sebelum sesi diskusi.
            </p>
          </div>

          <div className="es-workspace">
            <div className="es-workspace__grid">
              <div>
                <div className="es-group">
                  <span className="es-group__label">1. Bentuk platform utama</span>
                  <div className="es-options es-options--stack">
                    {platformChoices.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`es-option-btn ${selectedPlatform === item.id ? 'es-option-btn--active' : ''}`}
                        onClick={() => setSelectedPlatform(item.id)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="es-group">
                  <span className="es-group__label">2. Fokus proses yang paling mendesak</span>
                  <div className="es-options">
                    {focusChoices.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`es-option-btn ${selectedFocus === item.id ? 'es-option-btn--active' : ''}`}
                        onClick={() => setSelectedFocus(item.id)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="es-group">
                  <span className="es-group__label">3. Integrasi yang perlu disiapkan</span>
                  <div className="es-check-grid">
                    {integrationChoices.map((item) => {
                      const active = selectedIntegrations.includes(item.id)
                      return (
                        <label
                          key={item.id}
                          className={`es-check-item ${active ? 'es-check-item--active' : ''}`}
                        >
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => toggleIntegration(item.id)}
                          />
                          <span>{item.label}</span>
                        </label>
                      )
                    })}
                  </div>
                </div>
              </div>

              <div className="es-summary">
                <span className="es-summary__kicker">Ringkasan Pemetaan</span>
                <div className="es-summary__metric" style={{ fontSize: '1.35rem' }}>
                  {currentPlatform.label}
                </div>
                <p className="es-summary__sub">{currentPlatform.note}</p>

                <div className="es-summary__block">
                  <span className="es-summary__block-title">Prioritas modul tahap pertama</span>
                  <p className="es-summary__sub" style={{ marginBottom: 0 }}>
                    {currentFocus.label}
                  </p>
                </div>

                <div className="es-summary__block">
                  <span className="es-summary__block-title">Standar serah terima Kancio</span>
                  <ul className="es-list" style={{ marginBottom: 0 }}>
                    <li>Pemetaan alur kerja dan rancangan layar sebelum pembangunan</li>
                    <li>Serah terima kode sumber dan kepemilikan database</li>
                    <li>Panduan penggunaan tertulis untuk staf operasional</li>
                    <li>Masa garansi perbaikan bug pasca rilis</li>
                  </ul>
                </div>

                <p className="es-summary__note">
                  Pilihan di atas otomatis disertakan saat Anda mengirim formulir diskusi di bawah.
                </p>

                <a href="#diskusi" className="btn btn--primary" style={{ width: '100%' }}>
                  Lanjut ke Formulir Diskusi
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cakupan Pengembangan */}
      <section className="es-section">
        <div className="container">
          <div className="es-section__header">
            <span className="section-kicker">Cakupan Pengembangan</span>
            <h2>Area yang biasa kami bangun untuk operasional bisnis.</h2>
            <p>
              Pengalaman kami merawat ApotekApp dan PulsaApp membantu kami memahami detail kecil di meja kasir, gudang, dan pembukuan.
            </p>
          </div>

          <div className="es-grid-3">
            {capabilities.map((cap) => (
              <article key={cap.title} className="es-card">
                <span className="es-card__kicker">{cap.kicker}</span>
                <h3 className="es-card__title">{cap.title}</h3>
                <p className="es-card__desc" style={{ marginBottom: 0 }}>
                  {cap.desc}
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
              <span className="section-kicker">Mulai Diskusi</span>
              <h2>Bicarakan langsung dengan tim yang mengerjakan aplikasinya.</h2>
              <p>
                Sesi diskusi awal berlangsung sekitar 30 menit melalui WhatsApp atau Google Meet untuk memahami proses kerja Anda, menentukan prioritas tahap pertama, dan menyusun estimasi pengerjaan yang realistis.
              </p>

              <div className="es-points">
                <div className="es-point">
                  <h4>Langsung bersama tim teknis</h4>
                  <p>Anda berbicara langsung dengan orang yang merancang alur kerja dan membangun sistemnya.</p>
                </div>
                <div className="es-point">
                  <h4>Rekomendasi ruang lingkup tertulis</h4>
                  <p>Setelah sesi awal, Anda menerima ringkasan tahapan kerja dan perkiraan durasi sebagai bahan pertimbangan.</p>
                </div>
              </div>
            </div>

            <div className="es-form-card">
              <form onSubmit={handleBookingSubmit} className="es-form">
                <div className="es-field">
                  <label htmlFor="cs-name">Nama Anda</label>
                  <input
                    id="cs-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Misalnya: Budi Santoso"
                    value={booking.name}
                    onChange={(e) => setBooking({ ...booking, name: e.target.value })}
                  />
                </div>

                <div className="es-field">
                  <label htmlFor="cs-company">Nama usaha / organisasi (opsional)</label>
                  <input
                    id="cs-company"
                    name="company"
                    type="text"
                    placeholder="Misalnya: PT Surya Niaga"
                    value={booking.company}
                    onChange={(e) => setBooking({ ...booking, company: e.target.value })}
                  />
                </div>

                <div className="es-form__row">
                  <div className="es-field">
                    <label htmlFor="cs-date">Pilihan tanggal (opsional)</label>
                    <input
                      id="cs-date"
                      name="preferredDate"
                      type="date"
                      value={booking.preferredDate}
                      onChange={(e) => setBooking({ ...booking, preferredDate: e.target.value })}
                    />
                  </div>
                  <div className="es-field">
                    <label htmlFor="cs-time">Waktu diskusi</label>
                    <select
                      id="cs-time"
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
                  <label htmlFor="cs-notes">Ceritakan singkat kebutuhan Anda (opsional)</label>
                  <textarea
                    id="cs-notes"
                    name="notes"
                    rows={3}
                    placeholder="Contoh: Kami ingin aplikasi pencatatan stok gudang dan pengiriman antar-cabang yang mudah dipakai staf."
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

export default CustomSolutionPage
