
import React from 'react'

function About({ goToPage }) {
  const values = [
    {
      number: '01',
      title: 'Safety First',
      text: 'We believe technology should help create safer and more reliable working environments.'
    },
    {
      number: '02',
      title: 'Customer Focus',
      text: 'We aim to understand real challenges and build solutions around practical needs.'
    },
    {
      number: '03',
      title: 'Meaningful Impact',
      text: 'Our focus is on making everyday operations smarter, more efficient and more connected.'
    }
  ]

  return (
    <div className="inner-page about-page">

      <section className="page-hero about-hero">
        <span className="eyebrow">GET TO KNOW US</span>
        <h1>Technology with <span>a purpose.</span></h1>
        <p>
          We believe a smarter future begins with understanding
          today's challenges and finding better ways to solve them.
        </p>
      </section>

      <section className="about-story">
        <div className="about-story-label">
          <span className="eyebrow">WHY MONIT?</span>
          <h2>Building a safer and smarter future.</h2>
        </div>

        <div className="about-story-text">
          <p>
            Monit is focused on helping businesses overcome everyday
            operational challenges through connected technology and
            practical solutions.
          </p>
          <p>
            We believe that better information, smarter systems and
            meaningful innovation can help organisations make better
            decisions and improve the way they work.
          </p>
          <button
            className="section-button"
            onClick={() => goToPage('/solutions')}
          >
            Explore Our Solutions <span>↗</span>
          </button>
        </div>
      </section>

      <section className="about-values">
        <div className="section-heading">
          <span className="eyebrow">WHAT GUIDES US</span>
          <h2>Our values in <span>action.</span></h2>
        </div>

        <div className="values-grid">
          {values.map((value) => (
            <article className="value-card" key={value.number}>
              <span>{value.number}</span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="inner-cta">
        <h2>Let's create something meaningful.</h2>
        <p>Have a challenge you'd like to solve? Let's talk.</p>
        <button onClick={() => goToPage('/contact')}>
          Contact Us <span>↗</span>
        </button>
      </section>

    </div>
  )
}

export default About
