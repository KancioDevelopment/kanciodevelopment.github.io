import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './ContactSection.css'

const ContactSection: React.FC = () => {
  const [name, setName] = useState('')
  const [topic, setTopic] = useState('ApotekApp')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return

    const lines = [
      'Halo tim Kancio,',
      '',
      `Nama: ${name.trim()}`,
      `Topik: ${topic}`,
      message.trim() ? `Catatan: ${message.trim()}` : 'Saya ingin berdiskusi mengenai kebutuhan operasional bisnis saya.',
    ]
    const url = `https://wa.me/6282325600996?text=${encodeURIComponent(lines.join('\n'))}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="kontak" className="contact-section section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="section-kicker">Kontak</span>
            <h2>Diskusikan kebutuhan operasional Anda langsung bersama kami.</h2>
            <p>
              Baik untuk mencoba ApotekApp, menanyakan penggunaan PulsaApp, maupun mendiskusikan pengembangan perangkat lunak khusus, Anda dapat menghubungi kami secara langsung tanpa perantara.
            </p>

            <dl className="contact-channels">
              <div className="contact-channel">
                <dt>WhatsApp</dt>
                <dd>
                  <a
                    href="https://wa.me/6282325600996"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +62 823-2560-0996 ↗
                  </a>
                </dd>
              </div>
              <div className="contact-channel">
                <dt>Email</dt>
                <dd>
                  <a href="mailto:kancio.indonesia@gmail.com">
                    kancio.indonesia@gmail.com
                  </a>
                </dd>
              </div>
              <div className="contact-channel">
                <dt>Bantuan &amp; FAQ</dt>
                <dd>
                  <Link to="/support">Buka Pusat Bantuan →</Link>
                </dd>
              </div>
            </dl>
          </div>

          <div className="contact-form-card">
            <h3 className="contact-form-card__title">Kirim pesan singkat via WhatsApp</h3>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="contact-field">
                <label htmlFor="contact-name">Nama Anda</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Misalnya: Budi Santoso"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-topic">Topik diskusi</label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  <option value="ApotekApp">ApotekApp (Operasional Apotek)</option>
                  <option value="PulsaApp">PulsaApp (Transaksi Produk Digital)</option>
                  <option value="Pengembangan Perangkat Lunak Kustom">Pengembangan Perangkat Lunak Kustom</option>
                  <option value="Integrasi AI & Konsultasi">Integrasi AI &amp; Konsultasi</option>
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Ceritakan singkat kebutuhan Anda (opsional)</label>
                <textarea
                  id="contact-message"
                  rows={3}
                  placeholder="Contoh: Kami mengelola 1 apotek dan ingin merapikan stok serta pencatatan BPJS PRB."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn--primary contact-submit-btn">
                Lanjutkan ke WhatsApp ↗
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
