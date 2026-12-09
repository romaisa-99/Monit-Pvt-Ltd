
import React from 'react'

function Solution({ goToPage }) {
  return (
    <section className="solution" id="solution">

      <h1>Our Solutions</h1>

      <p className="solution-text">
        Our modular solutions are designed to connect different domains through smart technology.
      </p>

      <img className="solution-logo" src="/monit1.png" alt="Monit Logo" />

      <svg className="solution-lines" viewBox="0 0 1200 160" preserveAspectRatio="none">
        <path d="M600 0 C600 45 100 45 100 160" />
        <path d="M600 0 C600 45 300 45 300 160" />
        <path d="M600 0 C600 45 500 45 500 160" />
        <path d="M600 0 C600 45 700 45 700 160" />
        <path d="M600 0 C600 45 900 45 900 160" />
        <path d="M600 0 C600 45 1100 45 1100 160" />
      </svg>

      <div className="solution-list">

        <div className="solution-card">
          <img src="/energy.png" alt="Energy" />
          <span>Energy</span>
        </div>

        <div className="solution-card">
          <img src="/utilities.png" alt="Smart Utilities" />
          <span>Smart Utilities</span>
        </div>

        <div className="solution-card">
          <img src="/industry-4.0.png" alt="Industry 4.0" />
          <span>Industry 4.0</span>
        </div>

        <div className="solution-card">
          <img src="/road-safety.png" alt="Road Safety" />
          <span>Road Safety</span>
        </div>

        <div className="solution-card">
          <img src="/connection.png" alt="Shipping" />
          <span>Connected Shipping</span>
        </div>

        <div className="solution-card">
          <img src="/smart-city.jpg" alt="Smart Cities" />
          <span>Smart Cities</span>
        </div>

      </div>

      <button
        className="site-button explore-btn"
        onClick={() => goToPage('/solutions')}
      >
        Explore
      </button>

    </section>
  )
}

export default Solution
