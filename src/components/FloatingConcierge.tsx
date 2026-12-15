import React from 'react'
import './FloatingConcierge.css'

const FloatingConcierge: React.FC = () => {
  return (
    <a
      href="https://wa.me/6282325600996?text=Halo%20tim%20Kancio%2C%20saya%20ingin%20bertanya%20tentang%20produk%20atau%20layanan%20Kancio."
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Hubungi Kancio melalui WhatsApp"
    >
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
      <span>WhatsApp</span>
    </a>
  )
}

export default FloatingConcierge
