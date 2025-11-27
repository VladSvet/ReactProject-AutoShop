import React from "react";
import {
  FaSearch,
  FaClipboardList,
  FaBalanceScale,
  FaCarSide
} from "react-icons/fa";
import "./TradeIn.css";

export default function TradeIn() {
  return (
    <div className="tradein-wrapper">

      {/* --------------------- COLUMNA STÂNGĂ --------------------- */}
      <div className="tradein-container">

        <h1 className="tradein-title">Schimb Trade-in Auto</h1>
        <p className="tradein-text">
          Vrei să înlocuiești mașina ta cu una mai nouă și mai performantă, 
          dar nu dorești să consumi timp pe vânzarea mașinii tale? 
          Noi te ajutăm. Sistemul reprezintă un schimb al autoturismului 
          Dumneavoastră pe un alt autoturism din saloanele AutoShop.
        </p>

        {/* Modalități de schimb */}
        <div className="tradein-box">
          <h2>Modalități de schimb:</h2>
          <ul>
            <li>Automobilului dvs. mai vechi + bani din partea dvs.</li>
            <li>Automobil dvs. mai scump + bani din partea noastră.</li>
          </ul>
          <p>
            Evaluarea bunului dvs. luat la schimb variază de la -15/-20% din prețul de vânzare 
            acestuia pe piață, în dependență de stare tehnică, vizual, parcurs etc.
          </p>
          <p>
            Diferența poate fi achitată prin cash, transfer, terminal, credit 
            (accesați secțiunea de leasing și creditare).
          </p>
          <p>
            Toate automobilele la care putem aplica procedura de TRADE-IN le găsiți pe site în categoria automobile.
          </p>
        </div>

        {/* Linie separatoare */}
        <div className="tradein-separator"></div>

        {/* Pașii */}
        <div className="tradein-steps">
          <h2>Pașii:</h2>
          <ol>
            <li>
              <FaSearch className="step-icon" />
              Găsește mașina dorită în catalogul de mașini AutoShop.
            </li>

            <li>
              <FaClipboardList className="step-icon" />
              Completează formularul cu informațiile despre mașina ta.
            </li>

            <li>
              <FaBalanceScale className="step-icon" />
              Evaluăm mașina ta și stabilim diferența de bani necesară pentru automobilul ales.
            </li>

            <li>
              <FaCarSide className="step-icon" />
              Are loc schimbul și pleci cu mașina nouă!
            </li>
          </ol>

          <a href="/" className="tradein-button">
            Mergi la catalogul auto
          </a>
        </div>

      </div>

      {/* --------------------- COLUMNA DREAPTĂ (SCHEMA FIXATĂ) --------------------- */}
      <div className="tradein-scheme">

        {/* Pas 1 */}
        <div className="scheme-step-number">01//</div>
        <h2>AUTOTURISM UTILIZAT</h2>
        <img
          src="/images/used-car.png"
          alt="Autoturism utilizat"
        />

        <div className="dotted-line"></div>

        {/* Pas 2 */}
        <div className="scheme-step-number">02//</div>
        <h2>ACHITAȚI DIFERENȚA DE PREȚ</h2>
          <small>* dacă este necesar</small>
        <img
          src="/images/money.png"
          alt="Achitati diferenta"
        />

        <div className="dotted-line"></div>

        {/* Pas 3 */}
        <div className="scheme-step-number">03//</div>
        <h2>AUTOTURISM ALES ÎN SCHIMB</h2>
        <img
          src="/images/new-car.png"
          alt="Autoturism ales"
        />

      </div>
    </div>
  );
}
