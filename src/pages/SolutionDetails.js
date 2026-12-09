
import React from 'react'

function SolutionDetails({ solutionKey, goToPage }) {

  const solutionData = {
    energy: {
      title: 'Energy',
      image: '/energy.png',
      intro: 'Smarter energy management through connected technology and intelligent monitoring.',
      description: 'Monit helps businesses monitor and manage critical energy assets and infrastructure. By making useful operational data more accessible, businesses can better understand performance, identify potential issues and make informed decisions.',
      features: [
        'Monitor energy assets and infrastructure.',
        'Understand equipment performance through data.',
        'Identify unusual patterns and potential issues.',
        'Support better energy forecasting and planning.'
      ],
      benefits: [
        'Improved visibility of energy operations.',
        'Better asset management.',
        'More informed operational decisions.'
      ]
    },

    'smart-utilities': {
      title: 'Smart Utilities',
      image: '/utilities.png',
      intro: 'Making utility operations more connected, efficient and easier to manage.',
      description: 'Monit supports utility operations with connected technology that helps businesses monitor assets, understand operational performance and manage resources more effectively.',
      features: [
        'Monitor utility assets and equipment.',
        'Improve visibility of energy distribution.',
        'Identify unusual asset performance.',
        'Support outage monitoring and management.'
      ],
      benefits: [
        'Better understanding of utility operations.',
        'Improved asset monitoring.',
        'More efficient resource management.'
      ]
    },

    'industry-4': {
      title: 'Industry 4.0',
      image: '/industry-4.0.png',
      intro: 'Connecting industrial systems to support smarter and more efficient operations.',
      description: 'Monit supports Industry 4.0 through connected devices, data and intelligent technology. These capabilities help businesses understand their operations and make better use of information collected from industrial equipment.',
      features: [
        'Connect industrial devices and systems.',
        'Collect and monitor operational data.',
        'Support machine learning applications.',
        'Improve visibility across industrial processes.'
      ],
      benefits: [
        'Better operational insights.',
        'More connected industrial systems.',
        'Support for smarter business decisions.'
      ]
    },

    'road-safety': {
      title: 'Road Safety',
      image: '/road-safety.png',
      intro: 'Supporting safer roads, fleets and working environments through intelligent monitoring.',
      description: 'Monit provides intelligent road safety solutions to help fleet operators monitor vehicles, support worker safety and improve operational visibility. Its Sentinel solution supports fleet and asset monitoring.',
      features: [
        'Monitor fleet and asset performance.',
        'Support driver and worker safety.',
        'Improve visibility of fleet operations.',
        'Support connected monitoring solutions.'
      ],
      benefits: [
        'Improved fleet visibility.',
        'Better safety monitoring.',
        'More informed fleet management.'
      ]
    },

    'connected-shipping': {
      title: 'Connected Shipping',
      image: '/connection.png',
      intro: 'Connecting vessels and remote fleets for smarter shipping operations.',
      description: 'Monit supports connected shipping by helping businesses manage remote fleets through intelligent systems and connected technology. This approach can help improve access to operational information and support more efficient vessel management.',
      features: [
        'Connect remote fleet systems.',
        'Monitor vessel operations.',
        'Support efficient data communication.',
        'Enable intelligent systems onboard vessels.'
      ],
      benefits: [
        'Better visibility of remote operations.',
        'More efficient fleet management.',
        'Improved access to operational data.'
      ]
    },

    'smart-cities': {
      title: 'Smart Cities & Buildings',
      image: '/smart-city.jpg',
      intro: 'Building smarter spaces through connected infrastructure and intelligent technology.',
      description: 'Monit supports smart buildings and cities through connected infrastructure and intelligent systems. Technology such as smart HVAC control can help improve building efficiency and support better resource management.',
      features: [
        'Support smart building management.',
        'Monitor connected infrastructure.',
        'Improve HVAC control and efficiency.',
        'Support better use of operational data.'
      ],
      benefits: [
        'Improved building efficiency.',
        'Better infrastructure monitoring.',
        'More effective resource management.'
      ]
    }
  }

  const solution = solutionData[solutionKey]

  if (!solution) {
    return (
      <section className="solution-details-page">
        <h1>Solution Not Found</h1>

        <button
          className="site-button"
          onClick={() => goToPage('/solutions')}
        >
          See More
        </button>
      </section>
    )
  }

  return (
    <section className="solution-details-page">

      <div className="solution-details-hero">

        <div className="solution-details-text">
          <h1>{solution.title}</h1>

          <h2>{solution.intro}</h2>

          <p>{solution.description}</p>
        </div>

        <div className="solution-details-image">
          <img src={solution.image} alt={solution.title} />
        </div>

      </div>

      <div className="solution-details-content">

        <div className="solution-info-box">
          <h2>Key Features</h2>

          <ul>
            {solution.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="solution-info-box">
          <h2>Key Benefits</h2>

          <ul>
            {solution.benefits.map((benefit, index) => (
              <li key={index}>{benefit}</li>
            ))}
          </ul>
        </div>

      </div>

     
<div className="solution-details-contact">

  <h2>Interested in this solution?</h2>

  <p>
    Get in touch with our team to discover how Monit can support your business.
  </p>

  <div className="solution-details-buttons">

    <button
      className="site-button"
      onClick={() => goToPage('/solutions')}
    >
      See More
    </button>

    <button
      className="site-button get-in-touch-btn"
      onClick={() => goToPage('/contact')}
    >
      Get in Touch
    </button>

  </div>

</div>


    </section>
  )
}

export default SolutionDetails
