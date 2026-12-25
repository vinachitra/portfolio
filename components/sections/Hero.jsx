export default function Hero() {
  return (
        <section className="hero" id="home">
          {/* Background effects */}
          <div className="hero-background-orb orb-one" />
          <div className="hero-background-orb orb-two" />

          <div className="hero-container">

            {/* LEFT — HERO CONTENT */}
            <div className="hero-content">

              <div className="hero-eyebrow">
                <span className="status-dot" />
                FULL-STACK DEVELOPMENT · AI · DIGITAL INNOVATION
              </div>

              <p className="hero-intro">
                Hello, I&apos;m
              </p>

              <h1>
                Revina Chitra
                <span className="hero-name">Sagita.</span>
              </h1>

              <h2>
                Building digital solutions
                <span>with purpose and innovation.</span>
              </h2>

              <p className="hero-description">
                Bridging scientific thinking with technology to build
                meaningful digital products. I explore full-stack
                development, AI-driven solutions, and technology
                that addresses real-world challenges.
              </p>

              <div className="hero-actions">
                <a href="#projects" className="hero-button primary-button">
                  Explore My Projects
                  <span>↗</span>
                </a>

                <a href="#contact" className="hero-button secondary-button">
                  Let&apos;s Connect
                </a>
              </div>

              {/* Capability tags */}
              <div className="hero-capabilities">
                <span>Full-Stack Development</span>
                <span>AI & Machine Learning</span>
                <span>Project Leadership</span>
              </div>

              {/* Highlights */}
              <div className="hero-highlights">

                <div>
                  <strong>03</strong>
                  <span>Digital Product Projects</span>
                </div>

                <div>
                  <strong>02</strong>
                  <span>Bootcamp Team Leadership</span>
                </div>

                <div>
                  <strong>01</strong>
                  <span>Multidisciplinary Journey</span>
                </div>

              </div>
            </div>

            {/* RIGHT — PROFILE VISUAL */}
            <div className="hero-visual">

              <div className="hero-glass-card">

                <div className="hero-image-frame">
                  <img
                    src="/images/profile.jpg"
                    alt="Revina Chitra Sagita"
                    className="hero-profile-image"
                  />
                </div>

                <div className="hero-card-caption">

                  <span className="caption-label">
                    THE MIND BEHIND THE PROJECTS
                  </span>

                  <h3>
                    Think. Build. Make an Impact.
                  </h3>

                  <p>
                    Science · Technology · Innovation
                  </p>

                </div>
              </div>

              {/* Floating labels */}
              <div className="floating-glass-tag tag-top">
                <span>✦</span>
                AI & Digital Innovation
              </div>

              <div className="floating-glass-tag tag-bottom">
                <span>⌘</span>
                Full-Stack Development
              </div>

              {/* Decorative circles */}
              <div className="hero-decoration decoration-one" />
              <div className="hero-decoration decoration-two" />

            </div>
          </div>

          {/* Scroll indicator */}
          <a href="#projects" className="hero-scroll-indicator">
            <span>SCROLL TO EXPLORE</span>
            <div />
          </a>

        </section>
  );
}