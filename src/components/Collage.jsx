import { useState } from 'react'
import Section from './Section.jsx'
import Visionneuse from './Visionneuse.jsx'

// Toutes les photos de src/assets/nous/, redimensionnées au build (vignette + grand format)
const vignettes = import.meta.glob('../assets/nous/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true, import: 'default', query: { w: 700, format: 'webp', quality: 78 },
})
const grandes = import.meta.glob('../assets/nous/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true, import: 'default', query: { w: 1800, format: 'webp', quality: 82 },
})

const legende = (chemin) => {
  const nom = decodeURIComponent(chemin.split('/').pop()).replace(/\.[^.]+$/, '')
  if (/^(whatsapp|img[_-]|dsc|pxl|photo)/i.test(nom)) return ''
  const t = nom.replace(/^\d+[\s._-]*/, '').replace(/[_-]+/g, ' ').trim()
  return t ? t[0].toUpperCase() + t.slice(1) : ''
}

const PHOTOS = Object.keys(vignettes)
  .sort((a, b) => a.localeCompare(b, 'fr', { numeric: true }))
  .map((k) => ({ vignette: vignettes[k], grande: grandes[k], legende: legende(k) }))

// Inclinaisons « posées à la main », stables d'un rendu à l'autre
const ANGLES = [-4, 3, -2, 5, -5, 2, -3, 4, -1, 3.5]

export default function Collage() {
  const [ouverte, setOuverte] = useState(null) // index de la photo en grand

  if (PHOTOS.length === 0) return null

  return (
    <Section id="nous" eyebrow="Souvenirs" title="Nous deux" alt>
      <div className="collage">
        {PHOTOS.map((ph, i) => (
          <button
            key={ph.vignette}
            className="collage__item"
            style={{ '--r': `${ANGLES[i % ANGLES.length]}deg`, '--d': `${(i % 6) * 60}ms` }}
            onClick={() => setOuverte(i)}
            aria-label={ph.legende || `Photo ${i + 1}`}
          >
            <img src={ph.vignette} alt={ph.legende || 'Sophie et Mike'} loading="lazy" />
            {ph.legende && <span className="collage__legende">{ph.legende}</span>}
          </button>
        ))}
      </div>
      {ouverte !== null && (
        <Visionneuse
          photos={PHOTOS.map((ph) => ({ src: ph.grande, legende: ph.legende }))}
          index={ouverte}
          onChange={setOuverte}
          onClose={() => setOuverte(null)}
        />
      )}
    </Section>
  )
}
