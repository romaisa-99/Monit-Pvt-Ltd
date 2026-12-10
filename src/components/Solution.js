
import React from 'react'

function Solution({ goToPage }) {
  const solutions = [
    { title: 'Energy', image: '/energy.jpg', number: '01' },
    { title: 'Smart Utilities', image: '/smart-utilities.jpg', number: '02' },
    { title: 'Industry 4.0', image: '/industry4.0.jpg', number: '03' },
    { title: 'Road Safety', image: '/road-safety.jpg', number: '04' },
    { title: 'Connected Shipping', image: '/connected-shipping.jpg', number: '05' },
    { title: 'Smart Cities', image: '/smart-cities.jpg', number: '06' }
  ]

  return (
    <section className="solution-section">
      <div className="section-heading">
        <span className="eyebrow">WHAT WE DO</span>
        <h2>Solutions designed for a <span>connected world.</span></h2>
        <p>
          Practical technology solutions that help organisations
          improve visibility, efficiency and everyday operations.
        </p>
      </div>

      <div className="solution-grid">
        {solutions.map((item) => (
          <article className="solution-card" key={item.number}>
            <div className="solution-card-image">
              <img src={item.image} alt={item.title} />
              <span className="solution-number">{item.number}</span>
            </div>

            <div className="solution-card-content">
              <h3>{item.title}</h3>
              <span className="solution-arrow"> ↗ </span>
            </div>
          </article>
        ))}
      </div>

      <button
        className="section-button"
        onClick={() => goToPage('/solutions')}
      >
        Explore All Solutions <span>↗</span>
      </button>
    </section>
  )
}

export default Solution
