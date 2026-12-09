
import { useState } from 'react'

function Industries() {
  const [activeIndustry, setActiveIndustry] = useState('')

  const industries = [
    'Industrial',
    'Construction',
    'Utilities',
    'Government',
    'Logistics'
  ]

  const industryContent = {
    Industrial: {
      description: 'Smart technology solutions for industrial operations, helping businesses improve efficiency, monitoring and productivity.',
      images: ['/industrial-1.jpg', '/industrial-2.jpg']
    },
    Construction: {
      description: 'Technology that helps construction businesses monitor projects, improve safety and manage operations.',
      images: ['/construction-1.jpg', '/construction-2.jpg']
    },
    Utilities: {
      description: 'Connected solutions for better utility management, monitoring and resource efficiency.',
      images: ['/utilities-1.jpg', '/utilities-2.jpg']
    },
    Government: {
      description: 'Smart solutions that support public services, infrastructure and better decision-making.',
      images: ['/government-1.jpg', '/government-2.jpg']
    },
    Logistics: {
      description: 'Connected technology for tracking, monitoring and improving logistics operations.',
      images: ['/logistics-1.jpg', '/logistics-2.jpg']
    }
  }

  return (
    <section className="industries-hero">

      <img
        src="/indus.jpg"
        alt=""
        className="industries-background"
      />

      <div className="industries-overlay">

        <h1>Supporting Businesses Across Industries</h1>

        <div className="industries-content">

          <div className="industry-buttons">
            {industries.map((industry) => (
              <button
                key={industry}
                className={`industry-btn ${activeIndustry === industry ? 'active' : ''}`}
                onClick={() => setActiveIndustry(industry)}
              >
                {industry}
              </button>
            ))}
          </div>

          <div className="industry-display">

            {activeIndustry === '' ? (
              <video autoPlay muted loop playsInline>
                <source src="/industry-intro.mp4" type="video/mp4" />
              </video>
            ) : (
              <div className="industry-details">

                <h2>{activeIndustry}</h2>

                <p>{industryContent[activeIndustry].description}</p>

                <div className="industry-images">
                  {industryContent[activeIndustry].images.map((image) => (
                    <img
                      src={image}
                      alt={activeIndustry}
                      key={image}
                    />
                  ))}
                </div>

              </div>
            )}

          </div>

        </div>

      </div>

    </section>
  )
}

export default Industries
