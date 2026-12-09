
import React from 'react'

function TechnologySection({ goToPage }) {
  return (
    <section className="technology-section">

      <div className="technology-heading">
        <h1>Our Technology Ecosystem</h1>
        <p>
          Powering smarter industries through innovative technologies.
        </p>
      </div>

      <div className="technology-grid">

        <div className="technology-card">
          <div className="technology-icon">⌁</div>
          <h3>Analytics</h3>
          <p>Turn real-time data into meaningful business insights.</p>
        </div>

        <div className="technology-card">
          <div className="technology-icon">☁</div>
          <h3>Cloud Integration</h3>
          <p>Connect systems and access data through cloud technology.</p>
        </div>

        <div className="technology-card">
          <div className="technology-icon">⌘</div>
          <h3>Connectivity</h3>
          <p>Connect devices and systems for seamless communication.</p>
        </div>

        <div className="technology-card">
          <div className="technology-icon">⚙</div>
          <h3>Edge Computing</h3>
          <p>Process data closer to its source for faster responses.</p>
        </div>

        <div className="technology-card">
          <div className="technology-icon">◉</div>
          <h3>Sensor Technology</h3>
          <p>Collect accurate data through intelligent sensors.</p>
        </div>

      </div>

      <button
        className="site-button technology-see-more"
        onClick={() => goToPage('/technology')}
      >
        See More
      </button>

    </section>
  )
}

export default TechnologySection
