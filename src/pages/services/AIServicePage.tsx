import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSEO } from '../../hooks/useSEO'
import './EditorialServicePage.css'

const aiCapabilities = [
  {
    kicker: 'Dokumen & Input',
    title: 'Pembacaan Faktur & Nota (OCR)',
    desc: 'Membantu mengubah foto faktur pembelian, nota supplier, atau dokumen rutin menjadi draf data terstruktur yang siap diperiksa staf sebelum disimpan.',
  },
  {
    kicker: 'Pengawasan Harga',
    title: 'Deteksi Perubahan Harga Beli',
    desc: 'Membandingkan harga beli baru dari supplier terhadap riwayat faktur sebelumnya agar lonjakan harga yang tidak biasa segera terlihat oleh pemilik.',
  },
  {
    kicker: 'Layanan Informasi',
    title: 'Asisten Informasi Pelanggan',
    desc: 'Menjawab pertanyaan umum pelanggan melalui WhatsApp atau web berdasarkan katalog produk dan ketentuan layanan yang Anda tentukan sendiri.',
  },
  {
    kicker: 'Arsip Internal',
    title: 'Pencarian Dokumen & SOP',
    desc: 'Memudahkan staf mencari panduan kerja, kebijakan internal, atau arsip catatan lama tanpa harus membuka puluhan berkas secara manual.',
  },
  {
    kicker: 'Persediaan',
    title: 'Analisis Pola Permintaan Stok',
    desc: 'Merangkum pergerakan barang dari riwayat penjualan sebagai bahan pertimbangan saat menyusun daftar pembelian ulang.',
  },
  {
    kicker: 'Administrasi',
    title: 'Otomasi Tugas Rutin',
    desc: 'Menyusun ringkasan laporan harian, pengingat jatuh tempo, atau pengecekan kelengkapan data agar pekerjaan administratif tidak menumpuk.',
  },
]

const workflowExamples = [
  {
    id: 'anomaly',
    label: 'Deteksi Harga Beli PBF',
    context: 'Contoh alur pemeriksaan faktur masuk di operasional apotek:',
    inputTitle: 'Data faktur yang masuk',
    inputSample:
      'Faktur pembelian mencatat item Betahistine 6mg seharga Rp 24.500/box. Riwayat 3 faktur terakhir dari PBF tercatat di kisaran Rp 18.000–Rp 18.500/box.',
    processTitle: 'Yang dilakukan sistem',
    processSteps: [
      'Membandingkan harga satuan pada draf faktur terhadap riwayat pembelian sebelumnya.',
      'Menandai item yang melampaui batas selisih wajar sebelum faktur disetujui masuk stok.',
      'Menampilkan catatan perbandingan supplier lain yang pernah digunakan.',
    ],
    outputSummary: 'Pemilik mendapat tanda peringatan sebelum menyetujui faktur, bukan baru menyadari perubahan harga di akhir bulan.',
  },
  {
    id: 'ocr',
    label: 'Pembacaan Nota & Faktur (OCR)',
    context: 'Contoh alur ekstraksi data dari foto dokumen pembelian:',
    inputTitle: 'Dokumen yang diunggah staf',
    inputSample:
      'Foto faktur pembelian dari distributor berisi nama supplier, nomor faktur, daftar item obat, jumlah, dan harga satuan.',
    processTitle: 'Yang dilakukan sistem',
    processSteps: [
      'Membaca teks tabel pada gambar menjadi baris item terstruktur.',
      'Mencocokkan nama item dengan master produk yang sudah ada di database.',
      'Menyajikan draf untuk ditinjau dan dikonfirmasi staf sebelum masuk kartu stok.',
    ],
    outputSummary: 'Mengurangi waktu ketik ulang manual sambil tetap mempertahankan pemeriksaan manusia sebelum data disimpan.',
  },
  {
    id: 'assistant',
    label: 'Asisten Informasi Operasional',
    context: 'Contoh alur respons pertanyaan rutin pelanggan atau staf:',
    inputTitle: 'Pertanyaan yang masuk',
    inputSample:
      '"Apakah apotek buka sampai malam, dan bagaimana cara mengecek ketersediaan obat sebelum datang?"',
    processTitle: 'Yang dilakukan sistem',
    processSteps: [
      'Mengambil jawaban hanya dari dokumen jam operasional dan panduan resmi yang telah disetujui.',
      'Mengarahkan pertanyaan di luar cakupan (seperti konsultasi klinis) langsung ke apoteker atau staf.',
      'Mencatat riwayat pertanyaan yang paling sering muncul untuk perbaikan panduan.',
    ],
    outputSummary: 'Pertanyaan berulang terjawab konsisten, sementara keputusan medis dan kasus khusus tetap ditangani staf.',
  },
]

const AIServicePage: React.FC = () => {
  const [activeExample, setActiveExample] = useState(0)
  const [booking, setBooking] = useState({
    name: '',
    company: '',
    preferredDate: '',
    preferredTime: '14:00 WIB',
    notes: '',
  })

  const example = workflowExamples[activeExample]

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!booking.name.trim()) return

    const lines = [
      'Halo tim Kancio,',
      '',
      'Saya ingin berdiskusi mengenai integrasi AI untuk operasional bisnis:',
      `- Nama: ${booking.name.trim()}`,
      `- Usaha / Organisasi: ${booking.company.trim() || '-'}`,
      `- Perkiraan Jadwal: ${booking.preferredDate || 'Fleksibel'} (${booking.preferredTime})`,
      booking.notes.trim() ? `- Kebutuhan: ${booking.notes.trim()}` : '- Kebutuhan: Evaluasi alur kerja yang dapat dibantu AI.',
    ]
    window.open(
      `https://wa.me/6282325600996?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  useSEO({
    title: 'Integrasi AI Praktis untuk Operasional Bisnis — Kancio',
    description:
      'Layanan integrasi AI praktis dari Kancio: pembacaan dokumen faktur (OCR), deteksi perubahan harga beli yang tidak biasa, pencarian dokumen internal, dan asisten informasi operasional.',
    keywords:
      'integrasi ai praktis, ocr faktur, deteksi anomali harga beli, asisten whatsapp operasional, kancio',
    canonicalUrl: 'https://kancio.com/services/ai-integration',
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
            <span>Integrasi AI Praktis</span>
          </nav>

          <div className="es-hero__inner">
            <span className="section-kicker">Kapabilitas Rekayasa · Integrasi AI</span>
            <h1 className="es-hero__title">
              Menerapkan AI hanya pada bagian pekerjaan yang manfaatnya konkret.
            </h1>
            <p className="es-hero__desc">
              Kami tidak memasang AI sebagai hiasan tampilan. Kami menggunakannya untuk membantu tugas spesifik yang menyita waktu—seperti membaca faktur pembelian, menandai lonjakan harga supplier, dan menjawab pertanyaan rutin berdasarkan data Anda.
            </p>
            <div className="es-hero__actions">
              <a href="#contoh-alur" className="btn btn--primary btn--large">
                Lihat Contoh Alur Kerja
              </a>
              <a href="#diskusi" className="btn btn--secondary btn--large">
                Diskusikan Kebutuhan Anda
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contoh Alur Kerja */}
      <section className="es-section es-section--alt" id="contoh-alur">
        <div className="container">
          <div className="es-section__header">
            <span className="section-kicker">Ilustrasi Alur Kerja</span>
            <h2>Bagaimana AI bekerja berdampingan dengan staf Anda.</h2>
            <p>
              Pilih skenario di bawah untuk melihat contoh input, proses yang dijalankan sistem, dan peran verifikasi manusia sebelum data disimpan.
            </p>
          </div>

          <div className="es-workspace">
            <div className="es-tabs" role="tablist" aria-label="Contoh skenario penerapan AI">
              {workflowExamples.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeExample}
                  className={`es-tab ${idx === activeExample ? 'es-tab--active' : ''}`}
                  onClick={() => setActiveExample(idx)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="es-workspace__grid">
              <div>
                <p className="es-card__desc" style={{ marginBottom: '1rem' }}>
                  {example.context}
                </p>
                <span className="es-group__label">{example.inputTitle}</span>
                <div className="es-sample-box">{example.inputSample}</div>
              </div>

              <div className="es-summary">
                <span className="es-summary__kicker">{example.processTitle}</span>
                <ul className="es-list" style={{ marginTop: '0.75rem' }}>
                  {example.processSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
                <div className="es-summary__block">
                  <span className="es-summary__block-title">Manfaat operasional</span>
                  <p className="es-summary__sub" style={{ marginBottom: 0 }}>
                    {example.outputSummary}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ruang Lingkup */}
      <section className="es-section">
        <div className="container">
          <div className="es-section__header">
            <span className="section-kicker">Cakupan Implementasi</span>
            <h2>Enam area penerapan yang paling sering dibutuhkan.</h2>
            <p>
              Setiap implementasi dirancang dengan batas tanggung jawab yang jelas dan selalu menyertakan jejak audit agar hasil sistem bisa diperiksa kembali.
            </p>
          </div>

          <div className="es-grid-3">
            {aiCapabilities.map((cap) => (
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

      {/* Diskusi */}
      <section className="es-section es-section--alt" id="diskusi">
        <div className="container">
          <div className="es-form-grid">
            <div>
              <span className="section-kicker">Evaluasi Kelayakan</span>
              <h2>Periksa apakah pekerjaan Anda memang membutuhkan AI.</h2>
              <p>
                Dalam banyak kasus, persoalan operasional bisa diselesaikan lebih cepat dan lebih murah dengan aturan sistem biasa. Kami akan menyampaikan secara jujur mana yang layak dibantu AI dan mana yang tidak.
              </p>

              <div className="es-points">
                <div className="es-point">
                  <h4>Mulai dari uji coba kecil</h4>
                  <p>Kami menyarankan validasi pada satu jenis dokumen atau satu alur kerja terlebih dahulu sebelum diperluas.</p>
                </div>
                <div className="es-point">
                  <h4>Kontrol data tetap di tangan Anda</h4>
                  <p>Data operasional dikelola sesuai kebijakan privasi dan tidak dipakai untuk melatih model publik.</p>
                </div>
              </div>
            </div>

            <div className="es-form-card">
              <form onSubmit={handleBookingSubmit} className="es-form">
                <div className="es-field">
                  <label htmlFor="ai-name">Nama Anda</label>
                  <input
                    id="ai-name"
                    type="text"
                    required
                    placeholder="Misalnya: Farhan Pratama"
                    value={booking.name}
                    onChange={(e) => setBooking({ ...booking, name: e.target.value })}
                  />
                </div>

                <div className="es-field">
                  <label htmlFor="ai-company">Nama usaha / organisasi (opsional)</label>
                  <input
                    id="ai-company"
                    type="text"
                    placeholder="Misalnya: PT Retail Sinergi"
                    value={booking.company}
                    onChange={(e) => setBooking({ ...booking, company: e.target.value })}
                  />
                </div>

                <div className="es-form__row">
                  <div className="es-field">
                    <label htmlFor="ai-date">Pilihan tanggal (opsional)</label>
                    <input
                      id="ai-date"
                      type="date"
                      value={booking.preferredDate}
                      onChange={(e) => setBooking({ ...booking, preferredDate: e.target.value })}
                    />
                  </div>
                  <div className="es-field">
                    <label htmlFor="ai-time">Waktu diskusi</label>
                    <select
                      id="ai-time"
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
                  <label htmlFor="ai-notes">Pekerjaan yang ingin dibantu (opsional)</label>
                  <textarea
                    id="ai-notes"
                    rows={3}
                    placeholder="Contoh: Kami menerima puluhan faktur supplier setiap minggu dan ingin mempercepat input serta cek harga."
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

export default AIServicePage
