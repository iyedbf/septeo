import React from "react";
import "../pagesStyles/AttendancePage.css";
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

export default function AttendancePage() {
  const collaborator = {
    name: "Wassim Karray",
    team: "Administration",
    absenceCount: 8,
    absenteeismRate: "3.4%",
    workedDays: 212,
    teamAverage: "4.1%",
  };

  const monthlyPresenceData = [
    { month: "Jan", presence: 95, absenceRate: 2.1 },
    { month: "Fév", presence: 93, absenceRate: 3.2 },
    { month: "Mar", presence: 96, absenceRate: 1.8 },
    { month: "Avr", presence: 91, absenceRate: 4.5 },
    { month: "Mai", presence: 94, absenceRate: 2.9 },
    { month: "Juin", presence: 92, absenceRate: 3.8 },
  ];

  const absenceTypeData = [
    { type: "Congé", count: 4 },
    { type: "Maladie", count: 2 },
    { type: "Autorisation", count: 1 },
    { type: "Retard", count: 1 },
  ];

  const absencesTable = [
    {
      date: "2026-01-12",
      type: "Congé",
      duration: "1 jour",
      status: "Validé",
      comment: "Congé annuel",
    },
    {
      date: "2026-02-03",
      type: "Maladie",
      duration: "2 jours",
      status: "Validé",
      comment: "Arrêt médical",
    },
    {
      date: "2026-03-18",
      type: "Autorisation",
      duration: "Demi-journée",
      status: "Validé",
      comment: "Démarche administrative",
    },
    {
      date: "2026-04-07",
      type: "Retard",
      duration: "30 min",
      status: "Signalé",
      comment: "Retard de transport",
    },
    {
      date: "2026-05-22",
      type: "Congé",
      duration: "1 jour",
      status: "Validé",
      comment: "Congé exceptionnel",
    },
  ];

  const kpis = [
    {
      title: "Nombre d’absences",
      value: collaborator.absenceCount,
      subtitle: "Total sur la période",
      className: "attendance-kpi-orange",
    },
    {
      title: "Taux d’absentéisme",
      value: collaborator.absenteeismRate,
      subtitle: "Période actuelle",
      className: "attendance-kpi-purple",
    },
    {
      title: "Jours travaillés",
      value: collaborator.workedDays,
      subtitle: "Depuis le début d’année",
      className: "attendance-kpi-teal",
    },
    {
      title: "Moyenne équipe",
      value: collaborator.teamAverage,
      subtitle: "Comparaison équipe",
      className: "attendance-kpi-blue",
    },
  ];

  return (
    <div className="attendance-page">
      <section className="attendance-hero-card">
        <div>
          <span className="attendance-badge">Absences & présence</span>
          <h1 className="attendance-title">Suivi de présence</h1>
          <p className="attendance-subtitle">
            Visualisez les absences, la présence mensuelle, les types
            d’absence et la comparaison du collaborateur avec la moyenne de son équipe.
          </p>
        </div>

        <div className="attendance-highlight-card">
          <span className="attendance-highlight-label">Collaborateur</span>
          <strong className="attendance-highlight-value">
            {collaborator.name}
          </strong>
          <span className="attendance-highlight-note">
            Équipe : {collaborator.team}
          </span>
        </div>
      </section>

      <section className="attendance-kpi-grid">
        {kpis.map((item) => (
          <div key={item.title} className={`attendance-kpi-card ${item.className}`}>
            <span className="attendance-kpi-title">{item.title}</span>
            <strong className="attendance-kpi-value">{item.value}</strong>
            <span className="attendance-kpi-subtitle">{item.subtitle}</span>
          </div>
        ))}
      </section>

      <section className="attendance-main-grid">
        <div className="attendance-card large-card">
          <div className="attendance-card-head">
            <div>
              <span className="attendance-card-kicker">Présence</span>
              <h3>Courbe mensuelle</h3>
            </div>
            <span className="attendance-chip">6 mois</span>
          </div>

          <div className="attendance-chart-wrap">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyPresenceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="presence"
                  stroke="#574d9d"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  name="Présence %"
                />
                <Line
                  type="monotone"
                  dataKey="absenceRate"
                  stroke="#fd794f"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  name="Taux absence %"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="attendance-card">
          <div className="attendance-card-head">
            <div>
              <span className="attendance-card-kicker">Répartition</span>
              <h3>Types d’absence</h3>
            </div>
          </div>

          <div className="attendance-chart-wrap small-chart">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={absenceTypeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="type" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#8c99fc" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="attendance-summary-grid">
        <div className="attendance-card">
          <div className="attendance-card-head">
            <div>
              <span className="attendance-card-kicker">Comparaison</span>
              <h3>Comparaison avec l’équipe</h3>
            </div>
          </div>

          <div className="attendance-comparison-list">
            <div className="attendance-comparison-item">
              <span>Taux collaborateur</span>
              <strong>{collaborator.absenteeismRate}</strong>
            </div>
            <div className="attendance-comparison-item">
              <span>Moyenne équipe</span>
              <strong>{collaborator.teamAverage}</strong>
            </div>
            <div className="attendance-comparison-item">
              <span>Écart</span>
              <strong>-0.7%</strong>
            </div>
            <div className="attendance-comparison-item">
              <span>Évaluation</span>
              <strong>Meilleur que la moyenne</strong>
            </div>
          </div>
        </div>

        <div className="attendance-card">
          <div className="attendance-card-head">
            <div>
              <span className="attendance-card-kicker">Synthèse</span>
              <h3>Résumé de présence</h3>
            </div>
          </div>

          <div className="attendance-comparison-list">
            <div className="attendance-comparison-item">
              <span>Présence moyenne</span>
              <strong>93.5%</strong>
            </div>
            <div className="attendance-comparison-item">
              <span>Absence la plus fréquente</span>
              <strong>Congé</strong>
            </div>
            <div className="attendance-comparison-item">
              <span>Période la plus stable</span>
              <strong>Mars</strong>
            </div>
            <div className="attendance-comparison-item">
              <span>Statut global</span>
              <strong>Très satisfaisant</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="attendance-card">
        <div className="attendance-card-head">
          <div>
            <span className="attendance-card-kicker">Historique</span>
            <h3>Tableau des absences</h3>
          </div>
        </div>

        <div className="attendance-table-wrap">
          <table className="attendance-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Durée</th>
                <th>Statut</th>
                <th>Commentaire</th>
              </tr>
            </thead>
            <tbody>
              {absencesTable.map((item, index) => (
                <tr key={index}>
                  <td>{item.date}</td>
                  <td>{item.type}</td>
                  <td>{item.duration}</td>
                  <td>
                    <span className="attendance-status-pill">{item.status}</span>
                  </td>
                  <td>{item.comment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}