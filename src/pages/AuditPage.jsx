import React, { useMemo, useState } from "react";
import "../pagesStyles/AuditPage.css";

export default function AuditPage() {
  const auditLogs = [
    {
      id: 1,
      user: "Sarra Ben Amor",
      role: "Super Admin",
      action: "Modification",
      objectType: "Profil collaborateur",
      objectName: "Wassim Karray",
      oldValue: "Manager",
      newValue: "Super Admin",
      date: "2026-06-21",
      time: "09:12",
    },
    {
      id: 2,
      user: "Wassim Karray",
      role: "Manager",
      action: "Consultation",
      objectType: "Statistique",
      objectName: "Rim Ben Ali",
      oldValue: "-",
      newValue: "-",
      date: "2026-06-21",
      time: "10:04",
    },
    {
      id: 3,
      user: "Mehdi Khemiri",
      role: "Manager",
      action: "Ajout",
      objectType: "Formation",
      objectName: "Communication professionnelle",
      oldValue: "-",
      newValue: "Formation ajoutée",
      date: "2026-06-20",
      time: "14:27",
    },
    {
      id: 4,
      user: "Sarra Ben Amor",
      role: "Super Admin",
      action: "Suppression",
      objectType: "Permission",
      objectName: "Accès export",
      oldValue: "Autorisé",
      newValue: "Supprimé",
      date: "2026-06-20",
      time: "16:02",
    },
    {
      id: 5,
      user: "Alya Tounsi",
      role: "Collaborateur",
      action: "Consultation",
      objectType: "Profil",
      objectName: "Mon profil",
      oldValue: "-",
      newValue: "-",
      date: "2026-06-19",
      time: "11:48",
    },
    {
      id: 6,
      user: "Sarra Ben Amor",
      role: "Super Admin",
      action: "Modification",
      objectType: "Objectif",
      objectName: "Objectif qualité",
      oldValue: "90%",
      newValue: "95%",
      date: "2026-06-19",
      time: "15:16",
    },
    {
      id: 7,
      user: "Wassim Karray",
      role: "Manager",
      action: "Modification",
      objectType: "Absence",
      objectName: "Congé annuel",
      oldValue: "En attente",
      newValue: "Validé",
      date: "2026-06-18",
      time: "08:42",
    },
  ];

  const [selectedUser, setSelectedUser] = useState("Tous");
  const [selectedAction, setSelectedAction] = useState("Toutes");
  const [selectedDate, setSelectedDate] = useState("");

  const users = ["Tous", ...new Set(auditLogs.map((log) => log.user))];
  const actions = ["Toutes", ...new Set(auditLogs.map((log) => log.action))];

  const filteredLogs = useMemo(() => {
    return auditLogs.filter((log) => {
      const userMatch = selectedUser === "Tous" || log.user === selectedUser;
      const actionMatch =
        selectedAction === "Toutes" || log.action === selectedAction;
      const dateMatch = !selectedDate || log.date === selectedDate;

      return userMatch && actionMatch && dateMatch;
    });
  }, [auditLogs, selectedUser, selectedAction, selectedDate]);

  const stats = [
    {
      title: "Actions totales",
      value: auditLogs.length,
      subtitle: "Historique disponible",
      className: "audit-kpi-purple",
    },
    {
      title: "Modifications",
      value: auditLogs.filter((log) => log.action === "Modification").length,
      subtitle: "Actions sensibles",
      className: "audit-kpi-orange",
    },
    {
      title: "Consultations",
      value: auditLogs.filter((log) => log.action === "Consultation").length,
      subtitle: "Accès aux données",
      className: "audit-kpi-teal",
    },
    {
      title: "Rôles impliqués",
      value: new Set(auditLogs.map((log) => log.role)).size,
      subtitle: "Super Admin / Manager / Collaborateur",
      className: "audit-kpi-blue",
    },
  ];

  return (
    <div className="audit-page">
      <section className="audit-hero-card">
        <div>
          <span className="audit-badge">Audit & Traçabilité</span>
          <h1 className="audit-title">Suivi des actions sensibles</h1>
          <p className="audit-subtitle">
            Consultez les traces d’activité, les modifications, les accès et les
            actions réalisées sur les données sensibles RH pour garantir la
            conformité et la sécurité.
          </p>
        </div>

        <div className="audit-highlight-card">
          <span className="audit-highlight-label">Conformité</span>
          <strong className="audit-highlight-value">Traçabilité active</strong>
          <span className="audit-highlight-note">
            Suivi complet des actions utilisateurs
          </span>
        </div>
      </section>

      <section className="audit-kpi-grid">
        {stats.map((item) => (
          <div key={item.title} className={`audit-kpi-card ${item.className}`}>
            <span className="audit-kpi-title">{item.title}</span>
            <strong className="audit-kpi-value">{item.value}</strong>
            <span className="audit-kpi-subtitle">{item.subtitle}</span>
          </div>
        ))}
      </section>

      <section className="audit-filters-card">
        <div className="audit-filters-head">
          <div>
            <span className="audit-kicker">Filtres</span>
            <h3>Recherche dans les logs</h3>
          </div>
        </div>

        <div className="audit-filters-grid">
          <div className="audit-filter-box">
            <label className="audit-filter-label">Utilisateur</label>
            <select
              className="audit-select"
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
            >
              {users.map((user) => (
                <option key={user} value={user}>
                  {user}
                </option>
              ))}
            </select>
          </div>

          <div className="audit-filter-box">
            <label className="audit-filter-label">Action</label>
            <select
              className="audit-select"
              value={selectedAction}
              onChange={(e) => setSelectedAction(e.target.value)}
            >
              {actions.map((action) => (
                <option key={action} value={action}>
                  {action}
                </option>
              ))}
            </select>
          </div>

          <div className="audit-filter-box">
            <label className="audit-filter-label">Date</label>
            <input
              type="date"
              className="audit-date-input"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          <div className="audit-filter-box reset-box">
            <button
              className="audit-reset-btn"
              onClick={() => {
                setSelectedUser("Tous");
                setSelectedAction("Toutes");
                setSelectedDate("");
              }}
            >
              Réinitialiser
            </button>
          </div>
        </div>
      </section>

      <section className="audit-table-card">
        <div className="audit-table-head">
          <div>
            <span className="audit-kicker">Journal</span>
            <h3>Tableau d’audit</h3>
          </div>
          <span className="audit-table-count">
            {filteredLogs.length} élément(s)
          </span>
        </div>

        <div className="audit-table-wrap">
          <table className="audit-table">
            <thead>
              <tr>
                <th>Utilisateur</th>
                <th>Rôle</th>
                <th>Action</th>
                <th>Objet</th>
                <th>Élément</th>
                <th>Ancienne valeur</th>
                <th>Nouvelle valeur</th>
                <th>Date</th>
                <th>Heure</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <tr key={log.id}>
                  <td>{log.user}</td>
                  <td>
                    <span className="audit-role-pill">{log.role}</span>
                  </td>
                  <td>
                    <span className={`audit-action-pill action-${log.action.toLowerCase()}`}>
                      {log.action}
                    </span>
                  </td>
                  <td>{log.objectType}</td>
                  <td>{log.objectName}</td>
                  <td>{log.oldValue}</td>
                  <td>{log.newValue}</td>
                  <td>{log.date}</td>
                  <td>{log.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}