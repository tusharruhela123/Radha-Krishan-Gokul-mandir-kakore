import { useState } from "react";
import "./Contact.css";
import mandir from "../assets/mandir.jpeg";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("आपका संदेश सफलतापूर्वक भेज दिया गया। 🙏");

    setFormData({
      name: "",
      phone: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="contact-page">

      {/* ================= HERO ================= */}

      <section className="contact-hero">

        <div className="contact-hero-overlay"></div>

        <div className="contact-hero-content">

          <span>🪷 राधे राधे 🪷</span>

          <h1>
            संपर्क करें
          </h1>

          <p>
            श्री राधा कृष्ण गोकुल मंदिर से
            जुड़ने के लिए हमसे संपर्क करें।
          </p>

        </div>

      </section>


      {/* ================= INTRO ================= */}

      <section className="contact-intro">

        <span>🙏 हमसे जुड़ें</span>

        <h2>
          आपका स्वागत है
          <strong> हमारे मंदिर में</strong>
        </h2>

        <p>
          मंदिर से संबंधित जानकारी, दर्शन,
          धार्मिक कार्यक्रम, सेवा एवं अन्य
          जानकारी के लिए हमसे संपर्क करें।
        </p>

      </section>


      {/* ================= CONTACT CARDS ================= */}

      <section className="contact-cards">

        <div className="contact-card">

          <div className="contact-card-icon">
            📍
          </div>

          <h3>
            मंदिर का पता
          </h3>

          <p>
            श्री राधा कृष्ण गोकुल मंदिर
            <br />
            ककोड़, बुलंदशहर
            <br />
            उत्तर प्रदेश – 203203
          </p>

        </div>


        <div className="contact-card">

          <div className="contact-card-icon">
            🕐
          </div>

          <h3>
            दर्शन समय
          </h3>

          <p>
            सुबह 5:00 बजे
            <br />
            रात 9:00 बजे तक
          </p>

        </div>


        <div className="contact-card">

          <div className="contact-card-icon">
            📞
          </div>

          <h3>
            फोन करें
          </h3>

          <p>
            मंदिर से संबंधित जानकारी
            <br />
            के लिए संपर्क करें।
          </p>

          {/* अपना नंबर डालें */}
          <a href="tel:+91XXXXXXXXXX">
            +91 XXXXX XXXXX
          </a>

        </div>


        <div className="contact-card">

          <div className="contact-card-icon">
            ✉️
          </div>

          <h3>
            ई-मेल
          </h3>

          <p>
            आपके सुझाव एवं प्रश्नों के
            लिए हमें लिखें।
          </p>

          {/* अपनी Email ID डालें */}
          <a href="mailto:yourmandir@email.com">
            yourmandir@email.com
          </a>

        </div>

      </section>


      {/* ================= MAIN CONTACT ================= */}

      <section className="contact-main">

        {/* LEFT IMAGE */}

        <div className="contact-image">

          <img
            src={mandir}
            alt="राधा कृष्ण गोकुल मंदिर"
          />

          <div className="image-caption">

            <span>
              🪷 श्री राधा कृष्ण गोकुल मंदिर
            </span>

            <p>
              ककोड़, बुलंदशहर
            </p>

          </div>

        </div>


        {/* FORM */}

        <div className="contact-form-wrapper">

          <span className="form-small-title">
            ✨ संदेश भेजें
          </span>

          <h2>
            हमसे संपर्क करें
          </h2>

          <p>
            कोई प्रश्न, सुझाव या मंदिर से
            संबंधित जानकारी चाहिए?
            नीचे दिए गए फॉर्म के माध्यम से
            हमें संदेश भेजें।
          </p>


          <form onSubmit={handleSubmit}>

            <div className="form-row">

              <div className="form-group">

                <label>
                  आपका नाम
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="अपना नाम लिखें"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="form-group">

                <label>
                  मोबाइल नंबर
                </label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="मोबाइल नंबर"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>


            <div className="form-row">

              <div className="form-group">

                <label>
                  ई-मेल
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="आपकी ई-मेल ID"
                  value={formData.email}
                  onChange={handleChange}
                />

              </div>


              <div className="form-group">

                <label>
                  विषय
                </label>

                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    विषय चुनें
                  </option>

                  <option value="darshan">
                    दर्शन संबंधी जानकारी
                  </option>

                  <option value="event">
                    कार्यक्रम संबंधी जानकारी
                  </option>

                  <option value="donation">
                    दान / सेवा
                  </option>

                  <option value="suggestion">
                    सुझाव
                  </option>

                  <option value="other">
                    अन्य
                  </option>

                </select>

              </div>

            </div>


            <div className="form-group">

              <label>
                आपका संदेश
              </label>

              <textarea
                name="message"
                rows="6"
                placeholder="अपना संदेश लिखें..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>

            </div>


            <button
              type="submit"
              className="send-button"
            >
              संदेश भेजें
              <span>→</span>
            </button>

          </form>

        </div>

      </section>


      {/* ================= QUICK CONTACT ================= */}

      <section className="quick-contact">

        <div className="quick-heading">

          <span>
            📞 तुरंत संपर्क
          </span>

          <h2>
            हमसे सीधे <strong>जुड़ें</strong>
          </h2>

        </div>


        <div className="quick-buttons">

          {/* अपना नंबर डालें */}

          <a
            href="tel:+91XXXXXXXXXX"
            className="quick-btn"
          >
            <span>📞</span>

            <div>
              <small>
                फोन करें
              </small>

              <strong>
                +91 XXXXX XXXXX
              </strong>
            </div>

          </a>


          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            className="quick-btn"
          >

            <span>💬</span>

            <div>

              <small>
                WhatsApp
              </small>

              <strong>
                संदेश भेजें
              </strong>

            </div>

          </a>


          <a
            href="mailto:yourmandir@email.com"
            className="quick-btn"
          >

            <span>✉️</span>

            <div>

              <small>
                ई-मेल
              </small>

              <strong>
                हमें लिखें
              </strong>

            </div>

          </a>

        </div>

      </section>


      {/* ================= MAP ================= */}

      <section className="contact-map-section">

        <div className="map-title">

          <span>
            🗺️ हमारा स्थान
          </span>

          <h2>
            मंदिर तक <strong>कैसे पहुँचें?</strong>
          </h2>

          <p>
            नीचे दिए गए नक्शे की सहायता से
            मंदिर का स्थान देखें।
          </p>

        </div>


        <div className="contact-map">

          <iframe
            title="Radha Krishna Gokul Mandir Location"
            src="https://www.google.com/maps?q=Kakore,Bulandshahr,Uttar+Pradesh+203203&output=embed"
            loading="lazy"
            allowFullScreen
          ></iframe>

        </div>


        <a
          href="https://www.google.com/maps/search/?api=1&query=Radha+Krishna+Gokul+Mandir+Kakore+Bulandshahr+Uttar+Pradesh+203203"
          target="_blank"
          rel="noopener noreferrer"
          className="map-button"
        >
          📍 Google Maps पर स्थान देखें →
        </a>

      </section>


      {/* ================= FOOT MESSAGE ================= */}

      <section className="contact-footer-message">

        <div>
          🪷
        </div>

        <h2>
          आपके आगमन की प्रतीक्षा है
        </h2>

        <p>
          श्री राधा कृष्ण गोकुल मंदिर,
          ककोड़, बुलंदशहर
        </p>

        <span>
          राधे राधे 🙏
        </span>

      </section>

    </main>
  );
}

export default Contact;