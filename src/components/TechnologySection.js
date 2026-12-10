
import React from 'react'

function TechnologySection({ goToPage }) {
  const technologies = [
    { title: 'Data Analytics', text: 'Turn operational data into meaningful insights.', icon: '◈' },
    { title: 'Cloud Integration', text: 'Connect information across digital environments.', icon: '☁' },
    { title: 'Connectivity', text: 'Keep devices, systems and teams connected.', icon: '⌁' },
    { title: 'Edge Computing', text: 'Support faster processing closer to the source.', icon: '▦' },
    { title: 'Sensor Technology', text: 'Capture real-world information through smart sensors.', icon: '◎' }
  ]

  return (
    <section className="technology-section">
      <div className="technology-intro">
        <span className="eyebrow">POWERED BY TECHNOLOGY</span>
        <h2>Built on the right <span>technology.</span></h2>
        <p>
          We bring together modern technologies to create
          connected and intelligent operational environments.
        </p>

        <button
          className="section-button"
          onClick={() => goToPage('/technology')}
        >
          Explore Our Technology <span>↗</span>
        </button>
      </div>

      <div className="technology-list">
        {technologies.map((item, index) => (
          <div className="technology-item" key={item.title}>
            <span className="technology-icon">{item.icon}</span>
            <div>
              <span className="technology-index">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
            <span className="technology-arrow">↗</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default TechnologySection
