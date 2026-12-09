
import React from 'react'

function Contact() {
  return (
    <section className="contact-page">

      <div className="contact-left">
        <p className="contact-small-heading">CONNECT WITH US</p>

        <h1>We’d love to show you around</h1>

        <p className="contact-intro">With Monit, you can:</p>

        <div className="contact-benefits">
          <p><span>✓</span> Improve workplace safety and monitoring.</p>
          <p><span>✓</span> Connect devices and manage operations.</p>
          <p><span>✓</span> Make smarter decisions using technology.</p>
        </div>

        <hr />

        <h3>Building smarter industries together</h3>

        <div className="contact-highlights">
          <div>Smart<br />Technology</div>
          <div>Better<br />Efficiency</div>
          <div>Safer<br />Operations</div>
        </div>
      </div>

      <div className="contact-right">
        <form className="contact-form">

          <h2>Schedule a Consultation</h2>

          <div className="form-row">
            <input type="text" placeholder="First name" required />
            <input type="text" placeholder="Last name" required />
          </div>

          <input type="tel" placeholder="Phone number" required />

          <input type="email" placeholder="Company email" required />

          <input type="text" placeholder="Company name" required />

          <select required defaultValue="">
            <option value="" disabled>Fleet size</option>
            <option>1–10</option>
            <option>11–50</option>
            <option>51–100</option>
            <option>101–500</option>
            <option>500+</option>
          </select>

          <button className="site-button" type="submit">
            Get in Touch
          </button>

          <p className="contact-privacy">
            By submitting this form, you agree to be contacted by Monit
            regarding your inquiry.
          </p>

        </form>
      </div>

    </section>
  )
}

export default Contact
