import "./Events.css";
import mahashivratri from "../assets/fastival/mahashivratri.jpeg";
import bhandara from "../assets/fastival/bhandara.jpeg";
import gobardhan from "../assets/fastival/gobardhan.jpeg";
import hanumanJayanti from "../assets/fastival/hanuman jayanti.jpeg";
import holi from "../assets/fastival/holi.jpeg";
import navratraJyoti from "../assets/fastival/navratra jyoti.jpeg";
import janamastmi from "../assets/fastival/janamastmi.jpeg";

function Events() {
  return (
    <main className="events-page">

      {/* HERO */}
      <section className="events-hero">
        <div className="events-overlay"></div>

        <div className="events-hero-content">
          <span>🪔 राधे राधे 🪔</span>

          <h1>धार्मिक उत्सव एवं कार्यक्रम</h1>

          <p>
            भक्ति, प्रेम और आस्था के साथ
            हमारे पावन उत्सवों में पधारें।
          </p>
        </div>
      </section>


      {/* TITLE */}
      <section className="events-heading">

        <span>🙏 हमारे प्रमुख उत्सव</span>

        <h2>
          भक्ति के <strong>रंग</strong>,
          उत्सवों के <strong>संग</strong>
        </h2>

        <p>
          श्री राधा कृष्ण गोकुल मंदिर में वर्षभर
          अनेक धार्मिक एवं सांस्कृतिक कार्यक्रम
          आयोजित किए जाते हैं।
        </p>

      </section>


      {/* FESTIVAL CARDS */}
      <section className="festival-section">

        {/* JANMASHTAMI */}
        <div className="festival-card">

          <div className="festival-image">
            <img
              src={janamastmi}
              alt="श्री कृष्ण जन्माष्टमी"
            />

            <div className="festival-badge">
              🦚 जन्माष्टमी
            </div>
          </div>

          <div className="festival-content">

            <span>🪷 श्री कृष्ण जन्मोत्सव</span>

            <h3>
              श्री कृष्ण जन्माष्टमी
            </h3>

            <p>
              भगवान श्री कृष्ण के जन्मोत्सव के
              पावन अवसर पर मंदिर में विशेष पूजा,
              भजन, कीर्तन एवं सुंदर झांकियों
              का आयोजन किया जाता है।
            </p>

            <button>
              कार्यक्रम देखें →
            </button>

          </div>

        </div>
        <div className="festival-card">

  <div className="festival-image">
    <img
      src={hanumanJayanti}
      alt="हनुमान जयंती"
    />

    <div className="festival-badge">
      🚩 हनुमान जयंती
    </div>
  </div>

  <div className="festival-content">

    <span>🚩 श्री हनुमान जन्मोत्सव</span>

    <h3>
      हनुमान जयंती
    </h3>

    <p>
      हनुमान जयंती के पावन अवसर पर
      मंदिर में विशेष पूजा, सुंदरकांड,
      भजन-कीर्तन एवं आरती का आयोजन
      किया जाता है।
    </p>

    <button>
      कार्यक्रम देखें →
    </button>

  </div>

</div>


<div className="festival-card">

  <div className="festival-image">
    <img
      src={gobardhan}
      alt="गोवर्धन पूजा"
    />

    <div className="festival-badge">
      🦚 गोवर्धन पूजा
    </div>
  </div>

  <div className="festival-content">

    <span>🪷 श्री कृष्ण भक्ति उत्सव</span>

    <h3>
      गोवर्धन पूजा
    </h3>

    <p>
      गोवर्धन पूजा के अवसर पर भगवान श्री
      कृष्ण की विशेष पूजा एवं गोवर्धन महाराज
      की आराधना की जाती है।
    </p>

    <button>
      कार्यक्रम देखें →
    </button>

  </div>

</div>



<div className="festival-card">

  <div className="festival-image">
    <img
      src={bhandara}
      alt="भंडारा"
    />

    <div className="festival-badge">
      🍛 विशाल भंडारा
    </div>
  </div>

  <div className="festival-content">

    <span>🙏 सेवा एवं प्रसाद</span>

    <h3>
      विशाल भंडारा
    </h3>

    <p>
      मंदिर में विशेष धार्मिक अवसरों पर
      भक्तों के लिए भंडारे एवं प्रसाद वितरण
      का आयोजन किया जाता है।
    </p>

    <button>
      कार्यक्रम देखें →
    </button>

  </div>

</div>


{/* navratea  */}


<div className="festival-card">

  <div className="festival-image">
    <img
      src={navratraJyoti}
      alt="नवरात्रि ज्योति"
    />

    <div className="festival-badge">
      🪔 नवरात्रि ज्योति
    </div>
  </div>

  <div className="festival-content">

    <span>🌺 माँ भगवती की आराधना</span>

    <h3>
      नवरात्रि ज्योति
    </h3>

    <p>
      नवरात्रि के पावन दिनों में मंदिर में
      अखंड ज्योति, माता की पूजा, भजन,
      कीर्तन एवं विशेष आरती का आयोजन
      किया जाता है।
    </p>

    <button>
      कार्यक्रम देखें →
    </button>

  </div>

</div>




        {/* HOLI */}
        <div className="festival-card">

          <div className="festival-image">

            <img
              src={holi}
              alt="राधा कृष्ण होली"
            />

            <div className="festival-badge">
              🌸 होली महोत्सव
            </div>

          </div>

          <div className="festival-content">

            <span>🌸 राधा-कृष्ण प्रेमोत्सव</span>

            <h3>
              होली महोत्सव
            </h3>

            <p>
              राधा-कृष्ण की भक्ति और प्रेम के
              रंगों के साथ होली महोत्सव मनाया
              जाता है। भजन, कीर्तन एवं
              रंगोत्सव विशेष आकर्षण होते हैं।
            </p>

            <button>
              कार्यक्रम देखें →
            </button>

          </div>

        </div>

      </section>


      {/* MAIN EVENT - MAHASHIVRATRI */}
      <section className="mahadev-event">

        <div className="mahadev-photo">

          <img
            src={mahashivratri}
            alt="महाशिवरात्रि"
          />

          <div className="mahadev-photo-overlay"></div>

          <div className="om">
            ॐ
          </div>

          <div className="main-badge">
            🔱 मुख्य आयोजन
          </div>

        </div>


        <div className="mahadev-content">

          <span className="mahadev-small">
            🔱 भगवान महादेव का पावन पर्व
          </span>

          <h2>
            महाशिवरात्रि
          </h2>

          <h4>
            हर हर महादेव 🙏
          </h4>

          <p>
            महाशिवरात्रि के पावन अवसर पर
            मंदिर में भगवान शिव की विशेष पूजा,
            अभिषेक, भजन, कीर्तन एवं आरती का
            आयोजन किया जाता है।
          </p>


          <div className="mahadev-info">

            <div className="mahadev-box">
              <span>🔱</span>
              <h5>विशेष पूजा</h5>
              <p>
                भगवान शिव का पूजन एवं अभिषेक
              </p>
            </div>

            <div className="mahadev-box">
              <span>🪔</span>
              <h5>विशेष आरती</h5>
              <p>
                भक्तों के साथ भव्य आरती
              </p>
            </div>

            <div className="mahadev-box">
              <span>🙏</span>
              <h5>भक्तों का स्वागत</h5>
              <p>
                सभी श्रद्धालु सादर आमंत्रित
              </p>
            </div>

          </div>


          <div className="event-timing">

            <span>🕐</span>

            <div>
              <strong>
                कार्यक्रम का समय
              </strong>

              <p>
                समय एवं कार्यक्रम की जानकारी
                मंदिर द्वारा घोषित की जाएगी।
              </p>
            </div>

          </div>


          <button className="mahadev-button">
            🔱 महाशिवरात्रि में पधारें
          </button>

        </div>

      </section>


      {/* BOTTOM */}
      <section className="events-bottom">

        <div>
          🪷
        </div>

        <h2>
          आइए, प्रभु के उत्सवों में
          परिवार सहित पधारें
        </h2>

        <p>
          भक्ति और श्रद्धा के साथ मंदिर के
          सभी पावन कार्यक्रमों का हिस्सा बनें।
        </p>

        <span>
          राधे राधे 🙏
        </span>

      </section>

    </main>
  );
}

export default Events;