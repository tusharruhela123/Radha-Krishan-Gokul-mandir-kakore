import "./Aarti.css";
import mangalAarti from "../assets/aarti/mangal aarthi.jpg";
import rajbhogAarti from "../assets/aarti/rajbhog  aarti.jpeg";
import sandhyaAarti from "../assets/aarti/sandhya aarti.jpeg";
import shyanAarti from "../assets/aarti/shyan aarti.jpeg";
import mondayAarti from "../assets/aarti/monday aarti.jpeg";

function Aarti() {
  const aartiList = [
    {
      time: "05:00 AM",
      title: "मंगल आरती",
      image: mangalAarti,
      description: "प्रातःकाल भगवान के मंगल दर्शन एवं आरती।",
    },
    {
      time: "12:00 PM",
      title: "राजभोग आरती",
      image: rajbhogAarti,
      description: "राजभोग के समय विशेष आरती एवं भोग।",
    },
    {
      time: "07:00 PM",
      title: "संध्या आरती",
      image: sandhyaAarti,
      description: "संध्या समय दीप एवं आरती के साथ भगवान के दर्शन।",
    },
    {
      time: "09:00 PM",
      title: "शयन आरती",
      image: shyanAarti,
      description: "रात्रि में शयन आरती एवं भगवान के विशेष दर्शन।",
    },
  ];

  return (
    <main className="aarti-page">

      {/* Hero */}
      <section className="aarti-hero">
        <div className="aarti-overlay"></div>

        <div className="aarti-hero-content">
          <span>🪔 राधे राधे 🪔</span>

          <h1>आरती एवं पूजा</h1>

          <p>
            भक्ति, प्रेम और श्रद्धा के साथ
            प्रभु के पावन दर्शन करें
          </p>
        </div>
      </section>


      {/* Daily Aarti */}
      <section className="daily-aarti">

        <div className="section-title">
          <span>🙏 दैनिक आरती</span>
          <h2>आरती का समय</h2>

          <p>
            प्रतिदिन होने वाली आरती एवं पूजा का
            समय नीचे दिया गया है।
          </p>
        </div>


        <div className="aarti-grid">

          {aartiList.map((aarti, index) => (

            <div
              className="aarti-card"
              key={index}
            >

              <div className="aarti-image">
                <img
                  src={aarti.image}
                  alt={aarti.title}
                />

                <div className="aarti-time">
                  {aarti.time}
                </div>
              </div>

              <div className="aarti-content">

                <h3>
                  {aarti.title}
                </h3>

                <p>
                  {aarti.description}
                </p>

                <button>
                  अधिक जानकारी →
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* Mahakal Special Aarti */}
      <section className="mahakal-section">

        <div className="mahakal-image">
          <img
            src={mondayAarti}
            alt="महाकाल विशेष आरती"
          />
        </div>


        <div className="mahakal-content">

          <span className="special-tag">
            🔱 विशेष आरती
          </span>

          <h2>
            सोमवार की विशेष
            <span>महाकाल आरती</span>
          </h2>

          <p>
            प्रत्येक सोमवार को भगवान महाकाल की
            विशेष पूजा एवं आरती श्रद्धा और भक्ति
            के साथ आयोजित की जाती है।
          </p>


          <div className="mahakal-details">

            <div>
              <span>📅</span>
              <strong>दिन</strong>
              <p>प्रत्येक सोमवार</p>
            </div>

            <div>
              <span>🕐</span>
              <strong>समय</strong>
              <p>यहाँ वास्तविक समय डालें</p>
            </div>

            <div>
              <span>📍</span>
              <strong>स्थान</strong>
              <p>मंदिर परिसर</p>
            </div>

          </div>


          <button className="mahakal-btn">
            🙏 आरती में पधारें
          </button>

        </div>

      </section>


      {/* Devotional Message */}
      <section className="aarti-message">

        <div className="message-icon">
          🪷
        </div>

        <h2>
          आरती में आपका स्वागत है
        </h2>

        <p>
          आइए, दीपों की ज्योति और भक्ति के भाव
          के साथ प्रभु के चरणों में अपनी श्रद्धा
          अर्पित करें।
        </p>

        <span>
          राधे राधे 🙏
        </span>

      </section>

    </main>
  );
}

export default Aarti;