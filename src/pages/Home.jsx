import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { couple } from '../config.js'
import { scrollToId } from '../utils.js'
import Hero from '../components/Hero.jsx'
import Section from '../components/Section.jsx'
import Essentiels from '../components/Essentiels.jsx'
import Programme from '../components/Programme.jsx'
import Lieu from '../components/Lieu.jsx'
import PlanMarche from '../components/PlanMarche.jsx'
import Infos from '../components/Infos.jsx'
import Faq from '../components/Faq.jsx'
import RsvpCta from '../components/RsvpCta.jsx'

export default function Home() {
  const { state } = useLocation()
  useEffect(() => {
    if (state?.scrollTo) setTimeout(() => scrollToId(state.scrollTo), 50)
  }, [state])

  return (
    <>
      <Hero />
      <Section id="intro" alt>
        <div className="intro">
          {couple.intro.split('\n').map((ligne) => <p key={ligne}>{ligne}</p>)}
        </div>
      </Section>
      <Essentiels />
      <Programme />
      <Lieu />
      <PlanMarche />
      <Infos />
      <RsvpCta />
      <Faq />
    </>
  )
}
