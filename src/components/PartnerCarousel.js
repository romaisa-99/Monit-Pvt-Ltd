
import React, { useRef, useEffect } from 'react'

function PartnerCarousel() {

  const sliderRef = useRef(null)

  const partners = [
    '/partners/partner1.png',
    '/partners/partner2.png',
    '/partners/partner3.png',
    '/partners/partner4.png',
    '/partners/partner5.png',
    '/partners/partner6.png'
  ]

  useEffect(() => {

    const slider = sliderRef.current

    slider.scrollLeft = slider.scrollWidth / 2

    const timer = setInterval(() => {

      slider.scrollLeft -= 1

      if (slider.scrollLeft <= 0) {
        slider.scrollLeft = slider.scrollWidth / 2
      }

    }, 15)

    return () => clearInterval(timer)

  }, [])

  return (
    <section className="partners-section">

      <h2> Trusted Globally</h2>

      <div className="partners-slider" ref={sliderRef}>

        <div className="partners-track">

          {[...partners, ...partners].map((image, index) => (
            <div className="partner-logo" key={index}>
              <img src={image} alt="Partner logo" />
            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default PartnerCarousel
