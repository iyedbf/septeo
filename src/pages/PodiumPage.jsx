import React from "react";
import "../pagesStyles/PodiumPage.css";

export default function PodiumPage() {
  const podiumData = [
    {
      rank: 2,
      name: "Sarra Ben Amor",
      role: "Responsable administratif",
      score: "94%",
      objectives: "12 / 13 objectifs atteints",
      calls: 128,
      quality: "96%",
      badge: "Très performante",
      avatar: "S",
    },
    {
      rank: 1,
      name: "Wassim Karray",
      role: "Gestionnaire dossiers",
      score: "98%",
      objectives: "14 / 14 objectifs atteints",
      calls: 146,
      quality: "99%",
      badge: "Membre du mois",
      avatar: "W",
    },
    {
      rank: 3,
      name: "Rim Ben Ali",
      role: "Assistante administrative",
      score: "91%",
      objectives: "11 / 13 objectifs atteints",
      calls: 117,
      quality: "94%",
      badge: "Excellente progression",
      avatar: "R",
    },
  ];

  const monthlyStats = [
    {
      label: "Objectifs atteints",
      value: "92%",
    },
    {
      label: "Performance moyenne",
      value: "95%",
    },
    {
      label: "Qualité de service",
      value: "97%",
    },
    {
      label: "Équipe évaluée",
      value: "24 membres",
    },
  ];

  return (
    <div className="podium-page">
      <section className="podium-hero-card">
        <div>
          <span className="podium-badge">Classement mensuel</span>
          <h1 className="podium-title">Podium des performances</h1>
          <p className="podium-subtitle">
            Découvrez les collaborateurs les plus performants du mois selon les
            objectifs atteints, la qualité de service et les indicateurs clés.
          </p>
        </div>

        <div className="podium-highlight-box">
          <span className="highlight-label">Top du mois</span>
          <strong className="highlight-value">Wassim Karray</strong>
          <span className="highlight-note">14 / 14 objectifs atteints</span>
        </div>
      </section>

      <section className="podium-stats-grid">
        {monthlyStats.map((item) => (
          <div key={item.label} className="podium-stat-card">
            <span className="podium-stat-label">{item.label}</span>
            <strong className="podium-stat-value">{item.value}</strong>
          </div>
        ))}
      </section>

      <section className="podium-main-card">
        <div className="podium-main-head">
          <div>
            <span className="podium-section-kicker">Top 3</span>
            <h2>Meilleurs collaborateurs</h2>
          </div>
        </div>

        <div className="podium-stage">
          <div className="podium-column second-place">
            <div className="podium-user-card">
              <div className="podium-avatar">{podiumData[0].avatar}</div>
              <h3>{podiumData[0].name}</h3>
              <p>{podiumData[0].role}</p>
              <span className="podium-user-badge">{podiumData[0].badge}</span>
            </div>

            <div className="podium-block podium-block-second">
              <span className="podium-rank">2</span>
            </div>

            <div className="podium-metrics">
              <div className="metric-item">
                <span>Score</span>
                <strong>{podiumData[0].score}</strong>
              </div>
              <div className="metric-item">
                <span>Objectifs</span>
                <strong>{podiumData[0].objectives}</strong>
              </div>
              <div className="metric-item">
                <span>Appels</span>
                <strong>{podiumData[0].calls}</strong>
              </div>
              <div className="metric-item">
                <span>Qualité</span>
                <strong>{podiumData[0].quality}</strong>
              </div>
            </div>
          </div>

          <div className="podium-column first-place">
            <div className="podium-user-card featured-card">
              <div className="podium-crown">👑</div>
              <div className="podium-avatar featured-avatar">
                {podiumData[1].avatar}
              </div>
              <h3>{podiumData[1].name}</h3>
              <p>{podiumData[1].role}</p>
              <span className="podium-user-badge featured-badge">
                {podiumData[1].badge}
              </span>
            </div>

            <div className="podium-block podium-block-first">
              <span className="podium-rank">1</span>
            </div>

            <div className="podium-metrics">
              <div className="metric-item">
                <span>Score</span>
                <strong>{podiumData[1].score}</strong>
              </div>
              <div className="metric-item">
                <span>Objectifs</span>
                <strong>{podiumData[1].objectives}</strong>
              </div>
              <div className="metric-item">
                <span>Appels</span>
                <strong>{podiumData[1].calls}</strong>
              </div>
              <div className="metric-item">
                <span>Qualité</span>
                <strong>{podiumData[1].quality}</strong>
              </div>
            </div>
          </div>

          <div className="podium-column third-place">
            <div className="podium-user-card">
              <div className="podium-avatar">{podiumData[2].avatar}</div>
              <h3>{podiumData[2].name}</h3>
              <p>{podiumData[2].role}</p>
              <span className="podium-user-badge">{podiumData[2].badge}</span>
            </div>

            <div className="podium-block podium-block-third">
              <span className="podium-rank">3</span>
            </div>

            <div className="podium-metrics">
              <div className="metric-item">
                <span>Score</span>
                <strong>{podiumData[2].score}</strong>
              </div>
              <div className="metric-item">
                <span>Objectifs</span>
                <strong>{podiumData[2].objectives}</strong>
              </div>
              <div className="metric-item">
                <span>Appels</span>
                <strong>{podiumData[2].calls}</strong>
              </div>
              <div className="metric-item">
                <span>Qualité</span>
                <strong>{podiumData[2].quality}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}