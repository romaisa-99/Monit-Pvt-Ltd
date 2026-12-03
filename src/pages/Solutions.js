
import React from 'react'

function Solutions() {
  return (
    <section className="solutions-page">

      <h1>Our Solutions</h1>

      <p className="solutions-intro">
        Our modular technology is versatile and adaptable, delivering benefits across a wide range of domains.
      </p>

      <div className="solutions-grid">

        <div className="solution-box">
          <img src="/energy.png" alt="Energy" />
          <h2>Energy</h2>
          <p>
            Manage and maintain critical energy assets, components and infrastructure to extend remaining useful life and improve energy forecasts to optimise performance and grid demand and availability.
          </p>
        </div>

        <div className="solution-box">
          <img src="/utilities.png" alt="Smart Utilities" />
          <h2>Smart Utilities</h2>
          <p>
            Optimise asset performance through improved outage management and energy distribution, predicting asset anomalies to increase resolution time and better understand customer needs and pain points.
          </p>
        </div>

        <div className="solution-box">
          <img src="/industry-4.0.png" alt="Industry 4.0" />
          <h2>Industry 4.0</h2>
          <p>
            Enhance and enable your Industry 4.0 strategy by embracing Monit to deliver machine learning that is more scalable, cost and data efficient and private with a greater degree of device autonomy.
          </p>
        </div>

        <div className="solution-box">
          <img src="/road-safety.png" alt="Road Safety" />
          <h2>Road Safety</h2>
          <p>
            We have developed an end-to-end intelligent road safety solution called Sentinel that allows fleet operators to optimize asset and worker performance. As an addition to Sentinel, we have also developed an anti-theft solution which has helped to reduce cargo theft by up to 90% especially in the oil industry.
          </p>
        </div>

        <div className="solution-box">
          <img src="/connection.png" alt="Connected Shipping" />
          <h2>Connected Shipping</h2>
          <p>
            Manage and maintain your remote fleet securely and more cost efficiently by reducing the demand on satellite connectivity and deploying AI controlled systems into your vessels to operate intelligently.
          </p>
        </div>

        <div className="solution-box">
          <img src="/smart-city.jpg" alt="Smart Cities" />
          <h2>Smart Cities & Buildings</h2>
          <p>
            Smart HVAC control enables you to increase building efficiency. Optimise your solutions with intelligent infrastructure to make decisions at the source, and lower carbon emissions, reducing data transfer.
          </p>
        </div>

      </div>

    </section>
  )
}

export default Solutions
