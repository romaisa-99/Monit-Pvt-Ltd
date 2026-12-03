import React from 'react'
import Hero from '../components/Hero'
import Solution from '../components/Solution'

function Home({ goToPage }) {
  return (
    <>
      <Hero />
      <Solution goToPage={goToPage} />
    </>
  )
}

export default Home