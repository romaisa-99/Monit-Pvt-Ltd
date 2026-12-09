
import React from 'react'

function Hero({ goToPage }) {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>About Us</h1>

        <p>
          Monit provides smart technology solutions to make industries more connected, efficient and intelligent.
        </p>

        <button
          className="site-button"
          onClick={() => goToPage('/about')}
        >
          Learn More
        </button>
      </div>

      <div className="hero-image">
        <video autoPlay muted loop>
          <source src="/monit123.mp4" type="video/mp4" />
          Your browser does not support video.
        </video>
      </div>
    </section>
  )
}

export default Hero
