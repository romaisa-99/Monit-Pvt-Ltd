
import React from 'react'

function Solutions({ goToPage }) {

  const solutions = [
    {
      key: 'energy',
      image: '/energy.png',
      title: 'Energy',
      description: 'Manage and maintain critical energy assets, components and infrastructure to extend remaining useful life and improve energy forecasts to optimise performance and grid demand and availability.'
    },
    {
      key: 'smart-utilities',
      image: '/utilities.png',
      title: 'Smart Utilities',
      description: 'Optimise asset performance through improved outage management and energy distribution, predicting asset anomalies to increase resolution time and better understand customer needs and pain points.'
    },
    {
      key: 'industry-4',
      image: '/industry-4.0.png',
      title: 'Industry 4.0',
      description: 'Enhance and enable your Industry 4.0 strategy by embracing Monit to deliver machine learning that is more scalable, cost and data efficient and private with a greater degree of device autonomy.'
    },
    {
      key: 'road-safety',
      image: '/road-safety.png',
      title: 'Road Safety',
      description: 'We have developed an end-to-end intelligent road safety solution called Sentinel that allows fleet operators to optimize asset and worker performance. As an addition to Sentinel, we have also developed an anti-theft solution which has helped to reduce cargo theft by up to 90% especially in the oil industry.'
    },
    {
      key: 'connected-shipping',
      image: '/connection.png',
      title: 'Connected Shipping',
      description: 'Manage and maintain your remote fleet securely and more cost efficiently by reducing the demand on satellite connectivity and deploying AI controlled systems into your vessels to operate intelligently.'
    },
    {
      key: 'smart-cities',
      image: '/smart-city.jpg',
      title: 'Smart Cities & Buildings',
      description: 'Smart HVAC control enables you to increase building efficiency. Optimise your solutions with intelligent infrastructure to make decisions at the source, and lower carbon emissions, reducing data transfer.'
    }
  ]

  return (
    <section className="solutions-page">

      <h1>Our Solutions</h1>

      <p className="solutions-intro">
        Our modular technology is versatile and adaptable, delivering benefits across a wide range of domains.
      </p>

      <div className="solutions-grid">

        {solutions.map((solution) => (
          <div className="solution-box" key={solution.key}>

            <img src={solution.image} alt={solution.title} />

            <h2>{solution.title}</h2>

            <p>{solution.description}</p>

            <a
  className="explore-details"
  onClick={() => goToPage(`/solution/${solution.key}`)}
>
  Explore Details  →
</a>
          </div>
        ))}

      </div>

    </section>
  )
}

export default Solutions
