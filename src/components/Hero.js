
import React from 'react'

function Hero({ goToPage }) {
  return (
    <section className="hero">
      <div className="hero-background">
        <video autoPlay muted loop playsInline>
          <source src="/monit123.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <span className="hero-tag">
          CONNECTING TECHNOLOGY WITH POSSIBILITY
        </span>

        <h1>
          Smarter systems.
          <br />
          <span>Stronger operations.</span>
        </h1>

        <p>
          We help businesses turn complex operational challenges
          into smarter, safer and more connected solutions.
        </p>

        <div className="hero-buttons">
          <button
            className="hero-primary"
            onClick={() => goToPage('/solutions')}
          >
            Explore Solutions <span>↗</span>
          </button>

          <button
            className="hero-secondary"
            onClick={() => goToPage('/about')}
          >
            Discover Monit
          </button>
        </div>
      </div>

      <div className="hero-bottom">
        <span>01 — CONNECT</span>
        <span>02 — OPTIMISE</span>
        <span>03 — TRANSFORM</span>
      </div>
    </section>
  )
}

export default Hero
