import { useState } from "react";
import "./Gallery.css";
import temple from "../assets/gallary/temple.jpg";
import mandirPortion2 from "../assets/gallary/mandirPortion2.jpeg";
import mandirPortion1 from "../assets/gallary/mandirPortion1.jpeg";
import mandirPortion3 from "../assets/gallary/mandirPortion3.jpeg";
import radhakrishan from "../assets/gallary/radhakrishan.jpeg";
import radhakrishanmandir from "../assets/gallary/radha krishan mandir.jpeg";
import radha from "../assets/gallary/radha.jpg";
import sandhyaAarti from "../assets/Aarti/sandhya aarti.jpeg";
import mondayAarti from "../assets/Aarti/monday aarti.jpeg";
import mangalAarthi from "../assets/Aarti/mangal aarthi.jpg";

import mahashivratri from "../assets/fastival/mahashivratri.jpeg";
import bhandara from "../assets/fastival/bhandara.jpeg";
import gobardhan from "../assets/fastival/gobardhan.jpeg";
import hanumanJayanti from "../assets/fastival/hanuman jayanti.jpeg";
import holi from "../assets/fastival/holi.jpeg";
import navratraJyoti from "../assets/fastival/navratra jyoti.jpeg";
import janamastmi from "../assets/fastival/janamastmi.jpeg";
import panchmukhiHanuman from "../assets/gallary/panchmukhiHanuman.jpeg";
import matadurga from "../assets/gallary/matadurga.jpeg";
import ramdarbar from "../assets/gallary/ramdarbar.jpeg";
import shanidev from "../assets/gallary/shani-dev.jpeg";



function Gallery() {
  const [activeCategory, setActiveCategory] = useState("सभी");
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = [
    "सभी",
    "मंदिर",
    "राधा कृष्ण",
    "आरती",
    "उत्सव",
    "देवी-देवता",
  ];

  const images = [
    {
      src: temple,
      title: "मंदिर का सुंदर दृश्य",
      category: "मंदिर",
    },
    {
      src: mandirPortion2,
      title: "मंदिर परिसर",
      category: "मंदिर",
    },
    {
      src: mandirPortion1,
      title: "मंदिर का प्रवेश द्वार",
      category: "मंदिर",
    },
    {
      src: mandirPortion3,
      title: "मंदिर का आंतरिक दृश्य",
      category: "मंदिर",
    },

    {
      src: radhakrishan,
      title: "श्री राधा कृष्ण",
      category: "राधा कृष्ण",
    },
    {
      src: radhakrishanmandir,
      title: "राधा कृष्ण दिव्य दर्शन",
      category: "राधा कृष्ण",
    },
    {
      src: radha,
      title: "राधा रानी",
      category: "राधा कृष्ण",
    },

    {
      src: sandhyaAarti,
      title: "संध्या आरती",
      category: "आरती",
    },
    {
      src: mondayAarti,
      title: "प्रभु की आरती",
      category: "आरती",
    },
    {
      src: mangalAarthi,
      title: "भस्म आरती",
      category: "आरती",
    },

    {
      src: janamastmi,
      title: "जन्माष्टमी उत्सव",
      category: "उत्सव",
    },
    {
      src: holi,
      title: "होली उत्सव",
      category: "उत्सव",
    },
    {
      src: mahashivratri,
      title: "महाशिवरात्रि",
      category: "उत्सव",
    },
    {
      src: hanumanJayanti,
      title: "हनुमान जयंती",
      category: "उत्सव",
    },
    {
      src: bhandara,
      title: "भंडारा",
      category: "उत्सव",
    },
    {
      src: navratraJyoti,
      title: "नवरात्रि",
      category: "उत्सव",
    },

    {
      src: mondayAarti,
      title: "बाबा महाकाल",
      category: "देवी-देवता",
    },
    {
      src: panchmukhiHanuman,
      title: "पंचमुखी हनुमान जी",
      category: "देवी-देवता",
    },
    {
      src: matadurga,
      title: "माता दुर्गा",
      category: "देवी-देवता",
    },
    {
      src: ramdarbar,
      title: "राम दरबार",
      category: "देवी-देवता",
    },
    {
      src: shanidev,
      title: "शनि देव महाराज",
      category: "देवी-देवता",
    },
  ];

  const filteredImages =
    activeCategory === "सभी"
      ? images
      : images.filter(
          (image) => image.category === activeCategory
        );

  return (
    <main className="gallery-page">

      {/* HERO */}

      <section className="gallery-hero">

        <div className="gallery-overlay"></div>

        <div className="gallery-hero-content">

          <span>🪷 राधे राधे 🪷</span>

          <h1>
            मंदिर गैलरी
          </h1>

          <p>
            श्री राधा कृष्ण गोकुल मंदिर की
            सुंदर यादों और दिव्य झलकियों का संग्रह।
          </p>

        </div>

      </section>


      {/* INTRO */}

      <section className="gallery-intro">

        <span>📸 हमारी यादें</span>

        <h2>
          दिव्य पलों की
          <strong> सुंदर झलक</strong>
        </h2>

        <p>
          मंदिर के पावन दर्शन, आरती, धार्मिक
          उत्सव और विभिन्न कार्यक्रमों की
          तस्वीरें यहाँ देखें।
        </p>

      </section>


      {/* FILTER */}

      <section className="gallery-section">

        <div className="gallery-filter">

          {categories.map((category) => (

            <button
              key={category}
              className={
                activeCategory === category
                  ? "active"
                  : ""
              }
              onClick={() =>
                setActiveCategory(category)
              }
            >
              {category}
            </button>

          ))}

        </div>


        {/* GALLERY */}

        <div className="gallery-grid">

          {filteredImages.map((image, index) => (

            <div
              className={`gallery-card gallery-card-${index % 5}`}
              key={image.src}
              onClick={() =>
                setSelectedImage(image)
              }
            >

              <img
                src={image.src}
                alt={image.title}
                loading="lazy"
              />

              <div className="gallery-card-overlay">

                <div>

                  <span>
                    {image.category}
                  </span>

                  <h3>
                    {image.title}
                  </h3>

                </div>

                <div className="zoom-icon">
                  ⛶
                </div>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* DEVOTIONAL MESSAGE */}

      <section className="gallery-message">

        <div className="message-symbol">
          🪷
        </div>

        <h2>
          हर तस्वीर में एक
          <strong> याद बसी है</strong>
        </h2>

        <p>
          इन सुंदर पलों के माध्यम से मंदिर की
          भक्ति, संस्कृति और उत्सवों की झलक
          आप तक पहुँचाने का प्रयास है।
        </p>

        <span>
          राधे राधे 🙏
        </span>

      </section>


      {/* LIGHTBOX */}

      {selectedImage && (

        <div
          className="lightbox"
          onClick={() => setSelectedImage(null)}
        >

          <button
            className="close-lightbox"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>

          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >

            <img
              src={selectedImage.src}
              alt={selectedImage.title}
            />

            <div className="lightbox-caption">

              <span>
                {selectedImage.category}
              </span>

              <h3>
                {selectedImage.title}
              </h3>

            </div>

          </div>

        </div>

      )}

    </main>
  );
}

export default Gallery;