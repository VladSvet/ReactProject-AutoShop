import React from "react";
import { Link } from "react-router-dom";
import "./AutoComanda.css";

export default function AutoComanda() {
  return (
    <div className="AutoComanda-wrapper">

      <div className="AutoComanda-container">
        
        <h1 className="AutoComanda-title">Automobil la comandă</h1>

        <p className="AutoComanda-text">
          Dorești o mașină de peste hotare, dar nu cunoști care sunt modalitățile
          prin care poți obține automobilul în țară: ușor, sigur și rapid?
        </p>

        <p className="AutoComanda-text2">
          AutoShop te ajută. Procedura constă în importul mașinii visurilor tale,
          expertiza acesteia și respectiv livrarea în Republica Moldova.
        </p>

        <div className="AutoComanda-box">

          <h2>Pașii procedurii:</h2>

          <ol className="AutoComanda-steps">
            <li>
              <span className="step-icon">🔎</span>
              Selectăm împreună modelul dorit.
            </li>
            <li>
              <span className="step-icon">📄</span>
              Verificam vehicolul și istoricul.
            </li>
            <li>
              <span className="step-icon">💰</span>
              Stabilim costurile și achitarea avansului.
            </li>
            <li>
              <span className="step-icon">🚚</span>
              Transportarea și livrarea în Republica Moldova.
            </li>
            <li>
              <span className="step-icon">🔧</span>
              Formalități vamale + pregătirea pentru predare.
            </li>
            <li>
              <span className="step-icon">🎉</span>
              Predarea oficială a automobilului nou.
            </li>
          </ol>

          <Link to="/" className="AutoComanda-button">
            Mergi la catalogul auto
          </Link>

        </div>

      </div>

    </div>
  );
}
