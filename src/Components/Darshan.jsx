import "./Darshan.css";
import mandirImage from "../assets/mandir.jpeg";
import mata1 from "../assets/all darshan/mata 1.jpeg";
import mata2 from "../assets/all darshan/mata 2.jpeg";
import mata3 from "../assets/all darshan/mata 3.jpeg";
import mata4 from "../assets/all darshan/mata 4.jpeg";
import mata5 from "../assets/all darshan/mata 5.jpeg";
import mata6 from "../assets/all darshan/mata 6.jpeg";
import mata7 from "../assets/all darshan/mata 7.jpeg";
import mata8 from "../assets/all darshan/mata 8.jpeg";
import mata9 from "../assets/all darshan/mata 9.jpeg";
import shanidev from "../assets/all darshan/shani-dev.jpeg";
import mandirPortion1 from "../assets/all darshan/mandirPortion1.jpeg";
import mandirPortion2 from "../assets/all darshan/mandirPortion2.jpeg";
import mandirPortion3 from "../assets/all darshan/mandirPortion3.jpeg";
import mandirPortion4 from "../assets/all darshan/mandirPortion4.jpeg";
import radhakrishan from "../assets/all darshan/radhakrishan.jpeg";
import ramdarbar from "../assets/all darshan/ramdarbar.jpeg";
import mahakal from "../assets/all darshan/mahakal.jpeg";
import panchmukhiHanuman from "../assets/all darshan/panchmukhiHanuman.jpeg";
import bakabihari from "../assets/all darshan/bakabihari.jpeg";
import matadurga from "../assets/all darshan/matadurga.jpeg";



function Darshan() {
  return (
    <main className="darshan-page">

      {/* ================= HERO ================= */}

      <section className="darshan-hero">

        <div className="darshan-hero-overlay"></div>

        <div className="darshan-hero-content">

          <span>🪷 राधे राधे 🪷</span>

          <h1>दिव्य दर्शन</h1>

          <p>
            श्री राधा कृष्ण गोकुल मंदिर के
            पावन दर्शन का अनुभव करें।
          </p>

        </div>

      </section>


      {/* ================= MAIN TEMPLE ================= */}

      <section className="main-darshan">

        <div className="main-darshan-image">

          <img
            src={mandirImage}
            alt="श्री राधा कृष्ण गोकुल मंदिर"
          />

          <div className="image-caption">
            🛕 श्री राधा कृष्ण गोकुल मंदिर
          </div>

        </div>


        <div className="main-darshan-content">

          <span className="darshan-label">
            🛕 मंदिर दर्शन
          </span>

          <h2>
            प्रभु के पावन
            <strong> दर्शन</strong>
          </h2>

          <p>
            श्री राधा कृष्ण गोकुल मंदिर में
            भक्तों का हार्दिक स्वागत है। मंदिर
            का शांत एवं भक्तिमय वातावरण
            श्रद्धालुओं को आध्यात्मिक शांति
            का अनुभव कराता है।
          </p>

          <p>
            यहाँ भक्त भगवान के दर्शन,
            पूजा एवं आरती में सम्मिलित होकर
            अपनी श्रद्धा अर्पित करते हैं।
          </p>

          <div className="darshan-timing">
            🕐 <strong>दर्शन समय:</strong>
            सुबह 5:00 बजे से रात 9:00 बजे तक
          </div>

        </div>

      </section>


      {/* ================= TEMPLE PORTIONS ================= */}

      <section className="temple-portions">

        <div className="section-heading">

          <span>🛕 मंदिर की झलक</span>

          <h2>
            मंदिर के <strong>प्रमुख भाग</strong>
          </h2>

          <p>
            मंदिर के विभिन्न पावन स्थलों की
            झलक यहाँ देखें।
          </p>

        </div>


        <div className="portions-grid">

          <div className="portion-card">
            <img
              src={mandirPortion1}
              alt="मंदिर का भाग 1"
            />

            <div>
              <span>01</span>
              <h3>मुख्य प्रवेश द्वार</h3>
              <p>
                मंदिर का सुंदर एवं भक्तिमय
                प्रवेश द्वार।
              </p>
            </div>
          </div>


          <div className="portion-card">
            <img
            src={mandirPortion2}
              alt="मंदिर का भाग 2"
            />

            <div>
              <span>02</span>
              <h3>मुख्य मंदिर परिसर</h3>
              <p>
                जहाँ भक्त श्रद्धा के साथ
                प्रभु के दर्शन करते हैं।
              </p>
            </div>
          </div>


          <div className="portion-card">
            <img
              src={mandirPortion3}
              alt="मंदिर का भाग 3"
            />

            <div>
              <span>03</span>
              <h3>पूजा स्थल</h3>
              <p>
                पूजा और धार्मिक अनुष्ठानों
                का पावन स्थान।
              </p>
            </div>
          </div>


          <div className="portion-card">
            <img
              src={mandirPortion4}
              alt="मंदिर का भाग 4"
            />

            <div>
              <span>04</span>
              <h3>आरती स्थल</h3>
              <p>
                भक्तिमय आरती और प्रार्थना
                का पावन स्थान।
              </p>
            </div>
          </div>

        </div>

      </section>


      {/* ================= RADHA KRISHNA ================= */}

      <section className="radha-krishna">

        <div className="rk-image">

          <img
            src={radhakrishan}
            alt="राधा कृष्ण"
          />

          {/* <div className="rk-glow">
            🪷
          </div> */}

        </div>


        <div className="rk-content">

          <span>🦚 दिव्य दर्शन</span>

          <h2>
            श्री राधा
            <br />
            कृष्ण
          </h2>

          <h3>
            राधे राधे 🙏
          </h3>

          <p>
            श्री राधा-कृष्ण प्रेम, भक्ति और
            करुणा के दिव्य स्वरूप हैं। उनके
            पावन दर्शन भक्तों के मन में
            श्रद्धा और शांति का भाव उत्पन्न
            करते हैं।
          </p>

          <div className="rk-message">
            🪷 प्रेम ही भक्ति है, भक्ति ही प्रभु
            तक पहुँचने का मार्ग है।
          </div>

        </div>

      </section>


      {/* ================= RAM + MAHAKAL ================= */}

      <section className="two-darshan">

        <div className="god-card">

          <div className="god-image">

            <img
              src={ramdarbar}
              alt="राम दरबार"
            />

          </div>

          <div className="god-content">

            <span>🏹 मर्यादा पुरुषोत्तम</span>

            <h2>राम दरबार</h2>

            <p>
              श्री राम, माता सीता, लक्ष्मण जी
              और भक्त हनुमान जी का दिव्य
              राम दरबार श्रद्धा और धर्म का
              प्रतीक है।
            </p>

          </div>

        </div>


        <div className="god-card mahakal-card">

          <div className="god-image">

            <img
              src={mahakal}
              alt="बाबा महाकाल"
            />

          </div>

          <div className="god-content">

            <span>🔱 हर हर महादेव</span>

            <h2>बाबा महाकाल</h2>

            <p>
              भगवान शिव के पावन स्वरूप बाबा
              महाकाल भक्तों को शक्ति, भक्ति
              और आध्यात्मिक शांति का आशीर्वाद
              प्रदान करते हैं।
            </p>

          </div>

        </div>

      </section>


      {/* ================= THREE DARSHAN ================= */}

      <section className="three-darshan">

        <div className="section-heading">

          <span>🙏 अन्य दिव्य दर्शन</span>

          <h2>
            प्रभु के <strong>पावन स्वरूप</strong>
          </h2>

        </div>


        <div className="three-grid">

          <div className="three-card">

            <img
              src={panchmukhiHanuman}
              alt="पंचमुखी हनुमान जी"
            />

            <div>
              <span>🚩</span>

              <h3>
                पंचमुखी हनुमान जी
              </h3>

              <p>
                शक्ति, साहस और भक्ति के
                प्रतीक पंचमुखी हनुमान जी।
              </p>
            </div>

          </div>


          <div className="three-card">

            <img
              src={bakabihari}
              alt="बाँके बिहारी जी"
            />

            <div>
              <span>🦚</span>

              <h3>
                बाँके बिहारी जी
              </h3>

              <p>
                श्री कृष्ण के मनमोहक स्वरूप
                बाँके बिहारी जी के दिव्य दर्शन।
              </p>
            </div>

          </div>


          <div className="three-card">

            <img
              src={matadurga}
              alt="माता दुर्गा"
            />

            <div>
              <span>🌺</span>

              <h3>
                माता दुर्गा
              </h3>

              <p>
                माँ दुर्गा शक्ति और
                मातृशक्ति का दिव्य स्वरूप हैं।
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* ================= NAV DURGA ================= */}

      <section className="nav-durga">

        <div className="section-heading">

          <span>🌺 नवरात्रि विशेष दर्शन</span>

          <h2>
            <strong>नवदुर्गा</strong> के पावन दर्शन
          </h2>

          <p>
            नवरात्रि के नौ पावन दिनों में
            पूजी जाने वाली माँ के नौ स्वरूप।
          </p>

        </div>


        <div className="nav-durga-grid">

          <div className="devi-card">
            <img
              src={mata1}
              alt="माँ शैलपुत्री"
            />
            <h3>माँ शैलपुत्री</h3>
            <p>नवदुर्गा का प्रथम स्वरूप।</p>
          </div>


          <div className="devi-card">
            <img
              src={mata2}
              alt="माँ ब्रह्मचारिणी"
            />
            <h3>माँ ब्रह्मचारिणी</h3>
            <p>तप और साधना का स्वरूप।</p>
          </div>


          <div className="devi-card">
            <img
              src={mata3}
              alt="माँ चंद्रघंटा"
            />
            <h3>माँ चंद्रघंटा</h3>
            <p>शक्ति और शौर्य का स्वरूप।</p>
          </div>


          <div className="devi-card">
            <img
              src={mata4}
              alt="माँ कूष्मांडा"
            />
            <h3>माँ कूष्मांडा</h3>
            <p>सृजन और ऊर्जा का स्वरूप।</p>
          </div>


          <div className="devi-card">
            <img
              src={mata5}
              alt="माँ स्कंदमाता"
            />
            <h3>माँ स्कंदमाता</h3>
            <p>ममता और करुणा का स्वरूप।</p>
          </div>


          <div className="devi-card">
            <img
              src={mata6}
              alt="माँ कात्यायनी"
            />
            <h3>माँ कात्यायनी</h3>
            <p>शक्ति और विजय का स्वरूप।</p>
          </div>


          <div className="devi-card">
            <img
              src={mata7}
              alt="माँ कालरात्रि"
            />
            <h3>माँ कालरात्रि</h3>
            <p>अधर्म के नाश का स्वरूप।</p>
          </div>


          <div className="devi-card">
            <img
              src={mata8}
              alt="माँ महागौरी"
            />
            <h3>माँ महागौरी</h3>
            <p>शांति और पवित्रता का स्वरूप।</p>
          </div>


          <div className="devi-card">
            <img
              src={mata9}
              alt="माँ सिद्धिदात्री"
            />
            <h3>माँ सिद्धिदात्री</h3>
            <p>सिद्धि और पूर्णता का स्वरूप।</p>
          </div>

        </div>

      </section>


      {/* ================= SHANI DEV ================= */}

      <section className="shani-darshan">

        <div className="shani-image">

          <img
            src={shanidev}
            alt="शनि देव महाराज"
          />

        </div>


        <div className="shani-content">

          <span>🕉️ विशेष दर्शन</span>

          <h2>
            शनि देव महाराज
          </h2>

          <p>
            शनि देव महाराज न्याय और कर्म के
            देवता माने जाते हैं। मंदिर में
            श्रद्धालु श्रद्धा के साथ शनि देव
            महाराज के दर्शन एवं प्रार्थना
            करते हैं।
          </p>

          <div className="shani-message">
            🙏 श्रद्धा और सद्भाव के साथ
            दर्शन करें।
          </div>

        </div>

      </section>


      {/* ================= END ================= */}

      <section className="darshan-end">

        <div>
          🪷
        </div>

        <h2>
          सभी देव स्वरूपों के
          पावन दर्शन का लाभ लें
        </h2>

        <p>
          श्रद्धा के साथ मंदिर पधारें और
          प्रभु का आशीर्वाद प्राप्त करें।
        </p>

        <span>
          राधे राधे 🙏
        </span>

      </section>

    </main>
  );
}

export default Darshan;