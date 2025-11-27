// src/App.js
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import CarDetail from "./CarDetail";
import TradeIn from "./services/TradeIn";
import AutoComanda from "./services/AutoComanda";
import CreditareLeasing from "./services/CreditareLeasing";
import Asigurari from "./services/Asigurari";
import Vulcanizare from "./services/Vulcanizare";
import ServiceAuto from "./services/ServiceAuto";
const cars = [
  {
    id: "golf-gti",
    name: "Volkswagen Golf GTI 7",
    power: "210 CP",
    desc: "Un clasic modern. Turbo 2.0L, DSG și stil sportiv inconfundabil.",
    img: "/golf-gti/golf-gti.jpg",
  },
  {
    id: "golf-r",
    name: "Volkswagen Golf R",
    power: "400 CP",
    desc: "Tracțiune integrală 4Motion, accelerație puternică și design agresiv.",
    img: "/golf-r/golf-r.jpg",
  },
  {
    id: "audi-s3",
    name: "Audi E-tron Sportback",
    power: "408 CP",
    desc: "Performanță premium. Interior rafinat și experiență sportivă pură.",
    img: "/audi/audi.jpg",
  },
  {
    id: "bmw-m140i",
    name: "BMW M135i xDrive",
    power: "300 CP",
    desc: "Motor TwinPower Turbo, control precis și aspect inconfundabil.",
    img: "/bmw-m140i.jpg",
  },
];

// ---------------------------
// PAGINA FAVORITE
// ---------------------------
function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  }, []);

  return (
    <div style={{ padding: "40px" }}>
  <h1 className="favorites-title">Mașinile Favorite</h1>


      {favorites.length === 0 ? (
        <p>Nu ai adăugat încă nicio mașină la favorite.</p>
      ) : (
        <div className="car-grid">
          {favorites.map((car) => (
            <div key={car.id} className="car-card">
              <img src={car.img} alt={car.name} className="car-img" />
              <h3>{car.name}</h3>
              <p className="power">{car.power}</p>
              <p className="desc">{car.desc}</p>
              <Link to={`/car/${car.id}`} className="btn-secondary">
                Detalii
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Home() {
  const [favorites, setFavorites] = useState([]);

  // Load la început
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  }, []);

  // ---------------------------
  // Adaugă / Șterge Favorite
  // ---------------------------
  const toggleFavorite = (car) => {
    let updated;

    if (favorites.some((fav) => fav.id === car.id)) {
      updated = favorites.filter((fav) => fav.id !== car.id);
    } else {
      updated = [...favorites, car];
    }

    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div>
      {/* ---- NAVBAR ---- */}
      <header className="navbar">
  <h2 className="logo">AutoShop</h2>
  <nav>
    <ul>
      <li><Link to="/">Acasă</Link></li>
      <li><a href="#cars">Mașini</a></li>
      <li><a href="#about">Despre</a></li>
      <li><a href="#contact">Contact</a></li>

      {/* ---- DROPDOWN ---- */}
      <li className="dropdown">
        <button className="dropdown-trigger">Servicii ▼</button>

        <ul className="dropdown-menu">
          <li><Link to="/servicii/tradein">Schimb Trade-In Auto</Link></li>
          <li><Link to="/servicii/auto-comanda">Automobil la comandă</Link></li>
          <li><Link to="/servicii/creditare-leasing">Creditare și Leasing</Link></li>
          <li><Link to="/servicii/asigurari">Asigurări</Link></li>
          <li><Link to="/servicii/vulcanizare">Vulcanizare</Link></li>
          <li><Link to="/servicii/service-auto">Service Auto</Link></li>
        </ul>
      </li>

      <li>
        <Link to="/favorites" className="fav-link">
          Favorite ({favorites.length})
        </Link>
      </li>
    </ul>
  </nav>
</header>

      {/* ---- HERO ---- */}
      <section id="home" className="hero">
        <h1>Descoperă Modele de Performanță</h1>
        <p>Eleganță, putere și tehnologie — într-un singur loc.</p>
        <a href="#cars" className="btn-primary">Vezi colecția</a>
      </section>

      {/* ---- CARS ---- */}
      <section id="cars" className="cars">
        <h2>Modele Populare</h2>
        <div className="car-grid">
          {cars.map((car) => {
            const isFav = favorites.some((fav) => fav.id === car.id);

            return (
              <div key={car.id} className="car-card">
                <img src={car.img} alt={car.name} className="car-img" />

                {/*  Favorite button */}
                <button
                  className="fav-btn"
                  onClick={() => toggleFavorite(car)}
                >
                  {isFav ? "⭐" : "✰"}
                </button>

                <h3>{car.name}</h3>
                <p className="power">{car.power}</p>
                <p className="desc">{car.desc}</p>
                <Link to={`/car/${car.id}`} className="btn-secondary">
                  Detalii
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---- ABOUT ---- */}
      <section id="about" className="about">
        <h2>Despre AutoShop</h2>
        <p>
          AutoShop este locul unde pasiunea pentru automobile se întâlnește cu
          inovația. Prezentăm cele mai apreciate modele de mașini sport,
          hatchback și premium din lume.
        </p>
      </section>

      {/* ---- FOOTER ---- */}
      <footer id="contact" className="footer">
        <h2>Contactează-ne</h2>
        <p>Email: autoshop@gmail.com</p>
        <p>Telefon: +373 690 91 883</p>
        <p>© 2025 AutoShop — Toate drepturile rezervate</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/car/:id" element={<CarDetail />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/servicii/tradein" element={<TradeIn />} />
        <Route path="/servicii/auto-comanda" element={<AutoComanda />} />
        <Route path="/servicii/creditare-leasing" element={<CreditareLeasing />} />
        <Route path="/servicii/asigurari" element={<Asigurari />} />
        <Route path="/servicii/vulcanizare" element={<Vulcanizare />} />
        <Route path="/servicii/service-auto" element={<ServiceAuto />} />
      </Routes>
    </Router>
  );
}

export default App;
