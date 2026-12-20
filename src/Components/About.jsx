import "./About.css";
import mandirImage from "../assets/mandir.jpeg";
import mandirHistory from "../assets/radhakrishan murti.jpeg";
import mandirSpecial from "../assets/mandir-special.jpeg";



function About() {
  return (
    <main className="about-page">

      {/* ================= HERO ================= */}

      <section className="about-hero">

        <div className="about-hero-overlay"></div>

        <div className="about-hero-content">

          <span>🪷 राधे राधे 🪷</span>

          <h1>हमारे मंदिर के बारे में</h1>

          <p>
            श्रद्धा, भक्ति और सेवा का पावन केंद्र
          </p>

        </div>

      </section>


      {/* ================= INTRO ================= */}

      <section className="about-intro">

        <div className="about-intro-image">

          <img
            src={mandirHistory}
            alt="श्री राधा कृष्ण गोकुल मंदिर"
          />

        </div>


        <div className="about-intro-content">

          <span className="section-label">
            🛕 मंदिर का परिचय
          </span>

          <h2>
            श्री राधा कृष्ण
            <br />
            <strong>गोकुल मंदिर</strong>
          </h2>

          <p>
            श्री राधा कृष्ण गोकुल मंदिर
            श्रद्धा, भक्ति और आध्यात्मिक शांति
            का एक पावन स्थान है। यह मंदिर
            भक्तों को भगवान श्री राधा-कृष्ण
            की भक्ति से जुड़ने और आध्यात्मिक
            वातावरण का अनुभव करने का अवसर
            प्रदान करता है।
          </p>

          <p>
            मंदिर में भक्तजन दर्शन, पूजा,
            आरती, भजन-कीर्तन एवं विभिन्न
            धार्मिक आयोजनों में सम्मिलित होकर
            प्रभु का आशीर्वाद प्राप्त करते हैं।
          </p>

          <div className="about-address">
            📍 ककोड़, बुलंदशहर,
            उत्तर प्रदेश – 203203
          </div>

        </div>

      </section>


      {/* ================= HISTORY ================= */}

      <section className="history-section">

        <div className="history-content">

          <span className="section-label">
            📜 मंदिर की कहानी
          </span>

          <h2>
            मंदिर का <strong>इतिहास</strong>
          </h2>

          <p>
            श्री राधा कृष्ण गोकुल मंदिर की
            धार्मिक परंपरा भक्ति और आस्था
            से जुड़ी हुई है। मंदिर का उद्देश्य
            भगवान श्री राधा-कृष्ण के प्रति
            श्रद्धा को बढ़ावा देना तथा भक्तों
            को एक शांत एवं आध्यात्मिक वातावरण
            प्रदान करना है।
          </p>

          <p>
            समय के साथ मंदिर में विभिन्न
            धार्मिक कार्यक्रमों और उत्सवों का
            आयोजन किया जाता रहा है। जन्माष्टमी,
            होली, नवरात्रि, गोवर्धन पूजा,
            हनुमान जयंती तथा महाशिवरात्रि
            जैसे पर्व भक्तिभाव के साथ मनाए
            जाते हैं।
          </p>

          <div className="history-highlight">

            <div>
              <span>🪔</span>

              <h3>भक्ति</h3>

              <p>
                प्रभु के प्रति श्रद्धा और प्रेम
              </p>
            </div>

            <div>
              <span>🙏</span>

              <h3>सेवा</h3>

              <p>
                भक्तों एवं समाज की सेवा
              </p>
            </div>

            <div>
              <span>🪷</span>

              <h3>संस्कार</h3>

              <p>
                धार्मिक एवं आध्यात्मिक संस्कार
              </p>
            </div>

          </div>

        </div>


        <div className="history-image">

          <img
            src={mandirImage}
            alt="मंदिर"
          />

          <div className="history-quote">

            <span>🪷</span>

            <p>
              "जहाँ भक्ति होती है,
              वहाँ प्रभु का वास होता है।"
            </p>

          </div>

        </div>

      </section>


      {/* ================= PURPOSE ================= */}

      <section className="purpose-section">

        <div className="purpose-heading">

          <span className="section-label">
            🙏 हमारी सेवा
          </span>

          <h2>
            मंदिर का <strong>उद्देश्य</strong>
          </h2>

          <p>
            मंदिर केवल पूजा का स्थान ही नहीं,
            बल्कि भक्ति, सेवा और संस्कारों का
            केंद्र भी है।
          </p>

        </div>


        <div className="purpose-grid">

          <div className="purpose-card">

            <div className="purpose-icon">
              🛕
            </div>

            <h3>
              आध्यात्मिक वातावरण
            </h3>

            <p>
              भक्तों को पूजा, दर्शन और
              आध्यात्मिक शांति का वातावरण
              प्रदान करना।
            </p>

          </div>


          <div className="purpose-card">

            <div className="purpose-icon">
              📖
            </div>

            <h3>
              धार्मिक संस्कार
            </h3>

            <p>
              धार्मिक एवं सांस्कृतिक परंपराओं
              को आगे बढ़ाना और आने वाली
              पीढ़ियों को उनसे जोड़ना।
            </p>

          </div>


          <div className="purpose-card">

            <div className="purpose-icon">
              🤝
            </div>

            <h3>
              समाज सेवा
            </h3>

            <p>
              सेवा, सहयोग और परोपकार की भावना
              को बढ़ावा देना।
            </p>

          </div>


          <div className="purpose-card">

            <div className="purpose-icon">
              🪔
            </div>

            <h3>
              धार्मिक आयोजन
            </h3>

            <p>
              विभिन्न धार्मिक पर्वों और
              आध्यात्मिक कार्यक्रमों का आयोजन
              करना।
            </p>

          </div>

        </div>

      </section>


      {/* ================= FEATURES ================= */}

      <section className="features-section">

        <div className="features-heading">

          <span className="section-label">
            ✨ मंदिर की खासियत
          </span>

          <h2>
            मंदिर की <strong>विशेषताएँ</strong>
          </h2>

        </div>


        <div className="features-wrapper">

          <div className="features-image">

            <img
              src={mandirSpecial}
              alt="मंदिर की विशेषताएँ"
            />

          </div>


          <div className="features-list">

            <div className="feature-item">

              <span>🪷</span>

              <div>
                <h3>
                  श्री राधा-कृष्ण के दर्शन
                </h3>

                <p>
                  भक्तों के लिए श्रद्धा और
                  भक्ति के साथ दर्शन की व्यवस्था।
                </p>
              </div>

            </div>


            <div className="feature-item">

              <span>🪔</span>

              <div>
                <h3>
                  दैनिक पूजा एवं आरती
                </h3>

                <p>
                  नियमित पूजा एवं आरती के
                  माध्यम से भक्तिमय वातावरण।
                </p>
              </div>

            </div>


            <div className="feature-item">

              <span>🎵</span>

              <div>
                <h3>
                  भजन एवं कीर्तन
                </h3>

                <p>
                  धार्मिक अवसरों पर भजन,
                  कीर्तन और आध्यात्मिक कार्यक्रम।
                </p>
              </div>

            </div>


            <div className="feature-item">

              <span>🎉</span>

              <div>
                <h3>
                  प्रमुख धार्मिक उत्सव
                </h3>

                <p>
                  जन्माष्टमी, होली, नवरात्रि,
                  गोवर्धन पूजा, हनुमान जयंती
                  एवं महाशिवरात्रि जैसे आयोजन।
                </p>
              </div>

            </div>


            <div className="feature-item">

              <span>🍛</span>

              <div>
                <h3>
                  प्रसाद एवं भंडारा
                </h3>

                <p>
                  विशेष अवसरों पर भक्तों के लिए
                  प्रसाद एवं भंडारे की व्यवस्था।
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= MESSAGE ================= */}

      <section className="about-message">

        <div className="message-symbol">
          ॐ
        </div>

        <h2>
          भक्ति से जुड़ें, सेवा से जुड़ें
        </h2>

        <p>
          श्री राधा कृष्ण गोकुल मंदिर में
          आपका हार्दिक स्वागत है।
        </p>

        <span>
          राधे राधे 🙏
        </span>

      </section>

    </main>
  );
}

export default About;