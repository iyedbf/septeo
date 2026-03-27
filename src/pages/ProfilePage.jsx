import React from "react";
import "../pagesStyles/ProfilePage.css";
import profilePhoto from "../assets/profile-photo.jpg";

export default function ProfilePage() {
  const userIdentifier = localStorage.getItem("userIdentifier") || "admin";

  const skills = [
    "Gestion de projet",
    "Communication",
    "Analyse des performances",
    "Suivi qualité",
    "Coordination d’équipe",
    "Reporting",
  ];

  const experiences = [
    {
      period: "2024 - Aujourd’hui",
      title: "Responsable d’activité",
      description:
        "Pilotage des opérations, suivi des indicateurs clés et coordination des équipes internes.",
    },
    {
      period: "2022 - 2024",
      title: "Chargé de performance",
      description:
        "Analyse des résultats, mise en place des plans d’amélioration et suivi des objectifs.",
    },
    {
      period: "2020 - 2022",
      title: "Collaborateur support",
      description:
        "Gestion des demandes, relation interne et participation aux projets de structuration.",
    },
  ];

  const objectives = [
    "Améliorer la qualité de service",
    "Réduire le temps moyen de traitement",
    "Renforcer les compétences métier",
    "Optimiser la coordination entre services",
  ];

  return (
    <div className="profile-page">
      <section className="profile-hero-card">
        <div className="profile-hero-left">
          <div className="profile-photo-frame">
            <div className="profile-photo-glow"></div>
            <div className="profile-photo-inner">
              <img
                src={profilePhoto}
                alt="Photo collaborateur"
                className="profile-photo-image"
              />
            </div>
          </div>

          <div className="profile-main-info">
            <span className="profile-badge">Profil collaborateur</span>
            <h1 className="profile-main-title">{userIdentifier}</h1>
            <p className="profile-main-role">
              Responsable d’activité · Collaborateur senior
            </p>
            <p className="profile-main-description">
              Profil centralisant le poste, les compétences, le parcours
              professionnel et les objectifs de développement du collaborateur.
            </p>
          </div>
        </div>

        <div className="profile-hero-right">
          <div className="profile-stat-card">
            <span className="profile-stat-label">Ancienneté</span>
            <strong className="profile-stat-value">5 ans</strong>
          </div>

          <div className="profile-stat-card">
            <span className="profile-stat-label">Compétences clés</span>
            <strong className="profile-stat-value">6</strong>
          </div>

          <div className="profile-stat-card">
            <span className="profile-stat-label">Objectifs actifs</span>
            <strong className="profile-stat-value">4</strong>
          </div>
        </div>
      </section>

      <section className="profile-grid-two">
        <div className="profile-card">
          <div className="profile-card-head">
            <span className="profile-card-kicker">Informations</span>
            <h3>Poste actuel</h3>
          </div>

          <div className="info-list">
            <div className="info-row">
              <span className="info-label">Poste</span>
              <span className="info-value">Responsable d’activité</span>
            </div>

            <div className="info-row">
              <span className="info-label">Département</span>
              <span className="info-value">Operations & Performance</span>
            </div>

            <div className="info-row">
              <span className="info-label">Manager</span>
              <span className="info-value">Sarra Benfarhat</span>
            </div>

            <div className="info-row">
              <span className="info-label">Localisation</span>
              <span className="info-value">Tunis</span>
            </div>

            <div className="info-row">
              <span className="info-label">Statut</span>
              <span className="info-value status-pill">Actif</span>
            </div>
          </div>
        </div>

        <div className="profile-card">
          <div className="profile-card-head">
            <span className="profile-card-kicker">Compétences</span>
            <h3>Compétences principales</h3>
          </div>

          <div className="skills-list">
            {skills.map((skill) => (
              <span key={skill} className="skill-pill">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="profile-card">
        <div className="profile-card-head">
          <span className="profile-card-kicker">Parcours</span>
          <h3>Parcours professionnel</h3>
        </div>

        <div className="timeline-list">
          {experiences.map((item) => (
            <div key={item.period + item.title} className="timeline-item">
              <div className="timeline-dot"></div>

              <div className="timeline-content">
                <span className="timeline-period">{item.period}</span>
                <h4 className="timeline-title">{item.title}</h4>
                <p className="timeline-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="profile-grid-two">
        <div className="profile-card">
          <div className="profile-card-head">
            <span className="profile-card-kicker">Objectifs</span>
            <h3>Objectifs de développement</h3>
          </div>

          <div className="objectives-list">
            {objectives.map((objective) => (
              <div key={objective} className="objective-item">
                <span className="objective-check">✓</span>
                <span>{objective}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="profile-card">
          <div className="profile-card-head">
            <span className="profile-card-kicker">Résumé</span>
            <h3>Vue d’ensemble</h3>
          </div>

          <div className="summary-boxes">
            <div className="summary-mini-card">
              <span className="summary-label">Performance</span>
              <strong className="summary-value">Excellente</strong>
            </div>

            <div className="summary-mini-card">
              <span className="summary-label">Évolution</span>
              <strong className="summary-value">Très positive</strong>
            </div>

            <div className="summary-mini-card">
              <span className="summary-label">Disponibilité</span>
              <strong className="summary-value">Élevée</strong>
            </div>

            <div className="summary-mini-card">
              <span className="summary-label">Potentiel</span>
              <strong className="summary-value">Confirmé</strong>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}