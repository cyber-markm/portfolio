import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, X } from 'lucide-react'

const CERT_SRC = '/top-agent-certificate.jpg'

function CertificateModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cert-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="cert-modal"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cert-modal__top">
              <div>
                <p className="eyebrow cert-modal__eyebrow">Verified Achievement</p>
                <h3 id="certificate-modal-title" className="cert-modal__title">
                  Qualfon Top Agent — Tier 2
                </h3>
                <p className="cert-modal__sub">Qualfon Cebu · Awarded 7 August 2024</p>
              </div>
              <button
                type="button"
                className="cert-modal__close"
                aria-label="Close certificate preview"
                onClick={onClose}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="cert-modal__frame">
              <img
                src={CERT_SRC}
                alt="Qualfon Certificate of Achievement presented to Mark Marvin Noynay for Top Agent – Tier 2, given on 7 August 2024"
                className="cert-modal__image"
              />
            </div>

            <div className="cert-modal__footer">
              <p className="muted cert-modal__note">
                Recognized for exemplary contribution to Qualfon Cebu’s March 2024 performance.
              </p>
              <a
                className="button button--ghost button--sm"
                href={CERT_SRC}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open full image
                <ExternalLink size={14} aria-hidden="true" />
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default CertificateModal
