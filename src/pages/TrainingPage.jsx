import React from "react";
import "../pagesStyles/TrainingPage.css";

export default function TrainingPage() {
  const trainingStats = [
    { label: "Formations suivies", value: "12" },
    { label: "Certifications", value: "5" },
    { label: "En cours", value: "3" },
    { label: "Progression moyenne", value: "86%" },
  ];

  const ongoingTrainings = [
    {
      title: "Leadership & Management",
      provider: "Septeo Academy",
      progress: 72,
      duration: "12 heures",
      level: "Avancé",
    },
    {
      title: "Communication professionnelle",
      provider: "Internal Learning",
      progress: 48,
      duration: "8 heures",
      level: "Intermédiaire",
    },
    {
      title: "Gestion des priorités",
      provider: "Skill Center",
      progress: 90,
      duration: "6 heures",
      level: "Essentiel",
    },
  ];

  const completedTrainings = [
    {
      title: "Gestion de projet",
      provider: "Septeo Academy",
      date: "Mars 2026",
      result: "Validée",
    },
    {
      title: "Qualité de service",
      provider: "Internal Learning",
      date: "Janvier 2026",
      result: "Validée",
    },
    {
      title: "Analyse de performance",
      provider: "Skill Center",
      date: "Décembre 2025",
      result: "Excellent",
    },
  ];

  const certifications = [
    {
      name: "Certification Management",
      issuer: "Septeo",
      year: "2026",
      status: "Active",
    },
    {
      name: "Certification Qualité",
      issuer: "Internal Program",
      year: "2025",
      status: "Active",
    },
    {
      name: "Certification Communication",
      issuer: "Learning Hub",
      year: "2024",
      status: "Renouvelable",
    },
  ];

  return (
    <div className="training-page">
      <section className="training-hero-card">
        <div>
          <span className="training-badge">Formation & Certification</span>
          <h1 className="training-title">Développement des compétences</h1>
          <p className="training-subtitle">
            Suivez les formations, certifications et progressions du collaborateur
            dans un espace clair, structuré et professionnel.
          </p>
        </div>

        <div className="training-highlight-card">
          <span className="training-highlight-label">Statut global</span>
          <strong className="training-highlight-value">Très engagé</strong>
          <span className="training-highlight-note">
            Progression continue et certifications actives
          </span>
        </div>
      </section>

      <section className="training-stats-grid">
        {trainingStats.map((item) => (
          <div key={item.label} className="training-stat-card">
            <span className="training-stat-label">{item.label}</span>
            <strong className="training-stat-value">{item.value}</strong>
          </div>
        ))}
      </section>

      <section className="training-grid-two">
        <div className="training-card">
          <div className="training-card-head">
            <div>
              <span className="training-card-kicker">En cours</span>
              <h3>Formations en progression</h3>
            </div>
          </div>

          <div className="training-list">
            {ongoingTrainings.map((item) => (
              <div key={item.title} className="training-item">
                <div className="training-item-top">
                  <div>
                    <h4 className="training-item-title">{item.title}</h4>
                    <p className="training-item-provider">{item.provider}</p>
                  </div>
                  <span className="training-level-pill">{item.level}</span>
                </div>

                <div className="training-meta-row">
                  <span>{item.duration}</span>
                  <span>{item.progress}%</span>
                </div>

                <div className="training-progress-bar">
                  <div
                    className="training-progress-fill"
                    style={{ width: `${item.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="training-card">
          <div className="training-card-head">
            <div>
              <span className="training-card-kicker">Certifications</span>
              <h3>Certifications obtenues</h3>
            </div>
          </div>

          <div className="certification-list">
            {certifications.map((cert) => (
              <div key={cert.name} className="certification-item">
                <div>
                  <h4 className="certification-title">{cert.name}</h4>
                  <p className="certification-meta">
                    {cert.issuer} · {cert.year}
                  </p>
                </div>
                <span className="certification-status">{cert.status}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="training-card">
        <div className="training-card-head">
          <div>
            <span className="training-card-kicker">Historique</span>
            <h3>Formations terminées</h3>
          </div>
        </div>

        <div className="completed-training-grid">
          {completedTrainings.map((item) => (
            <div key={item.title} className="completed-training-card">
              <h4 className="completed-training-title">{item.title}</h4>
              <p className="completed-training-provider">{item.provider}</p>

              <div className="completed-training-footer">
                <span className="completed-training-date">{item.date}</span>
                <span className="completed-training-result">{item.result}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}