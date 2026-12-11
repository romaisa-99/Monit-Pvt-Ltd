
import React from 'react'

function IndustrySection({ goToPage }) {
  const industries = [
    { title: 'Industrial', image: '/industrial-1.jpg' },
    { title: 'Construction', image: '/construction-1.jpg' },
    { title: 'Utilities', image: '/utilities-2.jpg' },
    { title: 'Government', image: '/government-1.jpg' },
    { title: 'Logistics', image: '/logistics-1.jpg' }
  ]

  return (
    <section className="industry-section">
      <div className="section-heading">
        <span className="eyebrow">WHERE WE MAKE A DIFFERENCE</span>
        <h2>Technology for every <span>industry.</span></h2>
        <p>
          Different industries. Different challenges.
          One focus: creating smarter ways to work.
        </p>
      </div>

      <div className="industry-grid">
        {industries.map((industry, index) => (
          <article className="industry-card" key={industry.title}>
            <img src={industry.image} alt={industry.title} />
            <div className="industry-card-overlay">
              <span>0{index + 1}</span>
              <h3>{industry.title}</h3>
            </div>
          </article>
        ))}
      </div>

      <button
        className="section-button"
        onClick={() => goToPage('/industries')}
      >
        Discover Our Industries <span>↗</span>
      </button>
    </section>
  )
}

export default IndustrySection
