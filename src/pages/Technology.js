
import React from 'react'

function Technology() {
  return (
    <section className="technology-page">

      <h1>Our Technology</h1>

      <p className="technology-intro">
        Discover the technologies that help businesses work smarter and improve their daily operations.
      </p>

      <div className="technology-row">

        <div className="technology-text">
          <h2>Analytics</h2>
          <p>
            Turn business data into useful information. Analytics helps businesses understand performance and make better decisions.
          </p>
        </div>

        <div className="technology-image">
          <img src="/technology/analytics.jpg" alt="Analytics" />
          {/* <video controls> <source src="video.mp4" type="video/mp4"> </video> */}
        </div>

      </div>

      <div className="technology-row">

        <div className="technology-image">
          <img src="/technology/cloud.jpg" alt="Cloud Integration" />
        </div>

        <div className="technology-text">
          <h2>Cloud Integration</h2>
          <p>
            Connect different systems and applications
            through cloud technology. It makes information
            easier to access and manage.
          </p>
        </div>

      </div>

      <div className="technology-row">

        <div className="technology-text">
          <h2>Connectivity</h2>
          <p>
            Connect devices and equipment to improve
            communication and information sharing
            between different systems.
          </p>
        </div>

        <div className="technology-image">
          <img src="/technology/connectivity.jpg" alt="Connectivity" />
        </div>

      </div>

      <div className="technology-row">

        <div className="technology-image">
          <img src="/technology/edge.jpg" alt="Edge Computing" />
        </div>

        <div className="technology-text">
          <h2>Edge Computing</h2>
          <p>
            Process information closer to where it is
            collected. This helps systems respond faster
            and reduces delays.
          </p>
        </div>

      </div>

      <div className="technology-row">

        <div className="technology-text">
          <h2>Sensor Technology</h2>
          <p>
            Sensors collect information from the
            surrounding environment and help businesses
            monitor different activities.
          </p>
        </div>

        <div className="technology-image">
          <img src="/technology/sensors.jpg" alt="Sensor Technology" />
        </div>

      </div>

    </section>
  )
}

export default Technology
