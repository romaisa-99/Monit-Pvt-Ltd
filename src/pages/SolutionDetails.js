
import React from 'react'

function SolutionDetails({ solutionKey, goToPage }) {
  const details = {
    energy: {
      title: 'Energy',
      image: '/energy.png',
      intro: 'Smarter management for energy infrastructure.',
      description: 'Technology can help organisations monitor energy assets, understand performance and make more informed operational decisions.',
      features: ['Asset monitoring', 'Performance visibility', 'Data-driven insights'],
      benefits: ['Improved operational visibility', 'Better-informed decisions', 'More efficient asset management']
    },

    'smart-utilities': {
      title: 'Smart Utilities',
      image: '/utilities.png',
      intro: 'Making essential utility operations smarter.',
      description: 'Connected systems can support the monitoring and management of important utility services and infrastructure.',
      features: ['Connected monitoring', 'Operational data', 'System visibility'],
      benefits: ['Better service awareness', 'Improved monitoring', 'Smarter resource management']
    },

    'industry-4': {
      title: 'Industry 4.0',
      image: '/industry-4.0.png',
      intro: 'Bringing digital intelligence into industry.',
      description: 'Modern industrial environments can benefit from connected devices, automation and data-driven processes.',
      features: ['Industrial connectivity', 'Smart monitoring', 'Digital processes'],
      benefits: ['Improved visibility', 'More informed operations', 'Connected workflows']
    },

    'road-safety': {
      title: 'Road Safety',
      image: '/road-safety.png',
      intro: 'Supporting safer and smarter mobility.',
      description: 'Connected technology can help improve awareness of road conditions, transport activity and safety-related information.',
      features: ['Connected systems', 'Monitoring capabilities', 'Data insights'],
      benefits: ['Improved awareness', 'Better information flow', 'Smarter transport operations']
    },

    'connected-shipping': {
      title: 'Connected Shipping',
      image: '/connection.png',
      intro: 'Creating better visibility across shipping operations.',
      description: 'Digital connectivity can help organisations understand movement, coordinate processes and access operational information.',
      features: ['Connected tracking', 'Operational visibility', 'Information sharing'],
      benefits: ['Improved coordination', 'Better visibility', 'More informed planning']
    },

    'smart-cities': {
      title: 'Smart Cities',
      image: '/smart-city.jpg',
      intro: 'Building more connected urban environments.',
      description: 'Smart technology can support better management of urban infrastructure and help cities respond to changing needs.',
      features: ['Connected infrastructure', 'Smart monitoring', 'Data-led planning'],
      benefits: ['Improved urban awareness', 'Better resource management', 'Connected city services']
    }
  }

  const solution = details[solutionKey]

  if (!solution) {
    return (
      <section className="page-hero">
        <h1>Solution not found</h1>
        <button onClick={() => goToPage('/solutions')}>
          Back to Solutions
        </button>
      </section>
    )
  }

  return (
    <div className="inner-page">
      <section className="detail-hero">
        <div className="detail-hero-text">
          <span className="eyebrow">OUR SOLUTIONS</span>
          <h1>{solution.title}</h1>
          <h2>{solution.intro}</h2>
          <p>{solution.description}</p>

          <button onClick={() => goToPage('/contact')}>
            Discuss Your Requirements <span>↗</span>
          </button>
        </div>

        <div className="detail-hero-image">
          <img src={solution.image} alt={solution.title} />
        </div>
      </section>

      <section className="detail-information">
        <div>
          <span className="eyebrow">WHAT IT INCLUDES</span>
          <h2>Key capabilities</h2>

          {solution.features.map((feature) => (
            <div className="detail-list-item" key={feature}>
              <span>＋</span>
              {feature}
            </div>
          ))}
        </div>

        <div>
          <span className="eyebrow">THE VALUE</span>
          <h2>Potential benefits</h2>

          {solution.benefits.map((benefit) => (
            <div className="detail-list-item" key={benefit}>
              <span>↗</span>
              {benefit}
            </div>
          ))}
        </div>
      </section>

      <section className="inner-cta">
        <h2>Want to explore this solution?</h2>
        <p>Get in touch with our team to discuss your requirements.</p>
        <button onClick={() => goToPage('/contact')}>
          Get in Touch <span>↗</span>
        </button>
        <button
          className="cta-secondary"
          onClick={() => goToPage('/solutions')}
        >
          See All Solutions
        </button>
      </section>
    </div>
  )
}

export default SolutionDetails
