
import React, { useState } from 'react'

function Industries({ goToPage }) {
  const industries = [
    {
      name: 'Industrial',
      image: '/industrial-1.jpg',
      description: 'Supporting industrial environments with connected systems, better monitoring and practical digital solutions.',
      points: ['Asset visibility', 'Operational monitoring', 'Connected processes']
    },
    {
      name: 'Construction',
      image: '/construction-1.jpg',
      description: 'Helping construction operations improve awareness, coordination and the management of resources.',
      points: ['Site awareness', 'Equipment monitoring', 'Operational coordination']
    },
    {
      name: 'Utilities',
      image: '/utilities-1.jpg',
      description: 'Supporting essential services through smarter infrastructure monitoring and connected information.',
      points: ['Infrastructure visibility', 'Resource monitoring', 'Data insights']
    },
    {
      name: 'Government',
      image: '/government-1.jpg',
      description: 'Enabling smarter public operations with connected technology and accessible operational information.',
      points: ['Smart infrastructure', 'Service monitoring', 'Connected operations']
    },
    {
      name: 'Logistics',
      image: '/logistics-1.jpg',
      description: 'Improving visibility across transport, movement and logistics operations.',
      points: ['Fleet visibility', 'Movement monitoring', 'Operational insights']
    }
  ]

  const [active, setActive] = useState(0)
  const selected = industries[active]

  return (
    <div className="inner-page">
      <section className="page-hero">
        <span className="eyebrow">INDUSTRIES WE SUPPORT</span>
        <h1>Different industries. <span>Smarter possibilities.</span></h1>
        <p>
          Explore how connected technology can support the
          unique needs of different working environments.
        </p>
      </section>

      <section className="industries-explorer">
        <div className="industry-tabs">
          {industries.map((industry, index) => (
            <button
              key={industry.name}
              className={active === index ? 'industry-tab active' : 'industry-tab'}
              onClick={() => setActive(index)}
            >
              <span>0{index + 1}</span>
              {industry.name}
              <span>↗</span>
            </button>
          ))}
        </div>

        <div className="industry-detail-panel">
          <div className="industry-detail-image">
            <img src={selected.image} alt={selected.name} />
          </div>

          <div className="industry-detail-content">
            <span className="eyebrow">0{active + 1} / 05</span>
            <h2>{selected.name}</h2>
            <p>{selected.description}</p>

            <h3>Areas of focus</h3>
            {selected.points.map((point) => (
              <div className="detail-list-item" key={point}>
                <span>↗</span>
                {point}
              </div>
            ))}

            <button onClick={() => goToPage('/contact')}>
              Talk to Our Team <span>↗</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Industries
