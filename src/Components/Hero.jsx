import "./Hero.css";
import templeImage from "../assets/temple.jpg";

function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${templeImage})` }}
    >

      {/* Dark Overlay */}
      <div className="hero-overlay"></div>

      {/* Floating Diyas */}
      <div className="diya diya-one">🪔</div>
      <div className="diya diya-two">🪔</div>

      {/* Hero Content */}
      <div className="hero-content">

        <p className="hero-small">
          🪷 राधे राधे 🪷
        </p>

        <h1>
          श्री राधा कृष्ण
          <span>गोकुल मंदिर ककोड़, बुलंदशहर</span>
          {/* <span>ककोड़, बुलंदशहर</span> */}
        </h1>

        <div className="hero-line"></div>

        <p className="hero-description">
          प्रेम, भक्ति और आध्यात्मिक शांति
          का पावन धाम
        </p>

        <div className="hero-buttons">

          <a href="/darshan" className="hero-btn primary-btn">
            🛕 दर्शन करें
          </a>

          <a href="/about" className="hero-btn secondary-btn">
            हमारे बारे में →
          </a>

        </div>

      </div>

      {/* Scroll Down */}
      <div className="scroll-down">
        <span>नीचे देखें</span>
        <div>↓</div>
      </div>

    </section>
  );
}

export default Hero;