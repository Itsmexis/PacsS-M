import { lazy, Suspense, useEffect, useRef, useState } from 'react'

// La carte (Leaflet, ~150 Ko) ne se charge que quand la section approche de l'écran
const Lieu = lazy(() => import('./Lieu.jsx'))

export default function LieuLazy() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setVisible(true)
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { rootMargin: '600px 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} id={visible ? undefined : 'lieu'} className={visible ? undefined : 'lieu-attente'}>
      {visible && (
        <Suspense fallback={<div className="lieu-attente" />}>
          <Lieu />
        </Suspense>
      )}
    </div>
  )
}
