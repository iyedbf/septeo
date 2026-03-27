import React, { useState } from "react";
import "../pagesStyles/DashboardHomePage.css";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

export default function DashboardHomePage() {
  const userIdentifier = localStorage.getItem("userIdentifier") || "admin";
  const [activeFilter, setActiveFilter] = useState("Mensuel");

  const filters = ["Aujourd’hui", "Hebdomadaire", "Mensuel", "Annuel"];

  const lineData = [
    { month: "Jan", appels: 980, satisfaction: 72 },
    { month: "Fév", appels: 1120, satisfaction: 76 },
    { month: "Mar", appels: 1250, satisfaction: 79 },
    { month: "Avr", appels: 1180, satisfaction: 81 },
    { month: "Mai", appels: 1360, satisfaction: 84 },
    { month: "Juin", appels: 1469, satisfaction: 88 },
  ];

  const barData = [
    { name: "Support", value: 82 },
    { name: "Services", value: 67 },
    { name: "BU", value: 74 },
    { name: "Contact", value: 91 },
    { name: "Admin", value: 63 },
  ];

  const kpis = [
    {
      title: "Appels traités",
      value: "1469",
      target: "Objectif : 1400",
      trend: "+3,8%",
      status: "Très bon",
      colorClass: "kpi-dark",
      icon: "📞",
    },
    {
      title: "Moyenne d'appels",
      value: "82",
      target: "Objectif : 81",
      trend: "+6",
      status: "Atteint",
      colorClass: "kpi-teal",
      icon: "👤",
    },
    {
      title: "Mise en attente",
      value: "00:32",
      target: "Objectif : 00:45",
      trend: "-00:07",
      status: "Atteint",
      colorClass: "kpi-orange",
      icon: "⏳",
    },
    {
      title: "Suivi après appel",
      value: "00:06",
      target: "Objectif : 00:35",
      trend: "-00:03",
      status: "Atteint",
      colorClass: "kpi-blue",
      icon: "⏱️",
    },
    {
      title: "Cotation",
      value: "100%",
      target: "Objectif : 85%",
      trend: "+1%",
      status: "Excellent",
      colorClass: "kpi-purple",
      icon: "🛡️",
    },
  ];

  return (
    <>
      <section className="dashboard-toolbar-grid">
        <div className="dashboard-filters-card">
          <div className="toolbar-header">
            <div>
              <p className="toolbar-kicker">Filtres</p>
              <h3 className="toolbar-title">filtre par date</h3>
            </div>
          </div>

          <div className="filters-row">
            {filters.map((filter) => (
              <button
                key={filter}
                className={`filter-chip ${
                  activeFilter === filter ? "active" : ""
                }`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="dashboard-notification-card">
          <div className="toolbar-header">
            <div>
              <p className="toolbar-kicker">Notifications</p>
              <h3 className="toolbar-title">Résumé rapide</h3>
            </div>
            <span className="notification-badge">3 nouvelles</span>
          </div>

          <div className="notification-list">
            <div className="notification-item">
              <div className="notification-dot dot-orange"></div>
              <div>
                <p className="notification-title">Rapport mensuel prêt</p>
                <span className="notification-time">Il y a 10 min</span>
              </div>
            </div>

            <div className="notification-item">
              <div className="notification-dot dot-blue"></div>
              <div>
                <p className="notification-title">Nouvelle mise à jour KPI</p>
                <span className="notification-time">Il y a 35 min</span>
              </div>
            </div>

            <div className="notification-item">
              <div className="notification-dot dot-teal"></div>
              <div>
                <p className="notification-title">Objectif de qualité atteint</p>
                <span className="notification-time">Aujourd’hui</span>
              </div>
            </div>
          </div>
        </div>
      </section>

     

      <section className="dashboard-top-info-grid">
        <div className="top-info-card user-summary-card">
          <div className="top-info-head">
            <span className="mini-badge">Profil</span>
          </div>

          <div className="user-summary-content">
            <div className="user-summary-avatar">
              {userIdentifier.charAt(0).toUpperCase()}
            </div>

            <div>
              <h3 className="user-summary-name">{userIdentifier}</h3>
              <p className="user-summary-role">Administrateur principal</p>
            </div>
          </div>

          <div className="user-summary-meta">
            <div className="mini-stat-box">
              <span className="mini-stat-label">Session</span>
              <strong className="mini-stat-value">Active</strong>
            </div>
            <div className="mini-stat-box">
              <span className="mini-stat-label">Dernière connexion</span>
              <strong className="mini-stat-value">Aujourd’hui</strong>
            </div>
          </div>
        </div>

        <div className="top-info-card quick-overview-card">
          <div className="top-info-head">
            <span className="mini-badge">Résumé rapide</span>
          </div>

          <div className="quick-overview-grid">
            <div className="overview-item">
              <span className="overview-label">Performance</span>
              <strong className="overview-value">5,0 / 5</strong>
            </div>
            <div className="overview-item">
              <span className="overview-label">Objectifs atteints</span>
              <strong className="overview-value">92%</strong>
            </div>
            <div className="overview-item">
              <span className="overview-label">Demandes traitées</span>
              <strong className="overview-value">248</strong>
            </div>
            <div className="overview-item">
              <span className="overview-label">Taux de qualité</span>
              <strong className="overview-value">97%</strong>
            </div>
          </div>
        </div>

        <div className="top-info-card quick-actions-card">
          <div className="top-info-head">
            <span className="mini-badge">Actions rapides</span>
          </div>

          <div className="quick-actions-list">
            <button className="quick-action-btn">Voir les statistiques</button>
            <button className="quick-action-btn">Gérer les services</button>
            <button className="quick-action-btn">Contacter un responsable</button>
          </div>
        </div>
      </section>

      <section className="kpi-grid">
        {kpis.map((item) => (
          <div key={item.title} className={`kpi-card ${item.colorClass}`}>
            <div className="kpi-icon">{item.icon}</div>
            <h3 className="kpi-title">{item.title}</h3>
            <div className="kpi-value">{item.value}</div>
            <p className="kpi-target">{item.target}</p>
            <div className="kpi-footer">
              <span className="kpi-trend">{item.trend}</span>
              <span className="kpi-status">{item.status}</span>
            </div>
          </div>
        ))}
      </section>

      <section className="dashboard-analytics-grid">
        <div className="analytics-card large-card">
          <div className="section-head">
            <div>
              <p className="section-kicker">Analyse</p>
              <h3>Évolution mensuelle</h3>
            </div>
            <span className="section-chip">{activeFilter}</span>
          </div>

          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="appels"
                  stroke="#574d9d"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="satisfaction"
                  stroke="#fd794f"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="analytics-card">
          <div className="section-head">
            <div>
              <p className="section-kicker">Performance</p>
              <h3>Répartition par service</h3>
            </div>
          </div>

          <div className="chart-wrap small-chart">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#8c99fc" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="dashboard-bottom-grid">
        <div className="analytics-card">
          <div className="section-head">
            <div>
              <p className="section-kicker">Objectifs</p>
              <h3>Performance globale</h3>
            </div>
            <span className="score-badge">5,0 / 5</span>
          </div>

          <div className="progress-list">
            <div className="progress-row">
              <div className="progress-top">
                <span>Qualité de service</span>
                <span>92%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill fill-one"></div>
              </div>
            </div>

            <div className="progress-row">
              <div className="progress-top">
                <span>Respect des délais</span>
                <span>86%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill fill-two"></div>
              </div>
            </div>

            <div className="progress-row">
              <div className="progress-top">
                <span>Satisfaction client</span>
                <span>94%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill fill-three"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="analytics-card">
          <div className="section-head">
            <div>
              <p className="section-kicker">Activité</p>
              <h3>Dernières mises à jour</h3>
            </div>
          </div>

          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-dot dot-orange"></div>
              <div>
                <p className="activity-title">Rapport mensuel généré</p>
                <span className="activity-time">Il y a 10 min</span>
              </div>
            </div>

            <div className="activity-item">
              <div className="activity-dot dot-blue"></div>
              <div>
                <p className="activity-title">Nouvelle mise à jour des KPI</p>
                <span className="activity-time">Il y a 35 min</span>
              </div>
            </div>

            <div className="activity-item">
              <div className="activity-dot dot-teal"></div>
              <div>
                <p className="activity-title">Objectif de cotation atteint</p>
                <span className="activity-time">Aujourd’hui</span>
              </div>
            </div>

            <div className="activity-item">
              <div className="activity-dot dot-purple"></div>
              <div>
                <p className="activity-title">Synchronisation des services terminée</p>
                <span className="activity-time">Aujourd’hui</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}