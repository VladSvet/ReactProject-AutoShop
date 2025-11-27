import "./CreditareLeasing.css";

export default function CreditareLeasing() {
  return (
    <div className="credit-wrapper">

      {/* TITLU PRINCIPAL */}
      <h1 className="credit-main-title">Creditare și Leasing</h1>
      <h2 className="credit-main-subtitle">
        Compania AutoShop vă propune achiziționarea în rate a autoturismului  
        <br /> prin intermediul creditării sau leasingului auto
      </h2>

      {/* SECȚIUNEA CREDITARE */}
      <div className="credit-block">
        <h1 className="section-main-title">Creditare - detalii și condiții</h1>

        <div className="credit-content">
          {/* STÂNGA */}
          <div className="credit-left">
            <h3 className="section-title">Acte necesare</h3>

            <p>Este necesar doar <b>buletinul de identitate</b> pentru a depune cererea de credit,
              dacă munciți oficial în Republica Moldova.</p>

            <p>În caz că munciți <b>peste hotare</b> este nevoie de fișe de salariu,
              transferuri bănești efectuate pe numele subiectului de credit sau intrările de salariu pe cont
              sau contract de muncă.</p>

            <p>Persoanele care <b>nu au venituri oficiale</b> pot avea nevoie de persoană garant.</p>

            <p>De la <b>18 ani până la 21 ani</b> este necesar garant (fidejusor).</p>
          </div>

          {/* DREAPTA */}
          <div className="credit-right">
            <h3 className="section-title">Condiții</h3>

            <p><b>Procentul</b> creditului diferă în dependență de suma solicitată și compania aleasă,
              în mediu aproximativ <b>de la 12% anual</b>.</p>

            <hr />

            <p><b>Prima rată</b> în funcție de preț:</p>

            <div className="price-row">
              <span>Până la 20.000 €</span>
              <b>0% prima rată</b>
            </div>

            <div className="price-row">
              <span>20.000 € – 30.000 €</span>
              <b>10% prima rată</b>
            </div>

            <div className="price-row">
              <span>De la 30.000 € în sus</span>
              <b>25% prima rată</b>
            </div>

            <hr />

            <p><b>Perioada de creditare:</b><br />12 – 60 luni</p>
          </div>
        </div>
      </div>

      {/* SECȚIUNEA LEASING */}
      <div className="leasing-block">
        <h1 className="section-main-title">Leasing - detalii și condiții</h1>

        <div className="credit-content">

          {/* STÂNGA */}
          <div className="credit-left">
            <h3 className="section-title">Acte necesare</h3>

            <p>
              La fel ca și la procedura de creditare, este necesar
              <b> buletinul de identitate</b> pentru depunerea cererii.
            </p>

            <p>
              Pentru muncă <b>peste hotare</b> sunt necesare fișe de salariu,
              transferuri bancare sau intrări salariale pe cont.
            </p>

            <p>
              Automobilul este proprietatea companiei de leasing până la achitarea integrală.
            </p>

            <p>
              Leasingul se oferă pentru automobile <b>de până la 10 ani vechime</b>.
            </p>
          </div>

          {/* DREAPTA */}
          <div className="credit-right">
            <h3 className="section-title">Condiții</h3>

            <p>
              <b>Procentul leasingului</b> diferă în funcție de automobilul ales,
              compania acordată și poate fi în mediu <b>între 7–9% anual</b>.
            </p>

            <hr />

            <p>
              <b>Prima rată</b> este de la <b>20%</b> și poate fi majorată la solicitarea clientului.
            </p>

            <hr />

            <p><b>Perioada de leasing:</b> 12 – 60 luni</p>
          </div>

        </div>
      </div>

      {/* PARTENERI */}
      <h2 className="partners-title">Partenerii noștri</h2>

      <div className="partners-grid">

        <div className="partner-card">
          <img src="/leasing/bt.png" alt="BT Leasing" />
          <h4>„BT Leasing MD” S.R.L.</h4>
          <p>str. A. Pușkin, nr. 60/2<br />Tel: 022 260 790</p>
          <a href="https://btleasing.md">https://btleasing.md</a>
        </div>

        <div className="partner-card">
          <img src="/leasing/express.png" alt="Express Leasing" />
          <h4>„Express Leasing” S.R.L.</h4>
          <p>str. bd. Moscova 20<br />Tel: 022 801 801</p>
          <a href="https://www.expressleasing.md">expressleasing.md</a>
        </div>

        <div className="partner-card">
          <img src="/leasing/maib.png" alt="MAIB Leasing" />
          <h4>„MAIB – Leasing” S.R.L</h4>
          <p>str. Tighina, 49<br />Tel: 080 088 888</p>
          <a href="https://www.leasing.md">leasing.md</a>
        </div>

        <div className="partner-card">
          <img src="/leasing/premier.png" alt="Premier Leasing" />
          <h4>„Premier Leasing” S.R.L.</h4>
          <p>str. Alexei Mateevici, 54<br />Tel: 022 242 885</p>
          <a href="https://premier-leasing.md">premier-leasing.md</a>
        </div>

        <div className="partner-card">
          <img src="/leasing/flc.png" alt="FLC" />
          <h4>„Finance Leasing Company” S.R.L.</h4>
          <p>str. Tighina 49/4<br />Tel: 022 001 001</p>
          <a href="https://www.flc.md">flc.md</a>
        </div>

        <div className="partner-card">
          <img src="/leasing/zoom.png" alt="Zoom Credit" />
          <h4>„ZOOM Credit” S.R.L.</h4>
          <p>str. Decebal, 76/4<br />Tel: 079 330 300</p>
          <a href="https://zoomcredit.md">zoomcredit.md</a>
        </div>

      </div>

    </div>
  );
}
