import avatarImage from "../Images/Gemini_Generated_Image_xmui6hxmui6hxmui.jfif";
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="greeting">HELLO, I'M ALI 👋</p>

        <h1>
          Building the web,
          <br />
          <span>one line at a time.</span>
        </h1>

        <h2>
          Computer Science Student
          <br />
          Aspiring Full-Stack Developer
        </h2>

        <p className="description">
          I enjoy bringing designs to life using code and building useful web
          experiences.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View My Projects ↗
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-image">
        <img
          src={avatarImage}
          alt="Developer avatar"
        />
      </div>
    </section>
  );
}

export default Hero;
