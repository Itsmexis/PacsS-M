import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { couple } from '../config.js'
import { scrollToId } from '../utils.js'
import Hero from '../components/Hero.jsx'
import Section from '../components/Section.jsx'
import Essentiels from '../components/Essentiels.jsx'
import PhotoMairie from '../components/PhotoMairie.jsx'
import Collage from '../components/Collage.jsx'
import Brigade from '../components/Brigade.jsx'
import Programme from '../components/Programme.jsx'
import Lieu from '../components/LieuLazy.jsx'
import PlanMarche from '../components/PlanMarche.jsx'
import Infos from '../components/Infos.jsx'
import RsvpCta from '../components/RsvpCta.jsx'
import { useLang } from '../i18n.jsx'

export default function Home({ section }) {
  const { t } = useLang()
  const { state } = useLocation()
  const cible = state?.scrollTo ?? section
  useEffect(() => {
    if (cible) setTimeout(() => scrollToId(cible), 150)
  }, [cible])

  return (
    <>
      <Hero />
      <Section id="intro" alt>
        <div className="intro-bloc">
          <PhotoMairie />
          <div className="intro">
            {t(couple.intro).split('\n').map((ligne) => <p key={ligne}>{ligne}</p>)}
          </div>
        </div>
      </Section>
      <Essentiels />
      <Brigade />
      <Programme />
      <Lieu />
      <PlanMarche />
      <Infos />
      <Collage />
      <RsvpCta />
    </>
  )
}
