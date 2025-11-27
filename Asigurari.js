import { useState } from "react";
import Swal from "sweetalert2";
import "./Asigurari.css";

export default function Asigurari() {

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    type: "",
  });

  const BOT_TOKEN = "8529080099:AAF_dwx5CqcshGqD_n8ilh9g7p_eR2xE4PM";
  const CHAT_ID = "6559442988";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const message = `
🚗 *Cerere Asigurare Auto*
-------------------------
👤 *Nume:* ${formData.name}
📞 *Telefon:* ${formData.phone}
📄 *Tip Asigurare:* ${formData.type}
    `;

    Swal.fire({
      title: "Se trimite cererea...",
      text: "Vă rugăm să așteptați câteva secunde",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading()
    });

    try {
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
          parse_mode: "Markdown"
        })
      });

      Swal.fire({
        icon: "success",
        title: "Cererea a fost trimisă!",
        text: "Vă vom suna în scurt timp.",
        confirmButtonColor: "#28a745"
      });

      setFormData({ name: "", phone: "", type: "" });

    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Eroare!",
        text: "Nu am putut trimite cererea. Încearcați din nou!",
        confirmButtonColor: "#ff3b3b"
      });
    }
  };

  return (
    <div className="asigurare-wrapper">

      <h1 className="asigurare-title">Asigurări Auto</h1>

      <p className="asigurare-text">
        Compania AutoShop vă poate ajuta cu emiterea asigurărilor pentru toate mijloacele de transport.
      </p>

      <p className="asigurare-text2">
        Toate aceste servicii se realizează sigur și rapid la prețuri accesibile — beneficiați și de reduceri.
      </p>

      <div className="asigurare-types-box">
        <h2>Tipuri de asigurări oferite</h2>

        <div className="asigurari-grid">
          <div className="asig-item">
            <img src="/asigurare/rca.jpg" alt="RCA" />
            <p>Asigurare RCA</p>
          </div>

          <div className="asig-item">
            <img src="/asigurare/carte-verde.jpg" alt="Carte Verde" />
            <p>Carte Verde</p>
          </div>

          <div className="asig-item">
            <img src="/asigurare/casco.jpg" alt="CASCO" />
            <p>Asigurare CASCO</p>
          </div>

          <div className="asig-item">
            <img src="/asigurare/medical.jpg" alt="Accidente" />
            <p>Asigurare medicală</p>
          </div>
        </div>
      </div>

      {/* FORMULAR COMANDA */}
      <div className="asigurare-form-box">
        <h2>Formular comandă asigurare</h2>

        <form onSubmit={handleSubmit} className="asigurare-form">
          
          <input
            type="text"
            name="name"
            placeholder="Nume complet"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Număr de telefon"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
          >
            <option value="">Selectează tipul de asigurare</option>
            <option value="RCA">RCA</option>
            <option value="Carte Verde">Carte Verde</option>
            <option value="CASCO">CASCO</option>
            <option value="Asigurare medicala">Asigurare medicală</option>
          </select>

          <button type="submit">Trimite cererea</button>

        </form>

      </div>

    </div>
  );
}
