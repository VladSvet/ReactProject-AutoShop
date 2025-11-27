// src/CarDetail.js
import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";

const cars = [
  {
    id: "golf-gti",
    name: "Volkswagen Golf GTI 7",
    power: "210 CP",
    desc: "Un clasic modern. Turbo 2.0L, DSG și stil sportiv inconfundabil.",
    details:
      "Detalii complete despre Golf GTI 7: motor 2.0 TSI, transmisie DSG, accelerație 0-100 km/h în 6.5s, echipare sport, suspensie sport, interior premium.",
    images: [
      "/golf-gti/golf-gti.jpg",
      "/golf-gti/golf-gti-1.jpg",
      "/golf-gti/golf-gti-2.jpg",
      "/golf-gti/golf-gti-3.jpg",
      "/golf-gti/golf-gti-4.jpg",
      "/golf-gti/golf-gti-5.jpg",
      "/golf-gti/golf-gti-6.jpg",
      "/golf-gti/golf-gti-7.jpg",
      "/golf-gti/golf-gti-8.jpg",
      "/golf-gti/golf-gti-9.jpg",
    ],
    specs: {
      "An fabricație": "2017",
      "Parcurs": "97.021 km",
      "Cutie viteze": "automată",
      "Combustibil": "benzină",
      "Cilindree": "2000 cm³",
      "Putere": "210 CP",
      "Culoare": "albastru",
      "Tracțiune": "față",
      "Tip caroserie": "hatchback",
      "Număr de locuri": "5",
      Consum: "6.8-7.9 extraurban, 8.9-10.4 urban",
    },
  },
  {
    id: "golf-r",
    name: "Volkswagen Golf R",
    power: "400 CP",
    desc: "Tracțiune integrală 4Motion, accelerație puternică și design agresiv.",
    details:
      "Volkswagen Golf R este versiunea supremă a gamei Golf, un hatchback sportiv cu 320 CP, tracțiune integrală 4Motion și transmisie DSG, care oferă performanțe explozive și control impecabil într-un design rafinat și atletic.",
    images: [
      "/golf-r/golf-r.jpg",
      "/golf-r/golf-r-1.jpg",
      "/golf-r/golf-r-2.jpg",
      "/golf-r/golf-r-3.jpg",
      "/golf-r/golf-r-4.jpg",
      "/golf-r/golf-r-5.jpg",
      "/golf-r/golf-r-6.jpg",
      "/golf-r/golf-r-7.jpg",
      "/golf-r/golf-r-8.jpg",
    ],
    specs: {
      "An fabricație": "2014",
      "Parcurs": "150.125 km",
      "Cutie viteze": "automată",
      "Combustibil": "benzină",
      "Cilindree": "2000 cm³",
      "Putere": "400 CP",
      "Culoare": "alb",
      "Tracțiune": "4x4",
      "Tip caroserie": "hatchback",
      "Număr de locuri": "5",
      Consum: "6.5-7.9 extraurban, 9.6-11.4 urban",
    },
  },
  {
    id: "audi-s3",
    name: "Audi S3 Sportback",
    power: "408 CP",
    desc: "Performanță premium. Interior rafinat și experiență sportivă pură.",
    details:
      "Audi e-tron Sportback este un SUV coupé 100% electric, care îmbină eleganța sportivă cu tehnologia avansată, oferind până la 408 CP, tracțiune integrală quattro și o autonomie de aproximativ 450 km pentru o experiență rafinată și sustenabilă.",
    images: [
      "/audi/audi.jpg",
      "/audi/audi-1.jpg",
      "/audi/audi-2.jpg",
      "/audi/audi-3.jpg",
      "/audi/audi-4.jpg",
      "/audi/audi-5.jpg",
      "/audi/audi-6.jpg",
      "/audi/audi-7.jpg",
      "/audi/audi-8.jpg",
      "/audi/audi-9.jpg",
    ],
    specs: {
      "An fabricație": "2022",
      "Parcurs": "13.000 km",
      "Cutie viteze": "automată",
      "Combustibil": "electricitate",
      "Cilindree": "2000 cm³",
      "Putere": "408 CP",
      "Culoare": "gri",
      "Tracțiune": "4x4",
      "Tip caroserie": "Crossover",
      "Număr de locuri": "5",
      Consum: "—",
    },
  },
];
  const TELEGRAM_TOKEN = "8529080099:AAF_dwx5CqcshGqD_n8ilh9g7p_eR2xE4PM";
  const CHAT_ID = "6559442988";


function CarDetail() {
  const { id } = useParams();
  const car = cars.find((c) => c.id === id);

  const [showForm, setShowForm] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    message: "",
  });
  const handleSubmit = async (e) => {
  e.preventDefault();

  const textMessage = `
🚗 CERERE TEST DRIVE
──────────────────────
🔹 Mașina: ${car.name}
👤 Nume: ${formData.name}
📞 Telefon: ${formData.phone}
📧 Email: ${formData.email}
📅 Data dorită: ${formData.date}
💬 Mesaj: ${formData.message || "—"}
`;

  try {
    await fetch(
      `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: textMessage,
          parse_mode: "Markdown",
        }),
      }
    );

    alert("Cererea a fost trimisă cu succes pe Telegram!");
    setShowForm(false);
  } catch (error) {
    alert("Eroare la trimiterea cererii!");
    console.error(error);
  }
};


  if (!car) {
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>
        Mașina nu a fost găsită.
      </p>
    );
  }

 

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1 style={{ marginBottom: "20px", color: "#ff416c" }}>{car.name}</h1>
      <p style={{ fontWeight: "bold", color: "#ff416c", marginBottom: "15px" }}>
        {car.power}
      </p>
      <p style={{ maxWidth: "700px", margin: "0 auto 30px" }}>{car.details}</p>

      {/* Galerie imagini */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "20px",
          marginBottom: "40px",
        }}
      >
        {car.images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`${car.name} ${idx + 1}`}
            onClick={() => setSelectedImage(img)}
            style={{
              width: "300px",
              borderRadius: "10px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
              cursor: "pointer",
              transition: "0.2s",
            }}
          />
        ))}
      </div>

      {/* Overlay imagine mărită */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.85)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <img
            src={selectedImage}
            alt="Zoom"
            style={{
              maxWidth: "90%",
              maxHeight: "90%",
              borderRadius: "15px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
            }}
          />

          <span
            onClick={() => setSelectedImage(null)}
            style={{
              position: "fixed",
              top: "20px",
              right: "30px",
              fontSize: "40px",
              color: "#fff",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            ×
          </span>
        </div>
      )}

      {/* Card caracteristici */}
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto 40px",
          padding: "30px",
          backgroundColor: "#fff",
          borderRadius: "15px",
          boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
          textAlign: "left",
        }}
      >
        <h2 style={{ marginBottom: "20px", color: "#ff416c" }}>
          Caracteristici
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
          }}
        >
          {Object.entries(car.specs).map(([key, value]) => (
            <div
              key={key}
              style={{ padding: "10px 0", borderBottom: "1px solid #eee" }}
            >
              <p
                style={{
                  margin: "0",
                  fontWeight: "bold",
                  color: "#ff416c",
                }}
              >
                {key}
              </p>
              <p style={{ margin: "5px 0 0" }}>{value}</p>
            </div>
          ))}
        </div>
      </div>

      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          style={{
            backgroundColor: "#ff416c",
            color: "#fff",
            padding: "12px 30px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
            marginBottom: "30px",
          }}
        >
          Solicită test drive
        </button>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          style={{
            maxWidth: "500px",
            margin: "0 auto 40px",
            backgroundColor: "#fff",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            textAlign: "left",
          }}
        >
          <h3 style={{ color: "#ff416c", marginBottom: "15px" }}>
            Solicitare test drive pentru {car.name}
          </h3>

          {["name", "email", "phone", "date"].map((field) => (
            <div key={field} style={{ marginBottom: "15px" }}>
              <label
                style={{
                  display: "block",
                  fontWeight: "bold",
                  marginBottom: "5px",
                }}
              >
                {field === "name" && "Nume complet"}
                {field === "email" && "Email"}
                {field === "phone" && "Telefon"}
                {field === "date" && "Data dorită"}
              </label>
              <input
                type={field === "date" ? "date" : "text"}
                value={formData[field]}
                onChange={(e) =>
                  setFormData({ ...formData, [field]: e.target.value })
                }
                required
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                }}
              />
            </div>
          ))}

          <div style={{ marginBottom: "15px" }}>
            <label
              style={{
                display: "block",
                fontWeight: "bold",
                marginBottom: "5px",
              }}
            >
              Mesaj
            </label>
            <textarea
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              rows="3"
              placeholder="Scrie un mesaj opțional..."
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              backgroundColor: "#ff416c",
              color: "#fff",
              padding: "12px 25px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              width: "100%",
              fontWeight: "bold",
            }}
          >
            Trimite cererea
          </button>
        </form>
      )}

      <Link
        to="/"
        className="btn-primary"
        style={{ display: "inline-block", marginTop: "10px" }}
      >
        Înapoi
      </Link>
    </div>
  );
}

export default CarDetail;
