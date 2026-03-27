import React from "react";
import "../pagesStyles/BuPage.css";

export default function BuPage() {
  const currentUserBu = {
    id: 1,
    title: "Pôle HR",
    mainEntity: "Septeo HR",
    description:
      "Le pôle RH centralise les activités liées à la gestion des talents, aux parcours collaborateurs, à la formation et à l’organisation RH.",
    entities: ["Septeo HR"],
    total: "Total",
  };

  const buList = [
    {
      id: 2,
      title: "Pôle Notaires",
      mainEntity: "Septeo Solutions Notaires",
      entities: ["Septeo Solutions Notaires", "Noteo", "Preventimmo"],
      icon: "📘",
    },
    {
      id: 3,
      title: "Pôle Legal",
      mainEntity: "Septeo Avocats",
      entities: [
        "Septeo Avocats",
        "LS Canada",
        "SIJE",
        "QOTID",
        "TEOGEST",
        "Finance & Accounting",
        "CDJ",
      ],
      icon: "⚖️",
    },
    {
      id: 4,
      title: "Pôle Immobilier",
      mainEntity: "Septeo ADB",
      entities: [
        "Septeo ADB",
        "BIGFOOT",
        "ICI DEV",
        "GERONIMO",
        "SEPTEO RES",
        "CITYSCAN",
      ],
      icon: "🏢",
    },
    {
      id: 5,
      title: "Pôle HR",
      mainEntity: "Septeo HR",
      entities: ["Septeo HR", "Total"],
      icon: "👥",
    },
    {
      id: 6,
      title: "Pôle Education",
      mainEntity: "Dendreo",
      entities: ["Dendreo", "WEDOF", "YMAG"],
      icon: "🎓",
    },
    {
      id: 7,
      title: "Pôle Digital",
      mainEntity: "SEPTEO IT SOLUTIONS",
      entities: [
        "SEPTEO IT SOLUTIONS",
        "CLEVY IDETA",
        "BYLAW",
        "Qualitelis",
        "Digital & Services",
      ],
      icon: "💻",
    },
    {
      id: 8,
      title: "Pôle Hospitality",
      mainEntity: "HPA",
      entities: [
        "HPA",
        "CRS",
        "Hotellerie/restauration",
        "COOL N CAMP",
        "MULTI",
        "Mister Booking",
        "E-Axess",
      ],
      icon: "🧳",
    },
    {
      id: 9,
      title: "Pôle Septeo",
      mainEntity: "Septeo",
      entities: ["Septeo", "Listo Paie", "TopCo Bidco Groupe"],
      icon: "✨",
    },
    {
      id: 10,
      title: "Belgique",
      mainEntity: "Septeo Notary",
      entities: ["Septeo Notary", "Septeo Lawyer", "HR Web"],
      icon: "🇧🇪",
    },
    {
      id: 11,
      title: "Spain",
      mainEntity: "SEPTEO SPAIN",
      entities: ["SEPTEO SPAIN", "NIVIMU", "WITBOOKING"],
      icon: "🇪🇸",
    },
    {
      id: 12,
      title: "STP ONE",
      mainEntity: "Amberlo Technologies UAB – Lithuania",
      entities: [
        "Amberlo Technologies UAB – Lithuania",
        "Knowliah BV",
        "Legala AS",
        "STP Business Information GmbH",
        "STP Holding GmbH",
        "STP Information Technology Bulgaria EOOD",
        "STP Informationstechnologie GmbH",
        "STP Informationstechnologie Schweiz AG",
        "STP Solution GmbH",
        "stp.one Austria GmbH",
        "stp.one GmbH",
      ],
      icon: "🌍",
    },
    {
      id: 13,
      title: "Tunisie",
      mainEntity: "Septeo Tunis",
      entities: ["Septeo Tunis"],
      icon: "🇹🇳",
    },
  ];

  return (
    <div className="bu-page">
      <section className="bu-hero-card">
        <div>
          <span className="bu-badge">Business Units</span>
          <h1 className="bu-title">Unités métier</h1>
          <p className="bu-subtitle">
            Retrouvez la BU du collaborateur connecté ainsi que les business
            units existantes du groupe avec leurs entités associées.
          </p>
        </div>

        <div className="bu-highlight-card">
          <span className="bu-highlight-label">BU connectée</span>
          <strong className="bu-highlight-value">{currentUserBu.title}</strong>
          <span className="bu-highlight-note">{currentUserBu.mainEntity}</span>
        </div>
      </section>

      <section className="my-bu-card">
        <div className="my-bu-head">
          <div className="my-bu-icon-wrap">👤</div>

          <div className="my-bu-content">
            <span className="my-bu-tag">Ma BU</span>
            <h2 className="my-bu-title">{currentUserBu.title}</h2>
            <p className="my-bu-description">{currentUserBu.description}</p>

            <div className="my-bu-entities">
              {currentUserBu.entities.map((entity) => (
                <span key={entity} className="entity-pill">
                  {entity}
                </span>
              ))}
            </div>
          </div>

          <div className="my-bu-stats">
            <span className="my-bu-stat-label">Entité principale</span>
            <strong className="my-bu-stat-value">
              {currentUserBu.mainEntity}
            </strong>
          </div>
        </div>
      </section>

      <section className="other-bu-section">
        <div className="other-bu-head">
          <span className="other-bu-kicker">Référentiel BU</span>
          <h3>Liste exacte des BU</h3>
        </div>

        <div className="bu-grid">
          {buList.map((bu) => (
            <div key={bu.id} className="bu-card">
              <div className="bu-card-icon">{bu.icon}</div>

              <h4 className="bu-card-title">{bu.title}</h4>

              <p className="bu-card-main-entity">{bu.mainEntity}</p>

              <div className="bu-card-entities">
                {bu.entities.map((entity) => (
                  <span key={entity} className="entity-pill small-pill">
                    {entity}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}