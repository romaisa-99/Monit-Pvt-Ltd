
import React from 'react'

function Solutions({ goToPage }) {
  const solutions = [
    {
      key: 'energy',
      title: 'Energy',
      image: '/energy.jpg',
      text: 'Improve visibility and management of energy assets and infrastructure.'
    },
    {
      key: 'smart-utilities',
      title: 'Smart Utilities',
      image: '/smart-utilities.jpg',
      text: 'Support smarter monitoring and management of essential utilities.'
    },
    {
      key: 'industry-4',
      title: 'Industry 4.0',
      image: '/industry4.0.jpg',
      text: 'Bring digital technologies and connected processes into industry.'
    },
    {
      key: 'road-safety',
      title: 'Road Safety',
      image: '/road-safety.jpg',
      text: 'Use connected technology to support safer roads and transport.'
    },
    {
      key: 'connected-shipping',
      title: 'Connected Shipping',
      image: '/connected-shipping.jpg',
      text: 'Improve visibility and connectivity across shipping operations.'
    },
    {
      key: 'smart-cities',
      title: 'Smart Cities',
      image: '/smart-cities.jpg',
      text: 'Create more connected and responsive urban environments.'
    }
  ]

  return (
    <div className="inner-page">
      <section className="page-hero">
        <span className="eyebrow">WHAT WE OFFER</span>
        <h1>Solutions for <span>real challenges.</span></h1>
        <p>
          Explore our range of technology solutions designed
          to support smarter operations across different sectors.
        </p>
      </section>

      <section className="catalog-section">
        <div className="catalog-grid">
          {solutions.map((solution, index) => (
            <article className="catalog-card" key={solution.key}>
              <div className="catalog-image">
                <img src={solution.image} alt={solution.title} />
                <span>0{index + 1}</span>
              </div>

              <div className="catalog-content">
                <h2>{solution.title}</h2>
                <p>{solution.text}</p>

                <button
                  onClick={() => goToPage(`/solution/${solution.key}`)}
                >
                  Explore Details <span>↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Solutions
