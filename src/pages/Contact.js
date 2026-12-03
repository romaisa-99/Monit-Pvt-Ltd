
import React from 'react'

function Contact() {
  return (
    <section className="contact-page">

      <h1>Contact Us</h1>
      <div className="contact-form-container">

        <h2>Send Us a Message</h2>

        <form className="contact-form">

          <label>Full Name</label>
          <input type="text" placeholder="Enter your name" required />

          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Subject</label>
          <input type="text" placeholder="Enter subject" required />

          <label>Message</label>
          <textarea rows="5" placeholder="Write your message..." required />

          <button type="submit">Send Message</button>

        </form>

      </div>

    </section>
  )
}

export default Contact
