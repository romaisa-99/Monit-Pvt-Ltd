
import React from 'react'

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-main">

        <div className="footer-intro">
          <h2>Building Smarter Industries.</h2>

          <p>
            Connecting industries through smart technology.
            Creating efficient, connected and intelligent operations
            for a better future.
          </p>

          <div className="footer-buttons">

            <a href="/contact" className="site-button footer-contact-btn">
              Get in Touch <span>→</span>
            </a>

            <a
              href="https://www.linkedin.com/company/monit-inc/?originalSubdomain=sg"
              target="_blank"
              rel="noopener noreferrer"
              className="linkedin-icon"
              aria-label="Visit Monit on LinkedIn"
            >
              <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.78C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.78 24h20.44c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z"/>
              </svg>
            </a>

          </div>
        </div>

        <div className="footer-nav-group">
          <h3>Explore</h3>

          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/solutions">Solutions</a>
          <a href="/industries">Industries</a>
          <a href="/technology">Technology</a>
          <a href="/contact">Contact</a>
        </div>

        <div className="footer-nav-group">
          <h3>Our Solutions</h3>

          <a href="/solutions">Energy</a>
          <a href="/solutions">Smart Utilities</a>
          <a href="/solutions">Industry 4.0</a>
          <a href="/solutions">Road Safety</a>
          <a href="/solutions">Connected Shipping</a>
          <a href="/solutions">Smart Cities</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Monit. All Rights Reserved.</p>
        <p>Connecting Technology. Empowering Industries.</p>
      </div>

    </footer>
  )
}

export default Footer
