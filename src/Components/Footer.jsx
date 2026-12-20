import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      {/* ================= TOP FOOTER ================= */}

      <div className="footer-main">

        {/* ABOUT */}

        <div className="footer-about">

          <div className="footer-logo">
            🪷
          </div>

          <h2>
            श्री राधा कृष्ण
            <br />
            गोकुल मंदिर
          </h2>

          <p>
            ककोड़, बुलंदशहर
            <br />
            उत्तर प्रदेश – 203203
          </p>

          <p className="footer-about-text">
            श्रद्धा, भक्ति और सेवा का पवित्र
            स्थान। भगवान श्री राधा कृष्ण की
            कृपा से आपका मंदिर में हार्दिक
            स्वागत है।
          </p>

          <div className="footer-social">

            <a href="#" aria-label="Facebook">
              f
            </a>

            <a href="#" aria-label="Instagram">
              ◎
            </a>

            <a href="#" aria-label="YouTube">
              ▶
            </a>

            <a href="#" aria-label="WhatsApp">
              ☎
            </a>

          </div>

        </div>


        {/* QUICK LINKS */}

        <div className="footer-column">

          <h3>
            महत्वपूर्ण लिंक
          </h3>

          <div className="footer-line"></div>

          <ul>

            <li>
              <a href="/">
                <span>›</span>
                Home
              </a>
            </li>

            <li>
              <a href="/about">
                <span>›</span>
                About Us
              </a>
            </li>

            <li>
              <a href="/darshan">
                <span>›</span>
                दर्शन
              </a>
            </li>

            <li>
              <a href="/events">
                <span>›</span>
                Events
              </a>
            </li>

            <li>
              <a href="/gallery">
                <span>›</span>
                Gallery
              </a>
            </li>

            <li>
              <a href="/contact">
                <span>›</span>
                Contact Us
              </a>
            </li>

          </ul>

        </div>


        {/* SERVICES */}

        <div className="footer-column">

          <h3>
            मंदिर सेवाएँ
          </h3>

          <div className="footer-line"></div>

          <ul>

            <li>
              <a href="/aarti">
                <span>›</span>
                आरती
              </a>
            </li>

            <li>
              <a href="/prashad">
                <span>›</span>
                प्रसाद
              </a>
            </li>

            <li>
              <a href="/donation">
                <span>›</span>
                दान एवं सेवा
              </a>
            </li>

            <li>
              <a href="/notice">
                <span>›</span>
                सूचना
              </a>
            </li>

            <li>
              <a href="/rules">
                <span>›</span>
                दर्शन नियम
              </a>
            </li>

            <li>
              <a href="/location">
                <span>›</span>
                मंदिर का स्थान
              </a>
            </li>

          </ul>

        </div>


        {/* TIMING + CONTACT */}

        <div className="footer-column footer-contact">

          <h3>
            संपर्क एवं समय
          </h3>

          <div className="footer-line"></div>


          <div className="footer-info">

            <div className="footer-info-icon">
              🕐
            </div>

            <div>
              <strong>
                दर्शन समय
              </strong>

              <p>
                सुबह 5:00 बजे
                <br />
                रात 9:00 बजे तक
              </p>
            </div>

          </div>


          <div className="footer-info">

            <div className="footer-info-icon">
              🪔
            </div>

            <div>
              <strong>
                आरती
              </strong>

              <p>
                प्रतिदिन विशेष आरती
              </p>
            </div>

          </div>


          <div className="footer-info">

            <div className="footer-info-icon">
              📍
            </div>

            <div>
              <strong>
                पता
              </strong>

              <p>
                ककोड़, बुलंदशहर
                <br />
                उत्तर प्रदेश – 203203
              </p>
            </div>

          </div>

        </div>

      </div>


      {/* ================= DONATION STRIP ================= */}

      <div className="footer-seva">

        <div className="footer-seva-icon">
          🙏
        </div>

        <div className="footer-seva-content">

          <h3>
            मंदिर की सेवा में सहयोग करें
          </h3>

          <p>
            आपकी छोटी सी सेवा मंदिर के
            धार्मिक एवं सेवा कार्यों में योगदान
            दे सकती है।
          </p>

        </div>

        <a
          href="/donation"
          className="footer-donation-btn"
        >
          🪷 दान करें
        </a>

      </div>


      {/* ================= BOTTOM ================= */}

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} श्री राधा कृष्ण
          गोकुल मंदिर। सर्वाधिकार सुरक्षित।
        </p>

        <div className="footer-bottom-links">

          <a href="/privacy">
            Privacy Policy
          </a>

          <span>|</span>

          <a href="/terms">
            Terms & Conditions
          </a>

        </div>

        <p className="footer-radhe">
          राधे राधे 🙏
        </p>

      </div>

    </footer>
  );
}

export default Footer;