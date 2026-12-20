import "./Location.css";

function Location() {
  return (
    <main className="location-page">

      {/* Hero */}
      <section className="location-hero">

        <div className="location-overlay"></div>

        <div className="location-hero-content">

          <span>📍 राधे राधे</span>

          <h1>मंदिर का स्थान</h1>

          <p>
            श्री राधा कृष्ण गोकुल मंदिर में
            आपका हार्दिक स्वागत है।
          </p>

        </div>

      </section>


      {/* Location Content */}
      <section className="location-section">

        <div className="location-grid">

          {/* Address Card */}
          <div className="address-card">

            <div className="location-icon">
              📍
            </div>

            <span className="card-label">
              हमारा पता
            </span>

            <h2>
              श्री राधा कृष्ण
              <br />
              गोकुल मंदिर
            </h2>

            <p className="address">
              ककोड़, बुलंदशहर
              <br />
              उत्तर प्रदेश – 203203
              <br />
              भारत
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Radha+Krishna+Gokul+Mandir+Kakore+Bulandshahr+Uttar+Pradesh+203203"
              target="_blank"
              rel="noopener noreferrer"
              className="map-button"
            >
              📍 नक्शे पर स्थान देखें →
            </a>

          </div>


          {/* Information */}
          <div className="location-info">

            <div className="info-box">

              <div className="info-box-icon">
                🛕
              </div>

              <div>
                <h3>मंदिर</h3>

                <p>
                  श्री राधा कृष्ण गोकुल मंदिर
                </p>
              </div>

            </div>


            <div className="info-box">

              <div className="info-box-icon">
                📍
              </div>

              <div>
                <h3>स्थान</h3>

                <p>
                  ककोड़, बुलंदशहर,
                  उत्तर प्रदेश – 203203
                </p>
              </div>

            </div>


            <div className="info-box">

              <div className="info-box-icon">
                🕐
              </div>

              <div>
                <h3>दर्शन समय</h3>

                <p>
                  सुबह 5:00 बजे से
                  रात 9:00 बजे तक
                </p>
              </div>

            </div>


            <div className="info-box">

              <div className="info-box-icon">
                🙏
              </div>

              <div>
                <h3>भक्तों का स्वागत</h3>

                <p>
                  श्रद्धा एवं भक्ति के साथ
                  मंदिर में पधारें।
                </p>
              </div>

            </div>

          </div>

        </div>


        {/* Map */}
        <div className="map-section">

          <div className="map-heading">

            <span>🗺️ Location</span>

            <h2>
              मंदिर तक पहुँचें
            </h2>

            <p>
              नीचे दिए गए नक्शे की सहायता से
              मंदिर का स्थान देखें।
            </p>

          </div>


          <div className="map-container">

            <iframe
              title="Radha Krishna Gokul Mandir Location"
              src="https://www.google.com/maps?q=Kakore,Bulandshahr,Uttar+Pradesh+203203&output=embed"
              loading="lazy"
              allowFullScreen
            ></iframe>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Location;