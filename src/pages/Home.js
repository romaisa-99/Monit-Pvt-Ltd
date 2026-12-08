import React from 'react'
import Hero from '../components/Hero'
import Solution from '../components/Solution'
import TechnologySection from '../components/TechnologySection'
import IndustrySection from '../components/IndustrySection'
import PartnerCarousel from '../components/PartnerCarousel'
import Stats from '../components/Stats'

function Home({ goToPage }) {
  return (
    <>
      <Hero goToPage={goToPage} />
      <Solution goToPage={goToPage} />
      <Stats /> 
      <TechnologySection goToPage={goToPage} />
      <PartnerCarousel />
      <IndustrySection goToPage={goToPage} />
    </>
  )
}

export default Home
