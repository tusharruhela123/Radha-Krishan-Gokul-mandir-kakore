import { useState } from "react";
import QRcode from "../assets/prashad/QR code.jpeg";
import temple from "../assets/temple.jpg";
import "./Donation.css";

function Donation() {
  const [amount, setAmount] = useState("");
  const [selectedAmount, setSelectedAmount] = useState(null);

  const amounts = [101, 251, 501, 1100, 2100, 5100];

  const sevaOptions = [
    {
      icon: "🪔",
      title: "दीप सेवा",
      text: "मंदिर में दीप प्रज्वलित करने के लिए सहयोग।",
    },
    {
      icon: "🌺",
      title: "पुष्प सेवा",
      text: "भगवान के श्रृंगार एवं पुष्प सेवा में सहयोग।",
    },
    {
      icon: "🍚",
      title: "भंडारा सेवा",
      text: "भक्तों के लिए प्रसाद एवं भोजन व्यवस्था में सहयोग।",
    },
    {
      icon: "🛕",
      title: "मंदिर सेवा",
      text: "मंदिर की दैनिक व्यवस्था एवं सेवा कार्यों में सहयोग।",
    },
  ];

  const handleAmount = (value) => {
    setSelectedAmount(value);
    setAmount(value);
  };

  return (
    <main className="donation-page">

      {/* ================= HERO ================= */}

      <section className="donation-hero">

        <div className="donation-hero-overlay"></div>

        <div className="donation-hero-content">

          <span>🪷 राधे राधे 🪷</span>

          <h1>
            सेवा एवं दान
          </h1>

          <p>
            आपकी श्रद्धा और सहयोग मंदिर की
            सेवा एवं धार्मिक कार्यों में सहायक है।
          </p>

          <a
            href="#donate"
            className="hero-donate-btn"
          >
            🙏 दान करें
          </a>

        </div>

      </section>


      {/* ================= INTRO ================= */}

      <section className="donation-intro">

        <div className="donation-intro-image">

          <img
            src={temple}
            alt="मंदिर सेवा"
          />

        </div>

        <div className="donation-intro-content">

          <span>
            🙏 आपकी सेवा
          </span>

          <h2>
            छोटी सी सेवा,
            <strong> बड़ा योगदान</strong>
          </h2>

          <p>
            श्री राधा कृष्ण गोकुल मंदिर में
            आपकी श्रद्धा एवं सहयोग का स्वागत है।
          </p>

          <p>
            आपके सहयोग से मंदिर की दैनिक
            सेवा, धार्मिक कार्यक्रम, पूजा-पाठ,
            प्रसाद एवं भक्तों की सेवा जैसे
            कार्यों में सहायता मिल सकती है।
          </p>

          <div className="donation-quote">
            🪔 सेवा ही सबसे सुंदर भक्ति है।
          </div>

        </div>

      </section>


      {/* ================= DONATION ================= */}

      <section
        className="donation-box-section"
        id="donate"
      >

        <div className="donation-heading">

          <span>🪷 दान सेवा</span>

          <h2>
            अपनी श्रद्धा के अनुसार
            <strong> सहयोग करें</strong>
          </h2>

          <p>
            नीचे अपनी इच्छानुसार राशि चुनें।
          </p>

        </div>


        <div className="donation-box">

          {/* AMOUNT */}

          <div className="amount-section">

            <h3>
              दान राशि चुनें
            </h3>

            <div className="amount-grid">

              {amounts.map((value) => (

                <button
                  key={value}
                  className={
                    selectedAmount === value
                      ? "amount-btn selected"
                      : "amount-btn"
                  }
                  onClick={() =>
                    handleAmount(value)
                  }
                >
                  ₹{value}
                </button>

              ))}

            </div>


            <label>
              अपनी राशि दर्ज करें
            </label>

            <div className="custom-amount">

              <span>₹</span>

              <input
                type="number"
                placeholder="राशि दर्ज करें"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setSelectedAmount(null);
                }}
              />

            </div>

          </div>


          {/* PAYMENT */}

          <div className="payment-section">

            <h3>
              UPI द्वारा दान करें
            </h3>

            <div className="qr-box">

              <img
                src={QRcode}
                alt="Donation QR Code"
              />

            </div>

            <p>
              QR Code को स्कैन करके
              भुगतान करें।
            </p>

            <div className="upi-id">
              UPI ID: <strong>yourmandir@upi</strong>
            </div>

            <button className="upi-button">
              📱 UPI से दान करें
            </button>

          </div>

        </div>

      </section>


      {/* ================= SEVA ================= */}

      <section className="seva-section">

        <div className="section-title">

          <span>🌺 सेवा के प्रकार</span>

          <h2>
            आप किस <strong>सेवा</strong> में
            सहयोग करना चाहते हैं?
          </h2>

          <p>
            अपनी श्रद्धा के अनुसार किसी भी
            सेवा में सहयोग कर सकते हैं।
          </p>

        </div>


        <div className="seva-grid">

          {sevaOptions.map((seva, index) => (

            <div
              className="seva-card"
              key={index}
            >

              <div className="seva-icon">
                {seva.icon}
              </div>

              <h3>
                {seva.title}
              </h3>

              <p>
                {seva.text}
              </p>

              <button>
                सेवा चुनें →
              </button>

            </div>

          ))}

        </div>

      </section>


      {/* ================= BANK DETAILS ================= */}

      <section className="bank-section">

        <div className="bank-content">

          <span>
            🏦 बैंक द्वारा सहयोग
          </span>

          <h2>
            बैंक विवरण
          </h2>

          <p>
            यदि आप बैंक ट्रांसफर के माध्यम से
            सहयोग करना चाहते हैं, तो नीचे
            दिए गए विवरण का उपयोग करें।
          </p>

          <div className="bank-details">

            <div>
              <span>खाता नाम</span>
              <strong>
                श्री राधा कृष्ण गोकुल मंदिर
              </strong>
            </div>

            <div>
              <span>बैंक का नाम</span>
              <strong>
                YOUR BANK NAME
              </strong>
            </div>

            <div>
              <span>खाता संख्या</span>
              <strong>
                XXXX XXXX XXXX
              </strong>
            </div>

            <div>
              <span>IFSC Code</span>
              <strong>
                XXXXX0000000
              </strong>
            </div>

          </div>

        </div>

        <div className="bank-icon">
          🏦
        </div>

      </section>


      {/* ================= TRANSPARENCY ================= */}

      <section className="trust-section">

        <div className="trust-icon">
          🤝
        </div>

        <h2>
          आपके सहयोग के लिए
          <strong> धन्यवाद</strong>
        </h2>

        <p>
          मंदिर में प्राप्त सहयोग का उपयोग
          मंदिर की सेवा, धार्मिक गतिविधियों
          एवं भक्तों की सुविधा से जुड़े कार्यों
          के लिए किया जा सकता है।
        </p>

        <div className="trust-message">
          🪷 आपका विश्वास हमारे लिए अमूल्य है।
        </div>

      </section>


      {/* ================= END ================= */}

      <section className="donation-end">

        <div>
          🪷
        </div>

        <h2>
          सेवा करें • सहयोग करें • आशीर्वाद पाएँ
        </h2>

        <p>
          श्री राधा कृष्ण गोकुल मंदिर
          ककोड़, बुलंदशहर
        </p>

        <span>
          राधे राधे 🙏
        </span>

      </section>

    </main>
  );
}

export default Donation;