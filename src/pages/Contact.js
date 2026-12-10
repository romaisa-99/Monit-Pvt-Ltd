
import React, { useState } from 'react'

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="inner-page">
      <section className="page-hero">
        <span className="eyebrow">LET'S CONNECT</span>
        <h1>Have a challenge? <span>Let's talk.</span></h1>
        <p>
          Tell us a little about your requirements.
          We'd love to hear what you're working on.
        </p>
      </section>

      <section className="contact-section">
        <div className="contact-info">
          <span className="eyebrow">START A CONVERSATION</span>
          <h2>Let's make something <span>better.</span></h2>
          <p>
            Share your details and a short description of
            what you need. Our team can then understand
            your enquiry.
          </p>

          <div className="contact-note">
            <span>01</span>
            <div>
              <h3>Tell us about your project</h3>
              <p>Give us an overview of your requirements.</p>
            </div>
          </div>

          <div className="contact-note">
            <span>02</span>
            <div>
              <h3>Let's explore possibilities</h3>
              <p>Start a conversation about potential solutions.</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {submitted ? (
            <div className="form-success">
              <span>✓</span>
              <h2>Thank you!</h2>
              <p>Your details have been entered successfully.</p>
              <small>
                This is a front-end demo. Connect a backend or form
                service to actually send enquiries.
              </small>
              <button type="button" onClick={() => setSubmitted(false)}>
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <>
              <h2>Send us a message</h2>

              <div className="form-row">
                <label>
                  First Name
                  <input type="text" placeholder="Your first name" required />
                </label>

                <label>
                  Last Name
                  <input type="text" placeholder="Your last name" required />
                </label>
              </div>

              <label>
                Email Address
                <input type="email" placeholder="name@example.com" required />
              </label>

              <label>
                Phone Number
                <input type="tel" placeholder="Your phone number" />
              </label>

              <label>
                Company
                <input type="text" placeholder="Company name" />
              </label>

              <label>
                Tell us about your requirements
                <textarea
                  rows="4"
                  placeholder="How can we help?"
                  required
                ></textarea>
              </label>

              <button type="submit">
                Submit Enquiry <span>↗</span>
              </button>
            </>
          )}
        </form>
      </section>
    </div>
  )
}

export default Contact
