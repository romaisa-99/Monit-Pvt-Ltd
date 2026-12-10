
import React from 'react'

function Stats() {
  const values = [
    { number: '01', title: 'Connected Thinking', text: 'Bringing systems and information together.' },
    { number: '02', title: 'Practical Innovation', text: 'Turning technology into useful solutions.' },
    { number: '03', title: 'Smarter Decisions', text: 'Making operational insights easier to understand.' },
    { number: '04', title: 'Future Focused', text: 'Building with tomorrow’s challenges in mind.' }
  ]

  return (
    <section className="stats-section">
      <div className="stats-heading">
        <span className="eyebrow">THE MONIT APPROACH</span>
        <h2>Technology should make <span>things better.</span></h2>
      </div>

      <div className="stats-grid">
        {values.map((item) => (
          <div className="stats-card" key={item.number}>
            <span className="stats-number">{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Stats
