
import React, { useState, useEffect, useRef } from 'react'

function Stats() {
  const [count, setCount] = useState(0)
  const section = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let number = 0

        const timer = setInterval(() => {
          number += 2
          setCount(number)

          if (number >= 100) {
            clearInterval(timer)
          }
        }, 40)

        observer.disconnect()
      }
    })

    observer.observe(section.current)

    return () => observer.disconnect()
  }, [])

  return (
    <section className="stats-section" ref={section}>

      <div className="stat-box">
        <h2>{(2.5 * count / 100).toFixed(1)}b</h2>
        <p>Packages Delivered a Year</p>
      </div>

      <div className="stat-box">
        <h2>{Math.round(95 * count / 100)}%</h2>
        <p>Customer Service Satisfaction</p>
      </div>

      <div className="stat-box">
        <h2>{Math.round(60 * count / 100)}+</h2>
        <p>Years of Fleet Service Experience</p>
      </div>

      <div className="stat-box">
        <h2>{(2.7 * count / 100).toFixed(1)}k</h2>
        <p>Vehicle Options Available</p>
      </div>

    </section>
  )
}

export default Stats
 