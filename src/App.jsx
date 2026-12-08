import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Snow from './components/Snow.jsx'
import Home from './pages/Home.jsx'

// Pages secondaires : chargées seulement quand on les ouvre
const Questionnaire = lazy(() => import('./pages/Questionnaire.jsx'))
const Stats = lazy(() => import('./pages/Stats.jsx'))
const Photos = lazy(() => import('./pages/Photos.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Nav />
      <main>
        <Suspense fallback={<div className="chargement" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            {/* Liens directs vers une section : /#/plan, /#/programme… */}
            {['essentiels', 'brigade', 'programme', 'lieu', 'plan', 'infos', 'nous'].map((id) => (
              <Route key={id} path={`/${id}`} element={<Home section={id} />} />
            ))}
            <Route path="/questionnaire" element={<Questionnaire />} />
            <Route path="/photos" element={<Photos />} />
            <Route path="/stats" element={<Stats />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <Snow />
    </>
  )
}
