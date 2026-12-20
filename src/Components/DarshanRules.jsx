import "./DarshanRules.css";

import mandir from "../assets/mandir.jpeg";
import mangalAarthi from "../assets/Aarti/monday aarti.jpeg";

function DarshanRules() {
  const rules = [
    {
      icon: "🙏",
      title: "श्रद्धा एवं शांति बनाए रखें",
      text: "मंदिर परिसर में शांतिपूर्ण एवं भक्तिमय वातावरण बनाए रखें और अन्य श्रद्धालुओं का सम्मान करें।",
    },
    {
      icon: "🛕",
      title: "दर्शन की व्यवस्था",
      text: "दर्शन के लिए निर्धारित मार्ग एवं कतार का पालन करें। बिना धक्का-मुक्की के अपनी बारी की प्रतीक्षा करें।",
    },
    {
      icon: "👣",
      title: "स्वच्छता का ध्यान रखें",
      text: "मंदिर परिसर को स्वच्छ रखें। कूड़ा-कचरा निर्धारित स्थान पर ही डालें।",
    },
    {
      icon: "📵",
      title: "मोबाइल का सीमित उपयोग",
      text: "दर्शन एवं आरती के समय मोबाइल को साइलेंट रखें और आवश्यकता के अनुसार ही उपयोग करें।",
    },
    {
      icon: "📸",
      title: "फोटोग्राफी",
      text: "जहाँ फोटोग्राफी की अनुमति हो, वहीं फोटो लें। पूजा एवं आरती में व्यवधान न डालें।",
    },
    {
      icon: "👨‍👩‍👧",
      title: "बच्चों का ध्यान रखें",
      text: "मंदिर में आने वाले बच्चों पर अभिभावक विशेष ध्यान रखें और उन्हें मंदिर के नियमों की जानकारी दें।",
    },
    {
      icon: "👴",
      title: "बुजुर्गों का सम्मान",
      text: "बुजुर्गों, दिव्यांग श्रद्धालुओं एवं जरूरतमंद भक्तों को दर्शन में सहयोग प्रदान करें।",
    },
    {
      icon: "🌺",
      title: "पूजा सामग्री",
      text: "पूजा एवं प्रसाद के लिए मंदिर की निर्धारित व्यवस्था और निर्देशों का पालन करें।",
    },
    {
      icon: "🚫",
      title: "अनुशासन बनाए रखें",
      text: "मंदिर परिसर में किसी भी प्रकार का ऐसा व्यवहार न करें जिससे अन्य श्रद्धालुओं को परेशानी हो।",
    },
  ];

  return (
    <main className="rules-page">

      {/* ================= HERO ================= */}

      <section className="rules-hero">

        <div className="rules-overlay"></div>

        <div className="rules-hero-content">

          <span>🪷 राधे राधे 🪷</span>

          <h1>
            दर्शन के नियम
          </h1>

          <p>
            श्रद्धा, अनुशासन और सेवा के साथ
            प्रभु के पावन दर्शन करें।
          </p>

        </div>

      </section>


      {/* ================= INTRO ================= */}

      <section className="rules-intro">

        <div className="rules-intro-image">

          <img
            src={mandir}
            alt="मंदिर दर्शन"
          />

        </div>

        <div className="rules-intro-content">

          <span className="rules-label">
            🙏 भक्तों के लिए आवश्यक जानकारी
          </span>

          <h2 >
            प्रभु के दर्शन
            <br />
            <strong className="gap">भक्ति और अनुशासन के साथ</strong>
          </h2>

          <p>
            श्री राधा कृष्ण गोकुल मंदिर में
            आने वाले सभी श्रद्धालुओं का
            हार्दिक स्वागत है।
          </p>

          <p>
            सभी भक्तों से अनुरोध है कि मंदिर
            की पवित्रता, शांति एवं अनुशासन
            बनाए रखने में सहयोग करें।
          </p>

          <div className="rules-note">
            🪔 आपका छोटा सा सहयोग सभी
            भक्तों के लिए सुंदर दर्शन का
            अनुभव बना सकता है।
          </div>

        </div>

      </section>


      {/* ================= RULES ================= */}

      <section className="rules-list-section">

        <div className="rules-heading">

          <span>🛕 मंदिर मर्यादा</span>

          <h2>
            दर्शन के <strong>प्रमुख नियम</strong>
          </h2>

          <p>
            मंदिर परिसर में कृपया निम्नलिखित
            नियमों का पालन करें।
          </p>

        </div>


        <div className="rules-grid">

          {rules.map((rule, index) => (

            <div
              className="rule-card"
              key={index}
            >

              <div className="rule-number">
                {String(index + 1).padStart(2, "0")}
              </div>

              <div className="rule-icon">
                {rule.icon}
              </div>

              <div className="rule-content">

                <h3>
                  {rule.title}
                </h3>

                <p>
                  {rule.text}
                </p>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* ================= BEFORE DARSHAN ================= */}

      <section className="before-darshan">

        <div className="before-heading">

          <span>🪷 दर्शन से पहले</span>

          <h2>
            मंदिर आने से पहले
            <strong> ध्यान रखें</strong>
          </h2>

        </div>


        <div className="before-grid">

          <div className="before-card">

            <div>👕</div>

            <h3>
              शालीन वस्त्र
            </h3>

            <p>
              मंदिर की गरिमा के अनुरूप
              साफ-सुथरे एवं शालीन वस्त्र
              पहनकर आएँ।
            </p>

          </div>


          <div className="before-card">

            <div>🧹</div>

            <h3>
              स्वच्छता
            </h3>

            <p>
              मंदिर परिसर में स्वच्छता
              बनाए रखने में सहयोग करें।
            </p>

          </div>


          <div className="before-card">

            <div>🙏</div>

            <h3>
              सकारात्मक भाव
            </h3>

            <p>
              प्रभु के दर्शन श्रद्धा,
              प्रेम और सकारात्मक भाव
              के साथ करें।
            </p>

          </div>


          <div className="before-card">

            <div>⏰</div>

            <h3>
              समय का ध्यान
            </h3>

            <p>
              दर्शन एवं आरती के निर्धारित
              समय का ध्यान रखें।
            </p>

          </div>

        </div>

      </section>


      {/* ================= AARTI ================= */}

      <section className="aarti-rules">

        <div className="aarti-rules-image">

          <img
            src={mangalAarthi}
            alt="आरती"
          />

        </div>


        <div className="aarti-rules-content">

          <span>
            🪔 आरती के समय
          </span>

          <h2>
            आरती में
            <strong> अनुशासन</strong>
          </h2>

          <ul>

            <li>
              🙏 आरती के समय शांतिपूर्वक
              खड़े रहें।
            </li>

            <li>
              🪔 आरती की व्यवस्था में
              व्यवधान न डालें।
            </li>

            <li>
              📵 मोबाइल को साइलेंट रखें।
            </li>

            <li>
              🚶 आरती समाप्त होने के बाद
              व्यवस्थित रूप से आगे बढ़ें।
            </li>

          </ul>

        </div>

      </section>


      {/* ================= IMPORTANT ================= */}

      <section className="important-rules">

        <div className="important-icon">
          ⚠️
        </div>

        <h2>
          महत्वपूर्ण सूचना
        </h2>

        <p>
          मंदिर प्रबंधन द्वारा समय-समय पर
          भक्तों की सुविधा, सुरक्षा एवं
          धार्मिक व्यवस्था के अनुसार नियमों
          में आवश्यक परिवर्तन किए जा सकते हैं।
        </p>

        <p>
          सभी श्रद्धालुओं से निवेदन है कि
          मंदिर सेवकों एवं प्रबंधन के निर्देशों
          का सम्मानपूर्वक पालन करें।
        </p>

      </section>


      {/* ================= END MESSAGE ================= */}

      <section className="rules-end">

        <div className="om-symbol">
          ॐ
        </div>

        <h2>
          श्रद्धा रखें • शांति रखें • सेवा करें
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

export default DarshanRules;