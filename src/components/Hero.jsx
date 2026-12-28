import heroImg from "../assets/hero.png";

function Hero() {
  const name = "Tanmay Jambhulkar";

  return (
    <section className="hero">
      <div className="hero-inner">

        <div className="hero-content">
          <p className="eyebrow">Video Editor • Content Creator</p>

          <h1>
            I turn moments into
            <br /><em> stories.</em>
          </h1>

          <p className="hero-description">
            I'm {name}, a video editor and content creator
            crafting cinematic visual stories for brands,
            creators and social media.
          </p>

          <div className="hero-buttons">
            <a href="#work" className="primary-btn">View My Work</a>
            <a href="#contact" className="secondary-btn">Let's Work Together</a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>25+</strong>
              <span>Projects</span>
            </div>
            <div>
              <strong>2+</strong>
              <span>Years Exp.</span>
            </div>
            <div>
              <strong>10+</strong>
              <span>Happy Clients</span>
            </div>
          </div>
        </div>

        <div className="hero-image-wrap">
          <div className="img-blob-1" />
          <div className="img-blob-2" />
          <div className="img-orbit-dot" />
          <img src={heroImg} alt={name} />
        </div>

      </div>
    </section>
  );
}

export default Hero;
