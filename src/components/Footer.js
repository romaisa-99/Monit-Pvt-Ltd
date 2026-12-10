
import React from 'react'

function Footer({ goToPage }) {
  const navigate = (path) => {
    goToPage(path)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="footer-main">

        <div className="footer-brand">
          <div className="footer-brand">
  <img src="/monit.png" alt="Monit Logo" />
</div>
          <p>
            Creating smarter connections between people,
            technology and the world around us.
          </p>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>
          <button onClick={() => navigate('/')}>Home</button>
          <button onClick={() => navigate('/about')}>About Us</button>
          <button onClick={() => navigate('/solutions')}>Solutions</button>
        </div>

        <div className="footer-column">
          <h4>Discover</h4>
          <button onClick={() => navigate('/industries')}>Industries</button>
          <button onClick={() => navigate('/technology')}>Technology</button>
          <button onClick={() => navigate('/contact')}>Contact</button>
        </div>

        <div className="footer-contact">
          <h4>Have a project in mind?</h4>
          <button onClick={() => navigate('/contact')}>
            Let's talk <span>↗</span>
          </button>
        </div>

      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Monit. All rights reserved.</span>
        <span>Built for a smarter connected future.</span>
      </div>
    </footer>
  )
}

export default Footer
