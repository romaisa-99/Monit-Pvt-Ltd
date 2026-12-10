
import React from 'react'

function Technology({ goToPage }) {
  const technologies = [
    {
      title: 'Data Analytics',
      image: '/technology/analytics.jpg',
      text: 'Transform information into useful insights that support smarter planning and decision-making.'
    },
    {
      title: 'Cloud Integration',
      image: '/technology/cloud.jpg',
      text: 'Connect digital systems and information through flexible cloud-based environments.'
    },
    {
      title: 'Connectivity',
      image: '/technology/connectivity.jpg',
      text: 'Bring devices, platforms and people together through connected technologies.'
    },
    {
      title: 'Edge Computing',
      image: '/technology/edge.jpg',
      text: 'Process information closer to where it is generated to support responsive operations.'
    },
    {
      title: 'Sensor Technology',
      image: '/technology/sensors.jpg',
      text: 'Collect real-world information to help monitor assets, environments and processes.'
    }
  ]

  return (
    <div className="inner-page">
      <section className="page-hero">
        <span className="eyebrow">THE TECHNOLOGY BEHIND IT</span>
        <h1>Innovation that <span>connects.</span></h1>
        <p>
          Discover the technologies that help create connected,
          informed and more efficient operational environments.
        </p>
      </section>

      <section className="technology-page-list">
        {technologies.map((item, index) => (
          <article className="technology-page-item" key={item.title}>
            <div className="technology-page-image">
              <img src={item.image} alt={item.title} />
            </div>

            <div className="technology-page-content">
              <span className="eyebrow">0{index + 1} / 05</span>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
              <div className="technology-line"></div>
              <span className="technology-caption">CONNECTED TECHNOLOGY · SMARTER OPERATIONS</span>
            </div>
          </article>
        ))}
      </section>

      <section className="inner-cta">
        <h2>Let's find the right approach.</h2>
        <p>Talk to us about your technology requirements.</p>
        <button onClick={() => goToPage('/contact')}>
          Contact Us <span>↗</span>
        </button>
      </section>
    </div>
  )
}

export default Technology
