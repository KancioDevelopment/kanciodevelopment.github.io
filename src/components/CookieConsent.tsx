import React from 'react'
import './CookieConsent.css'

interface CookieConsentProps {
  isVisible: boolean
  onAccept: () => void
  onDecline: () => void
}

const CookieConsent: React.FC<CookieConsentProps> = ({
  isVisible,
  onAccept,
  onDecline,
}) => {
  if (!isVisible) return null

  return (
    <div className="cookie-consent-overlay" role="dialog" aria-modal="true" aria-labelledby="cookie-consent-title">
      <div className="cookie-consent-banner">
        <div className="cookie-consent-content">
          <h3 id="cookie-consent-title">Penggunaan Cookie &amp; Analitik</h3>
          <p>
            Kancio menggunakan cookie analitik dan penayangan iklan untuk mendukung pengembangan layanan serta memahami penggunaan situs. Anda dapat memilih untuk menerima atau menolak.
          </p>
          <div className="cookie-consent-buttons">
            <button
              type="button"
              className="cookie-btn cookie-btn-accept"
              onClick={onAccept}
            >
              Terima
            </button>
            <button
              type="button"
              className="cookie-btn cookie-btn-decline"
              onClick={onDecline}
            >
              Tolak
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CookieConsent
