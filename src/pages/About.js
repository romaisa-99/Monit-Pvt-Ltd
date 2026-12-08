import React from 'react'

function About({ goToPage }) {
  return (
    <section className="about-page">

      <h1>Why Monit?</h1>

      <h2>Building a Safer and Smarter Future</h2>

      <p className="about-intro">
        Monit is focused on helping businesses overcome everyday
        operational challenges. We believe that safer workplaces,
        better resource management and practical solutions can
        create a meaningful difference in how industries operate.
        Our goal is to support organizations in building more
        reliable and efficient working environments.
      </p>

      <div className="about-cards">

        <div className="about-card">
          <div className="about-icon">✧</div>

          <h3>Safety First</h3>

          <p>
            We believe that people and workplace safety should
            always come first. Our approach focuses on helping
            organizations create safer working environments.
          </p>

          <button
            className="about-learn-btn"
            onClick={() => goToPage('/contact')}
          >
            Contact Us
          </button>
        </div>

        <div className="about-card">
          <div className="about-icon">◎</div>

          <h3>Customer Focus</h3>

          <p>
            Every business has different needs. We focus on
            understanding customer challenges and providing
            solutions that support their goals.
          </p>

          <button
            className="about-learn-btn"
            onClick={() => goToPage('/contact')}
          >
            Contact Us
          </button>
        </div>

        <div className="about-card">
          <div className="about-icon">✦</div>

          <h3>Meaningful Impact</h3>

          <p>
            We aim to make everyday business operations more
            effective by supporting better resource management,
            improved processes and long-term growth.
          </p>

          <button
            className="about-learn-btn"
            onClick={() => goToPage('/contact')}
          >
            Contact Us
          </button>
        </div>

      </div>

    </section>
  )
}

export default About
