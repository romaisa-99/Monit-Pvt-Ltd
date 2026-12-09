
import React from 'react'

function IndustrySection({ goToPage }) {
  const industries = [
    { icon: '▥', name: 'Industrial' },
    { icon: '⚒', name: 'Construction' },
    { icon: '⚙', name: 'Utilities' },
    { icon: '▦', name: 'Government' },
    { icon: '⇢', name: 'Logistics' }
  ]

  return (
    <section className="home-industries">

      <div className="industries-title">
        <h1>Industries We Support</h1>
        <p>
          Delivering smarter solutions across different industries.
        </p>
      </div>

      <div className="home-industries-grid">

        {industries.map((industry, index) => (
          <div className="home-industry-card" key={index}>
            <div className="home-industry-icon">
              {industry.icon}
            </div>

            <h3>{industry.name}</h3>
          </div>
        ))}

      </div>

      <button
        className="site-button industries-see-more"
        onClick={() => goToPage('/industries')}
      >
        See More <span>→</span>
      </button>

    </section>
  )
}

export default IndustrySection
