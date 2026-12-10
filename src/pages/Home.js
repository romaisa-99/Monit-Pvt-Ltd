
import React from 'react'
import Hero from '../components/Hero'
import Solution from '../components/Solution'
import Stats from '../components/Stats'
import TechnologySection from '../components/TechnologySection'
import PartnerCarousel from '../components/PartnerCarousel'
import IndustrySection from '../components/IndustrySection'

function Home({ goToPage }) {
  return (
    <>
      <Hero goToPage={goToPage} />
      <Solution goToPage={goToPage} />
      <Stats />
      <TechnologySection goToPage={goToPage} />
      <IndustrySection goToPage={goToPage} />
      <PartnerCarousel />

      <section className="home-cta">
        <div className="home-cta-content">
          <span className="eyebrow">LET'S BUILD WHAT'S NEXT</span>
          <h2>Ready to make your operations smarter?</h2>
          <p>
            Discover how connected technology and practical solutions
            can help your business move forward.
          </p>
          <button onClick={() => goToPage('/contact')}>
            Start a Conversation <span>↗</span>
          </button>
        </div>
      </section>
    </>
  )
}

export default Home
