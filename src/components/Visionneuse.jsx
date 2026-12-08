import { useEffect, useRef } from 'react'
import { useLang } from '../i18n.jsx'

// Affichage plein écran d'une photo, avec précédent / suivant (flèches, clavier, swipe)
export default function Visionneuse({ photos, index, onChange, onClose }) {
  const { t } = useLang()
  const touche = useRef(null)
  const n = photos.length
  const aller = (d) => onChange((index + d + n) % n)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChange((index + 1) % n)
      if (e.key === 'ArrowLeft') onChange((index - 1 + n) % n)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, n, onChange, onClose])

  const p = photos[index]
  if (!p) return null

  return (
    <div
      className="visionneuse"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      onTouchStart={(e) => (touche.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - (touche.current ?? 0)
        if (Math.abs(dx) > 50) aller(dx < 0 ? 1 : -1)
      }}
    >
      <figure onClick={(e) => e.stopPropagation()}>
        <img key={p.src} src={p.src} alt={p.legende || 'Photo'} />
        <figcaption>
          {p.legende && <span>{p.legende}</span>}
          <span className="visionneuse__compteur">{index + 1} / {n}</span>
        </figcaption>
      </figure>
      {n > 1 && (
        <>
          <button className="visionneuse__nav visionneuse__nav--prec" onClick={(e) => { e.stopPropagation(); aller(-1) }} aria-label={t({ fr: 'Photo précédente', en: 'Previous photo' })}>‹</button>
          <button className="visionneuse__nav visionneuse__nav--suiv" onClick={(e) => { e.stopPropagation(); aller(1) }} aria-label={t({ fr: 'Photo suivante', en: 'Next photo' })}>›</button>
        </>
      )}
      <button className="visionneuse__fermer" onClick={onClose} aria-label={t({ fr: 'Fermer', en: 'Close' })}>×</button>
    </div>
  )
}
