import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import './SupportPage.css'

interface FAQItem {
  id: string
  category: 'apotekapp' | 'pulsaapp' | 'custom' | 'billing'
  question: string
  answer: string
  label: string
}

const faqs: FAQItem[] = [
  {
    id: 'apotek-1',
    category: 'apotekapp',
    label: 'ApotekApp',
    question: 'Bagaimana cara memulai pendaftaran dan penyiapan awal ApotekApp?',
    answer:
      'Anda dapat langsung membuka portal resmi di https://apotek.kancio.com/ untuk mencoba demo atau menghubungi tim Kancio melalui WhatsApp. Kami dapat mendampingi impor data master obat, pencatatan batch dan tanggal kedaluwarsa (FEFO), hingga pengaturan hak akses kasir dan apoteker.',
  },
  {
    id: 'apotek-2',
    category: 'apotekapp',
    label: 'ApotekApp',
    question: 'Apakah ApotekApp mendukung pengelolaan resep BPJS (Kapitasi & PRB)?',
    answer:
      'Ya. ApotekApp menyediakan modul pencatatan resep BPJS PRB (Kronis) dan Kapitasi lengkap dengan daftar tinjauan transaksi sebelum pelaporan klaim. Anda juga dapat membaca alurnya di halaman Panduan BPJS ApotekApp.',
  },
  {
    id: 'apotek-3',
    category: 'apotekapp',
    label: 'ApotekApp',
    question: 'Perangkat apa yang dibutuhkan untuk menjalankan ApotekApp?',
    answer:
      'ApotekApp berjalan berbasis web melalui browser, sehingga dapat digunakan di komputer kasir, laptop, maupun tablet yang sudah tersedia di apotek tanpa perlu membeli server lokal khusus.',
  },
  {
    id: 'pulsa-1',
    category: 'pulsaapp',
    label: 'PulsaApp',
    question: 'Produk digital apa saja yang tersedia di PulsaApp?',
    answer:
      'PulsaApp melayani transaksi pulsa semua operator, paket data, token listrik PLN prabayar, pembayaran tagihan pascabayar, pengisian saldo dompet digital (DANA, GoPay, OVO, ShopeePay), serta voucher game. Daftar produk dan harga aktual dapat dilihat langsung di ppob.kancio.com.',
  },
  {
    id: 'pulsa-2',
    category: 'pulsaapp',
    label: 'PulsaApp',
    question: 'Bagaimana cara mengisi saldo dan memantau status transaksi di PulsaApp?',
    answer:
      'Pengisian saldo mendukung QRIS dan Virtual Account yang tercatat langsung ke akun setelah pembayaran terverifikasi. Setiap transaksi memiliki riwayat status; apabila transaksi gagal di sisi penyedia, saldo akan dikembalikan ke akun sesuai mekanisme sistem.',
  },
  {
    id: 'pulsa-3',
    category: 'pulsaapp',
    label: 'PulsaApp',
    question: 'Apakah PulsaApp mendukung cetak struk untuk pelanggan?',
    answer:
      'Ya. Bukti transaksi dapat dicetak melalui printer thermal Bluetooth (58mm/80mm) maupun disimpan dalam format PDF untuk dikirimkan ke pelanggan.',
  },
  {
    id: 'custom-1',
    category: 'custom',
    label: 'Layanan Rekayasa',
    question: 'Bagaimana alur kerja pembuatan aplikasi kustom atau integrasi AI di Kancio?',
    answer:
      'Kami memulai dari pemetaan alur kerja operasional Anda, penyusunan ruang lingkup dan tahapan pengerjaan, pengembangan bertahap dengan tinjauan rutin, pengujian lapangan, hingga pendampingan saat sistem mulai dipakai staf.',
  },
  {
    id: 'custom-2',
    category: 'custom',
    label: 'Layanan Rekayasa',
    question: 'Apakah tersedia dukungan pemeliharaan setelah aplikasi diluncurkan?',
    answer:
      'Setiap proyek menyertakan masa garansi perbaikan kendala pasca peluncuran sesuai kesepakatan, serta opsi paket pemeliharaan berkala untuk pembaruan keamanan, backup, dan penyesuaian fitur.',
  },
  {
    id: 'billing-1',
    category: 'billing',
    label: 'Administrasi',
    question: 'Bagaimana cara meminta penawaran resmi atau invoice untuk perusahaan?',
    answer:
      'Untuk kebutuhan invoice, dokumen penawaran harga, atau kerja sama institusi, Anda dapat mengirim detail melalui formulir di bawah atau langsung ke email kancio.indonesia@gmail.com.',
  },
]

const categoryOptions = [
  { id: 'all', label: 'Semua Topik' },
  { id: 'apotekapp', label: 'ApotekApp' },
  { id: 'pulsaapp', label: 'PulsaApp' },
  { id: 'custom', label: 'Layanan Rekayasa' },
  { id: 'billing', label: 'Administrasi' },
] as const

const SupportPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'apotekapp' | 'pulsaapp' | 'custom' | 'billing'>('all')
  const [openFaqId, setOpenFaqId] = useState<string | null>('apotek-1')

  const [ticketForm, setTicketForm] = useState({
    name: '',
    phone: '',
    serviceType: 'ApotekApp',
    message: '',
  })

  useSEO({
    title: 'Pusat Bantuan — Kancio',
    description:
      'Pusat bantuan resmi Kancio: panduan operasional ApotekApp dan PulsaApp, pertanyaan umum (FAQ), serta kontak langsung melalui WhatsApp dan email.',
    keywords: 'pusat bantuan kancio, bantuan apotekapp, bantuan pulsaapp, kontak kancio',
    canonicalUrl: 'https://kancio.com/support',
  })

  const filteredFaqs = useMemo(() => {
    return faqs.filter((faq) => {
      const matchCat = selectedCategory === 'all' || faq.category === selectedCategory
      const query = searchQuery.toLowerCase().trim()
      const matchQuery =
        !query ||
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query) ||
        faq.label.toLowerCase().includes(query)
      return matchCat && matchQuery
    })
  }, [selectedCategory, searchQuery])

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!ticketForm.name.trim() || !ticketForm.message.trim()) return

    const lines = [
      'Halo tim bantuan Kancio,',
      '',
      `Nama / Usaha: ${ticketForm.name.trim()}`,
      `Nomor HP/WA: ${ticketForm.phone.trim() || 'Sesuai pengirim'}`,
      `Produk / Layanan: ${ticketForm.serviceType}`,
      `Kendala / Pertanyaan: ${ticketForm.message.trim()}`,
    ]
    window.open(
      `https://wa.me/6282325600996?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <main className="support-page">
      {/* Hero & Search */}
      <section className="support-hero">
        <div className="container">
          <nav className="support-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <span>Pusat Bantuan</span>
          </nav>

          <div className="support-hero__inner">
            <span className="section-kicker">Pusat Bantuan · Kancio</span>
            <h1 className="support-hero__title">Ada kendala dengan produk atau butuh panduan?</h1>
            <p className="support-hero__desc">
              Cari jawaban pada daftar pertanyaan umum di bawah, baca dokumentasi operasional, atau hubungi tim kami secara langsung melalui WhatsApp dan email.
            </p>

            <div className="support-search">
              <svg
                className="support-search__icon"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="search"
                className="support-search__input"
                placeholder="Cari topik, kendala transaksi, BPJS, atau kata kunci..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Cari pertanyaan bantuan"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="support-search__clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus pencarian"
                >
                  ×
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Direct Channels */}
      <section className="support-section support-section--alt">
        <div className="container">
          <div className="support-section__header">
            <span className="section-kicker">Kanal Langsung</span>
            <h2>Cara menghubungi tim kami atau mengakses panduan mandiri.</h2>
          </div>

          <div className="support-channels">
            <article className="support-channel">
              <span className="support-channel__kicker">WhatsApp</span>
              <h3>Bantuan Langsung</h3>
              <p>
                Untuk pertanyaan operasional, kendala transaksi, atau pendampingan penggunaan ApotekApp dan PulsaApp.
              </p>
              <a
                href="https://wa.me/6282325600996?text=Halo%20tim%20Kancio%2C%20saya%20memerlukan%20bantuan%20terkait%20produk%20Kancio."
                target="_blank"
                rel="noopener noreferrer"
                className="support-channel__link"
              >
                Hubungi +62 823-2560-0996 ↗
              </a>
            </article>

            <article className="support-channel">
              <span className="support-channel__kicker">Email</span>
              <h3>Korespondensi &amp; Administrasi</h3>
              <p>
                Untuk pengiriman dokumen, laporan kendala detail dengan lampiran, permintaan penawaran, atau invoice.
              </p>
              <a
                href="mailto:kancio.indonesia@gmail.com?subject=Bantuan%20Teknis%20Kancio"
                className="support-channel__link"
              >
                kancio.indonesia@gmail.com ↗
              </a>
            </article>

            <article className="support-channel">
              <span className="support-channel__kicker">Dokumentasi &amp; Portal</span>
              <h3>Akses Mandiri</h3>
              <p>
                Buka portal aplikasi secara langsung atau pelajari panduan operasional yang telah kami tulis.
              </p>
              <div className="support-channel__links">
                <a href="https://apotek.kancio.com/" target="_blank" rel="noopener noreferrer">
                  apotek.kancio.com ↗
                </a>
                <a href="https://ppob.kancio.com/" target="_blank" rel="noopener noreferrer">
                  ppob.kancio.com ↗
                </a>
                <Link to="/products/apotekapp/bpjs-guide">Panduan Resep BPJS →</Link>
                <Link to="/products/apotekapp/presensi-guide">Panduan Presensi Staf →</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="support-section" id="faq">
        <div className="container">
          <div className="support-section__header">
            <span className="section-kicker">Pertanyaan Umum</span>
            <h2>Jawaban untuk pertanyaan yang paling sering diajukan.</h2>
          </div>

          <div className="support-tabs" role="tablist" aria-label="Filter kategori bantuan">
            {categoryOptions.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                className={`support-tab ${selectedCategory === cat.id ? 'support-tab--active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="support-faq-list">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id
                return (
                  <div key={faq.id} className="support-faq-item">
                    <button
                      type="button"
                      className="support-faq-btn"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    >
                      <span className="support-faq-btn__text">
                        <span className="support-faq-tag">{faq.label}</span>
                        <span>{faq.question}</span>
                      </span>
                      <span className="support-faq-icon" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <div id={`faq-panel-${faq.id}`} className="support-faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                )
              })
            ) : (
              <div className="support-empty">
                <p>Tidak ditemukan topik yang cocok dengan &ldquo;{searchQuery}&rdquo;.</p>
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedCategory('all')
                  }}
                >
                  Tampilkan semua pertanyaan
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Form Kirim Kendala */}
      <section className="support-section support-section--alt" id="tiket">
        <div className="container">
          <div className="support-form-grid">
            <div>
              <span className="section-kicker">Kirim Pesan Bantuan</span>
              <h2>Belum menemukan jawaban yang Anda cari?</h2>
              <p>
                Tuliskan kendala atau pertanyaan Anda secara ringkas. Formulir ini akan menyusun pesan terstruktur untuk langsung dikirim ke WhatsApp tim bantuan Kancio.
              </p>
              <p className="support-form-tip">
                <strong>Tips agar penanganan lebih cepat:</strong> sertakan nama produk, langkah yang sedang dilakukan, serta tangkapan layar kendala jika ada saat mengirim pesan di WhatsApp.
              </p>
            </div>

            <div className="support-form-card">
              <form onSubmit={handleTicketSubmit} className="support-form">
                <div className="support-field">
                  <label htmlFor="support-name">Nama / Nama Usaha</label>
                  <input
                    id="support-name"
                    type="text"
                    required
                    placeholder="Contoh: Apotek Sehat Farma / Rian"
                    value={ticketForm.name}
                    onChange={(e) => setTicketForm({ ...ticketForm, name: e.target.value })}
                  />
                </div>

                <div className="support-field">
                  <label htmlFor="support-phone">Nomor WhatsApp (opsional)</label>
                  <input
                    id="support-phone"
                    type="tel"
                    placeholder="Contoh: 081234567890"
                    value={ticketForm.phone}
                    onChange={(e) => setTicketForm({ ...ticketForm, phone: e.target.value })}
                  />
                </div>

                <div className="support-field">
                  <label htmlFor="support-service">Produk atau Layanan Terkait</label>
                  <select
                    id="support-service"
                    name="serviceType"
                    value={ticketForm.serviceType}
                    onChange={(e) => setTicketForm({ ...ticketForm, serviceType: e.target.value })}
                  >
                    <option value="ApotekApp">ApotekApp (Operasional Apotek)</option>
                    <option value="PulsaApp">PulsaApp (Transaksi Produk Digital)</option>
                    <option value="Perangkat Lunak Kustom">Pengembangan Perangkat Lunak Kustom</option>
                    <option value="Integrasi AI & Konsultasi">Integrasi AI &amp; Konsultasi</option>
                    <option value="Administrasi & Invoice">Administrasi &amp; Invoice</option>
                  </select>
                </div>

                <div className="support-field">
                  <label htmlFor="support-message">Ringkasan Kendala atau Pertanyaan</label>
                  <textarea
                    id="support-message"
                    required
                    rows={4}
                    placeholder="Jelaskan kendala atau pertanyaan yang ingin dibantu..."
                    value={ticketForm.message}
                    onChange={(e) => setTicketForm({ ...ticketForm, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn--primary" style={{ width: '100%' }}>
                  Kirim Pesan via WhatsApp ↗
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default SupportPage
