import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import './services/EditorialServicePage.css'

interface ServicePillar {
  id: string
  tier: string
  title: string
  description: string
  deliverables: string[]
  idealFor: string
  path: string
}

const servicePillars: ServicePillar[] = [
  {
    id: 'custom-solutions',
    tier: 'Layanan Rekayasa',
    title: 'Pengembangan Perangkat Lunak Kustom',
    description:
      'Kami membangun aplikasi web, mobile, dan sistem operasional internal yang mengikuti alur kerja nyata di lapangan—bukan memaksa tim Anda menyesuaikan diri dengan template generik.',
    deliverables: [
      'Aplikasi web operasional dan portal internal perusahaan',
      'Aplikasi mobile (Android & iOS) untuk kasir atau tim lapangan',
      'Sistem pencatatan stok, kasir, dan pelaporan khusus industri',
      'Integrasi API, payment gateway, printer struk, dan barcode scanner',
    ],
    idealFor:
      'Bisnis yang memiliki alur operasional spesifik yang tidak cukup ditangani oleh perangkat lunak siap pakai.',
    path: '/services/custom-solution',
  },
  {
    id: 'ai-integration',
    tier: 'Kapabilitas Rekayasa',
    title: 'Integrasi AI Praktis',
    description:
      'Kami menerapkan AI pada bagian pekerjaan yang manfaatnya dapat langsung diuji—seperti mendeteksi perubahan harga beli yang tidak biasa, membaca dokumen faktur, atau membantu pencarian arsip internal.',
    deliverables: [
      'Pembacaan faktur, nota, dan dokumen rutin (OCR)',
      'Pemantauan anomali data dan perubahan harga beli supplier',
      'Asisten informasi pelanggan berbasis katalog dan SOP',
      'Otomasi pelaporan harian serta pengingat operasional',
    ],
    idealFor:
      'Tim yang ingin mengurangi pekerjaan input data berulang dan mempercepat pemeriksaan dokumen operasional.',
    path: '/services/ai-integration',
  },
  {
    id: 'consulting',
    tier: 'Dukungan Implementasi',
    title: 'Konsultasi & Pendampingan Implementasi',
    description:
      'Pendampingan sebelum dan selama perubahan sistem: mengevaluasi alur kerja saat ini, merencanakan migrasi dari pencatatan lama, serta melatih staf agar operasional tidak bergantung pada satu orang.',
    deliverables: [
      'Evaluasi alur kerja kasir, gudang, dan administrasi',
      'Rencana migrasi data dari spreadsheet atau aplikasi lama',
      'Penentuan prioritas fitur bertahap sesuai anggaran',
      'Dokumentasi panduan penggunaan dan pelatihan staf',
    ],
    idealFor:
      'Pemilik bisnis atau pengelola operasional yang ingin berpindah sistem tanpa mengganggu pelayanan harian.',
    path: '/services/consulting',
  },
  {
    id: 'maintenance',
    tier: 'Operasional Berkelanjutan',
    title: 'Pemeliharaan & Infrastruktur Cloud',
    description:
      'Pengelolaan server, pencadangan data berkala, pembaruan keamanan, dan perbaikan kendala teknis agar aplikasi yang sudah berjalan tetap dapat diandalkan setiap hari.',
    deliverables: [
      'Penyiapan lingkungan cloud dan alur rilis terstruktur',
      'Jadwal pencadangan (backup) database berkala',
      'Pemantauan kesehatan layanan dan penanganan kendala',
      'Pembaruan berkala sesuai perkembangan operasional',
    ],
    idealFor:
      'Organisasi yang belum memiliki tim infrastruktur internal namun membutuhkan sistem yang dirawat secara rutin.',
    path: '/services/custom-solution',
  },
]

const processSteps = [
  {
    step: '01',
    title: 'Pemetaan Masalah',
    desc: 'Kami mengamati alur kerja aktual, kendala staf, dan data yang sudah ada untuk menyusun ruang lingkup yang jelas.',
  },
  {
    step: '02',
    title: 'Rancangan Alur & Tampilan',
    desc: 'Menyusun struktur layar dan alur penggunaan yang sederhana agar mudah dipelajari di meja kerja.',
  },
  {
    step: '03',
    title: 'Pengembangan Bertahap',
    desc: 'Membangun modul per tahap dengan tinjauan berkala sehingga kemajuan dapat diperiksa secara langsung.',
  },
  {
    step: '04',
    title: 'Pengujian Lapangan',
    desc: 'Menguji alur transaksi, validasi data, dan skenario kesalahan sebelum digunakan di operasional penuh.',
  },
  {
    step: '05',
    title: 'Peluncuran & Pendampingan',
    desc: 'Membantu migrasi data awal, pelatihan pengguna, serta masa garansi perbaikan kendala pasca rilis.',
  },
]

const faqs = [
  {
    question: 'Berapa lama perkiraan waktu pengerjaan aplikasi kustom?',
    answer:
      'Bergantung pada ruang lingkupnya. Modul spesifik atau versi awal (MVP) umumnya memerlukan 4–8 minggu, sedangkan sistem operasional yang mencakup banyak divisi biasanya dikerjakan bertahap selama 8–16 minggu.',
  },
  {
    question: 'Apakah kode sumber dan database menjadi milik klien?',
    answer:
      'Ya. Setelah serah terima proyek selesai sesuai kesepakatan, kode sumber, hak atas aplikasi kustom, dan kepemilikan database diserahkan kepada klien.',
  },
  {
    question: 'Bagaimana skema pembayaran dan dukungan setelah rilis?',
    answer:
      'Pembayaran dilakukan bertahap berdasarkan pencapaian tahap kerja (milestone). Setiap proyek menyertakan masa garansi perbaikan bug pasca peluncuran, dengan opsi pemeliharaan lanjutan bila dibutuhkan.',
  },
  {
    question: 'Apakah sistem dapat terhubung dengan perangkat atau layanan yang sudah dipakai?',
    answer:
      'Bisa. Kami biasa mengintegrasikan aplikasi dengan printer struk thermal/Bluetooth, barcode scanner, payment gateway, WhatsApp, maupun API pihak ketiga sesuai dokumentasi penyedianya.',
  },
]

const addonOptions = [
  { id: 'auth', label: 'Hak akses & peran pengguna (role)' },
  { id: 'payment', label: 'Integrasi pembayaran / QRIS' },
  { id: 'ai', label: 'Pembacaan dokumen OCR / AI' },
  { id: 'notif', label: 'Notifikasi WhatsApp / email otomatis' },
  { id: 'report', label: 'Ekspor laporan CSV / PDF' },
]

const ServicesPage: React.FC = () => {
  const [projectType, setProjectType] = useState<'webapp' | 'mobile' | 'erp' | 'ai'>('webapp')
  const [platformScale, setPlatformScale] = useState<'mvp' | 'standard' | 'enterprise'>('standard')
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['auth', 'report'])
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)

  const [rfqForm, setRfqForm] = useState({
    name: '',
    company: '',
    serviceType: 'Pengembangan Perangkat Lunak Kustom',
    budgetRange: 'Rp 20jt - Rp 50jt',
    projectDescription: '',
  })

  let baseWeeks = projectType === 'webapp' ? 4 : projectType === 'mobile' ? 6 : projectType === 'erp' ? 8 : 4
  if (platformScale === 'mvp') baseWeeks = Math.max(3, baseWeeks - 1)
  if (platformScale === 'enterprise') baseWeeks += 4
  baseWeeks += selectedAddons.length

  const toggleAddon = (addonId: string) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    )
  }

  const handleRfqSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!rfqForm.name.trim()) return

    const lines = [
      'Halo tim Kancio,',
      '',
      'Saya ingin berdiskusi mengenai layanan rekayasa perangkat lunak:',
      `- Nama: ${rfqForm.name.trim()}`,
      `- Usaha / Organisasi: ${rfqForm.company.trim() || '-'}`,
      `- Layanan: ${rfqForm.serviceType}`,
      `- Perkiraan Anggaran: ${rfqForm.budgetRange}`,
      `- Ringkasan Kebutuhan: ${rfqForm.projectDescription.trim() || 'Mohon info jadwal diskusi awal.'}`,
    ]
    window.open(
      `https://wa.me/6282325600996?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  useSEO({
    title: 'Layanan Rekayasa Perangkat Lunak & Integrasi AI — Kancio',
    description:
      'Selain mengembangkan ApotekApp dan PulsaApp, Kancio menyediakan pengembangan perangkat lunak kustom, integrasi AI praktis, dan pendampingan implementasi sistem bisnis.',
    keywords:
      'jasa pembuatan aplikasi kustom, integrasi ai praktis, konsultasi sistem bisnis, migrasi aplikasi, kancio',
    canonicalUrl: 'https://kancio.com/services',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Layanan Rekayasa Perangkat Lunak Kancio',
      provider: {
        '@type': 'Organization',
        name: 'Kancio Development',
        url: 'https://kancio.com',
      },
      serviceType: 'Pengembangan Perangkat Lunak Kustom, Integrasi AI, Konsultasi Implementasi',
      areaServed: 'Indonesia',
    },
  })

  return (
    <main className="es-page">
      {/* Hero */}
      <section className="es-hero">
        <div className="container">
          <nav className="es-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Beranda</Link>
            <span aria-hidden="true">/</span>
            <span>Layanan</span>
          </nav>

          <div className="es-hero__inner">
            <span className="section-kicker">Layanan Rekayasa · Kancio</span>
            <h1 className="es-hero__title">
              Pengembangan perangkat lunak yang mengikuti cara kerja bisnis Anda.
            </h1>
            <p className="es-hero__desc">
              Selain merawat produk utama kami (ApotekApp dan PulsaApp), kami menerima pekerjaan pengembangan perangkat lunak kustom, integrasi AI praktis, dan pendampingan implementasi secara selektif.
            </p>
            <div className="es-hero__actions">
              <a href="#estimator" className="btn btn--primary btn--large">
                Cek Perkiraan Ruang Lingkup
              </a>
              <a href="#diskusi" className="btn btn--secondary btn--large">
                Diskusikan Kebutuhan Anda
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Daftar Layanan */}
      <section className="es-section es-section--alt" id="pilihan-layanan">
        <div className="container">
          <div className="es-section__header">
            <span className="section-kicker">Ruang Lingkup</span>
            <h2>Empat bentuk dukungan yang kami kerjakan.</h2>
            <p>
              Setiap pekerjaan dimulai dari pemahaman operasional di lapangan, bukan dari daftar fitur generik.
            </p>
          </div>

          <div className="es-grid-2">
            {servicePillars.map((pillar) => (
              <article key={pillar.id} className="es-card">
                <span className="es-card__kicker">{pillar.tier}</span>
                <h3 className="es-card__title">{pillar.title}</h3>
                <p className="es-card__desc">{pillar.description}</p>
                <ul className="es-list">
                  {pillar.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="es-card__note">
                  <strong>Cocok untuk:</strong> {pillar.idealFor}
                </p>
                <Link to={pillar.path} className="es-card__link">
                  Pelajari detail layanan →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Estimator Ruang Lingkup */}
      <section className="es-section" id="estimator">
        <div className="container">
          <div className="es-section__header">
            <span className="section-kicker">Alat Bantu Perencanaan</span>
            <h2>Perkiraan awal durasi pengerjaan.</h2>
            <p>
              Pilih jenis aplikasi, skala awal, dan kebutuhan integrasi untuk melihat gambaran kasar durasi pengerjaan sebelum diskusi lebih lanjut.
            </p>
          </div>

          <div className="es-workspace">
            <div className="es-workspace__grid">
              <div>
                <div className="es-group">
                  <span className="es-group__label">1. Jenis sistem yang dibutuhkan</span>
                  <div className="es-options">
                    <button
                      type="button"
                      className={`es-option-btn ${projectType === 'webapp' ? 'es-option-btn--active' : ''}`}
                      onClick={() => setProjectType('webapp')}
                    >
                      Aplikasi Web Operasional
                    </button>
                    <button
                      type="button"
                      className={`es-option-btn ${projectType === 'mobile' ? 'es-option-btn--active' : ''}`}
                      onClick={() => setProjectType('mobile')}
                    >
                      Aplikasi Mobile (Android / iOS)
                    </button>
                    <button
                      type="button"
                      className={`es-option-btn ${projectType === 'erp' ? 'es-option-btn--active' : ''}`}
                      onClick={() => setProjectType('erp')}
                    >
                      Sistem Stok, Kasir &amp; Internal
                    </button>
                    <button
                      type="button"
                      className={`es-option-btn ${projectType === 'ai' ? 'es-option-btn--active' : ''}`}
                      onClick={() => setProjectType('ai')}
                    >
                      Integrasi AI &amp; Otomasi Dokumen
                    </button>
                  </div>
                </div>

                <div className="es-group">
                  <span className="es-group__label">2. Tahap &amp; skala implementasi</span>
                  <div className="es-options">
                    <button
                      type="button"
                      className={`es-option-btn ${platformScale === 'mvp' ? 'es-option-btn--active' : ''}`}
                      onClick={() => setPlatformScale('mvp')}
                    >
                      Versi Awal (MVP / 1 Modul)
                    </button>
                    <button
                      type="button"
                      className={`es-option-btn ${platformScale === 'standard' ? 'es-option-btn--active' : ''}`}
                      onClick={() => setPlatformScale('standard')}
                    >
                      Operasional Harian Penuh
                    </button>
                    <button
                      type="button"
                      className={`es-option-btn ${platformScale === 'enterprise' ? 'es-option-btn--active' : ''}`}
                      onClick={() => setPlatformScale('enterprise')}
                    >
                      Multi-Cabang / Lintas Divisi
                    </button>
                  </div>
                </div>

                <div className="es-group">
                  <span className="es-group__label">3. Kebutuhan integrasi tambahan</span>
                  <div className="es-check-grid">
                    {addonOptions.map((addon) => {
                      const active = selectedAddons.includes(addon.id)
                      return (
                        <label
                          key={addon.id}
                          className={`es-check-item ${active ? 'es-check-item--active' : ''}`}
                        >
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => toggleAddon(addon.id)}
                          />
                          <span>{addon.label}</span>
                        </label>
                      )
                    })}
                  </div>
                </div>
              </div>

              <div className="es-summary">
                <span className="es-summary__kicker">Gambaran Awal</span>
                <div className="es-summary__metric">± {baseWeeks} minggu</div>
                <p className="es-summary__sub">
                  Mencakup pemetaan alur kerja, perancangan antarmuka, pengembangan, pengujian, dan penyiapan peluncuran.
                </p>

                <div className="es-summary__block">
                  <span className="es-summary__block-title">Yang umumnya disertakan</span>
                  <ul className="es-list" style={{ marginBottom: 0 }}>
                    <li>Dokumen spesifikasi alur kerja &amp; struktur data</li>
                    <li>Kode sumber di repositori proyek</li>
                    <li>Panduan penggunaan untuk staf operasional</li>
                    <li>Masa garansi perbaikan bug pasca rilis</li>
                  </ul>
                </div>

                <p className="es-summary__note">
                  Angka di atas adalah perkiraan indikatif. Jadwal dan biaya pasti disusun setelah kami meninjau alur kerja aktual Anda.
                </p>

                <a
                  href="#diskusi"
                  className="btn btn--primary"
                  style={{ width: '100%' }}
                  onClick={() =>
                    setRfqForm((prev) => ({
                      ...prev,
                      serviceType:
                        projectType === 'ai'
                          ? 'Integrasi AI Praktis'
                          : 'Pengembangan Perangkat Lunak Kustom',
                    }))
                  }
                >
                  Bahas Ruang Lingkup Ini
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tahapan Kerja */}
      <section className="es-section es-section--alt" id="proses">
        <div className="container">
          <div className="es-section__header">
            <span className="section-kicker">Alur Pengerjaan</span>
            <h2>Lima tahap kerja yang dapat Anda pantau langsung.</h2>
            <p>
              Kami memilih rilis bertahap dan tinjauan rutin agar tidak ada kejutan di akhir proyek.
            </p>
          </div>

          <div className="es-steps">
            {processSteps.map((item) => (
              <div key={item.step} className="es-step">
                <span className="es-step__num">{item.step}</span>
                <h3 className="es-step__title">{item.title}</h3>
                <p className="es-step__desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulir Diskusi */}
      <section className="es-section" id="diskusi">
        <div className="container">
          <div className="es-form-grid">
            <div>
              <span className="section-kicker">Mulai Diskusi</span>
              <h2>Ceritakan persoalan yang ingin Anda selesaikan.</h2>
              <p>
                Anda tidak perlu membawa dokumen teknis lengkap. Cukup jelaskan proses kerja saat ini dan kendala yang paling terasa di lapangan.
              </p>

              <div className="es-points">
                <div className="es-point">
                  <h4>Diskusi awal tanpa komitmen</h4>
                  <p>Kami membantu menilai apakah persoalan Anda lebih tepat memakai perangkat lunak kustom atau cukup menata alur yang sudah ada.</p>
                </div>
                <div className="es-point">
                  <h4>Kerahasiaan data operasional</h4>
                  <p>Informasi usaha dan dokumen contoh yang Anda bagikan hanya digunakan untuk menyusun ruang lingkup kerja.</p>
                </div>
              </div>
            </div>

            <div className="es-form-card">
              <form onSubmit={handleRfqSubmit} className="es-form">
                <div className="es-field">
                  <label htmlFor="rfq-name">Nama Anda</label>
                  <input
                    id="rfq-name"
                    type="text"
                    required
                    placeholder="Misalnya: Hendra Pratama"
                    value={rfqForm.name}
                    onChange={(e) => setRfqForm({ ...rfqForm, name: e.target.value })}
                  />
                </div>

                <div className="es-field">
                  <label htmlFor="rfq-company">Nama usaha / organisasi (opsional)</label>
                  <input
                    id="rfq-company"
                    type="text"
                    placeholder="Misalnya: Apotek Sumber Sehat"
                    value={rfqForm.company}
                    onChange={(e) => setRfqForm({ ...rfqForm, company: e.target.value })}
                  />
                </div>

                <div className="es-form__row">
                  <div className="es-field">
                    <label htmlFor="rfq-service">Jenis layanan</label>
                    <select
                      id="rfq-service"
                      name="serviceType"
                      value={rfqForm.serviceType}
                      onChange={(e) => setRfqForm({ ...rfqForm, serviceType: e.target.value })}
                    >
                      <option value="Pengembangan Perangkat Lunak Kustom">Perangkat Lunak Kustom</option>
                      <option value="Integrasi AI Praktis">Integrasi AI Praktis</option>
                      <option value="Konsultasi & Pendampingan">Konsultasi &amp; Pendampingan</option>
                      <option value="Pemeliharaan & Cloud">Pemeliharaan &amp; Cloud</option>
                    </select>
                  </div>

                  <div className="es-field">
                    <label htmlFor="rfq-budget">Perkiraan anggaran</label>
                    <select
                      id="rfq-budget"
                      name="budgetRange"
                      value={rfqForm.budgetRange}
                      onChange={(e) => setRfqForm({ ...rfqForm, budgetRange: e.target.value })}
                    >
                      <option value="< Rp 20jt">&lt; Rp 20 Juta (Modul kecil)</option>
                      <option value="Rp 20jt - Rp 50jt">Rp 20 Juta – Rp 50 Juta (MVP)</option>
                      <option value="Rp 50jt - Rp 150jt">Rp 50 Juta – Rp 150 Juta (Aplikasi penuh)</option>
                      <option value="> Rp 150jt">&gt; Rp 150 Juta (Skala multi-cabang)</option>
                    </select>
                  </div>
                </div>

                <div className="es-field">
                  <label htmlFor="rfq-desc">Ringkasan kebutuhan</label>
                  <textarea
                    id="rfq-desc"
                    rows={3}
                    placeholder="Ceritakan singkat alur kerja atau kendala yang ingin ditangani..."
                    value={rfqForm.projectDescription}
                    onChange={(e) => setRfqForm({ ...rfqForm, projectDescription: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn--primary" style={{ width: '100%' }}>
                  Lanjutkan ke WhatsApp Kancio ↗
                </button>
                <p className="es-form-note">
                  Atau kirim detail melalui email ke <a href="mailto:kancio.indonesia@gmail.com">kancio.indonesia@gmail.com</a>.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="es-section es-section--alt">
        <div className="container">
          <div className="es-section__header">
            <span className="section-kicker">Pertanyaan Umum</span>
            <h2>Hal yang sering ditanyakan sebelum mulai bekerja sama.</h2>
          </div>

          <div className="es-faq-list">
            {faqs.map((faq, i) => {
              const isOpen = openFaqIndex === i
              return (
                <div key={faq.question} className="es-faq-item">
                  <button
                    type="button"
                    className="es-faq-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : i)}
                  >
                    <span>{faq.question}</span>
                    <span className="es-faq-icon" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && <div className="es-faq-answer">{faq.answer}</div>}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}

export default ServicesPage
