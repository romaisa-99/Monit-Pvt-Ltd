
function Hero() {
  return (
    <section className="hero" id="about">
      <div className="hero-text">
        <h1>About Us</h1>

        <p>
          Monit provides smart technology solutions to make industries more connected, efficient and intelligent.
        </p>

        <button>Learn More</button>
      </div>

      <div className="hero-image">
        <video autoPlay muted loop controls>
          <source src="/monit123.mp4" type="video/mp4" />
          Your browser does not support video.
        </video>
      </div>
    </section>
  )
}

export default Hero
