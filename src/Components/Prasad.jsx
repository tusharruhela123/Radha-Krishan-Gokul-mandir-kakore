import React from "react";
import ladoo from "../assets/prashad/ladoo.jpeg";
import pada from "../assets/prashad/pada.jpeg";
import spacial from "../assets/prashad/spacial.jpeg";
import "./Prasad.css";

const prasadItems = [
  {
    id: 1,
    name: "लड्डू प्रसाद",
    price: 101,
    src :ladoo,
  },
  {
    id: 2,
    name: "पेड़ा प्रसाद",
    price: 151,
    src :pada,
  },
  {
    id: 3,
    name: "विशेष प्रसाद",
    price: 251,
    src :spacial,
  },
];

function Prasad() {
  return (
    <div className="prasad-page">
      <section className="prasad-header">
        <h1>मंदिर का प्रसाद</h1>
        <p>श्रद्धा और भक्ति के साथ प्रसाद प्राप्त करें 🙏</p>
      </section>

      <section className="prasad-list">
        {prasadItems.map((item) => (
          <div className="prasad-card" key={item.id}>
            {/* <img src={item.image} alt={item.name} /> */}
             <img src={item.src} alt={item.name} />

            <div className="prasad-content">
              <h2>{item.name}</h2>
              <p>₹{item.price}</p>

              <button>प्रसाद बुक करें</button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Prasad;