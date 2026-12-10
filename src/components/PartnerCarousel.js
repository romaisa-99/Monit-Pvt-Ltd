
import React from 'react'

function PartnerCarousel() {
  const partners = [
    '/partners/partner1.png',
    '/partners/partner2.png',
    '/partners/partner3.png',
    '/partners/partner4.png',
    '/partners/partner5.png',
    '/partners/partner6.png'
  ]

  return (
    <section className="partners-section">
      <div className="section-heading">
        <span className="eyebrow">OUR NETWORK</span>
        <h2>Working together for <span>what's next.</span></h2>
      </div>

      <div className="partners-track">
        {[...partners, ...partners].map((partner, index) => (
          <div className="partner-logo" key={index}>
            <img src={partner} alt={`Partner ${index + 1}`} />
          </div>
        ))}
      </div>
    </section>
  )
}

export default PartnerCarousel
