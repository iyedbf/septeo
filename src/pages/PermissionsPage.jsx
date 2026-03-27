import React, { useState } from "react";
import "../pagesStyles/PermissionsPage.css";

export default function PermissionsPage() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Sarra Ben Amor",
      email: "sarra.benamor@company.com",
      team: "Administration",
      role: "Super Admin",
      avatar: "S",
    },
    {
      id: 2,
      name: "Wassim Karray",
      email: "wassim.karray@company.com",
      team: "Administration",
      role: "Manager",
      avatar: "W",
    },
    {
      id: 3,
      name: "Rim Ben Ali",
      email: "rim.benali@company.com",
      team: "Administration",
      role: "Collaborateur",
      avatar: "R",
    },
    {
      id: 4,
      name: "Alya Tounsi",
      email: "alya.tounsi@company.com",
      team: "Support",
      role: "Collaborateur",
      avatar: "A",
    },
    {
      id: 5,
      name: "Mehdi Khemiri",
      email: "mehdi.khemiri@company.com",
      team: "Support",
      role: "Manager",
      avatar: "M",
    },
  ]);

  const roles = ["Super Admin", "Manager", "Collaborateur"];

  const handleRoleChange = (userId, newRole) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === userId ? { ...user, role: newRole } : user
      )
    );
  };

  const roleCards = [
    {
      title: "Super Admin",
      icon: "👑",
      description:
        "Peut tout voir et tout contrôler. Accède à toutes les pages des managers et des collaborateurs.",
      rights: [
        "Voir toutes les pages",
        "Gérer les utilisateurs",
        "Modifier les rôles",
        "Contrôler toutes les équipes",
      ],
      className: "role-superadmin",
    },
    {
      title: "Manager",
      icon: "🧩",
      description:
        "Peut consulter et gérer uniquement les pages des collaborateurs rattachés à son équipe.",
      rights: [
        "Voir son équipe",
        "Suivre les collaborateurs",
        "Accéder aux pages d’équipe",
        "Pilotage limité au périmètre équipe",
      ],
      className: "role-manager",
    },
    {
      title: "Collaborateur",
      icon: "👤",
      description:
        "Peut consulter uniquement ses propres pages et ses informations personnelles.",
      rights: [
        "Voir son profil",
        "Voir ses formations",
        "Voir ses informations",
        "Pas d’accès aux autres membres",
      ],
      className: "role-collaborator",
    },
  ];

  return (
    <div className="permissions-page">
      <section className="permissions-hero-card">
        <div>
          <span className="permissions-badge">Permissions</span>
          <h1 className="permissions-title">Gestion des utilisateurs et des rôles</h1>
          <p className="permissions-subtitle">
            Gérez les niveaux d’accès selon les rôles et définissez les droits
            de consultation et de contrôle des utilisateurs.
          </p>
        </div>

        <div className="permissions-summary-card">
          <span className="permissions-summary-label">Utilisateurs</span>
          <strong className="permissions-summary-value">{users.length}</strong>
          <span className="permissions-summary-note">Rôles gérables par le Super Admin</span>
        </div>
      </section>

      <section className="roles-grid">
        {roleCards.map((role) => (
          <div key={role.title} className={`role-card ${role.className}`}>
            <div className="role-card-head">
              <div className="role-icon">{role.icon}</div>
              <div>
                <h3 className="role-title">{role.title}</h3>
                <p className="role-description">{role.description}</p>
              </div>
            </div>

            <div className="role-rights-list">
              {role.rights.map((right) => (
                <div key={right} className="role-right-item">
                  <span className="role-right-check">✓</span>
                  <span>{right}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="permissions-users-card">
        <div className="permissions-users-head">
          <div>
            <span className="permissions-kicker">Utilisateurs</span>
            <h3>Gestion des rôles</h3>
          </div>
        </div>

        <div className="users-table-wrap">
          {users.map((user) => (
            <div key={user.id} className="user-row-card">
              <div className="user-row-left">
                <div className="user-avatar-box">{user.avatar}</div>

                <div>
                  <h4 className="user-name">{user.name}</h4>
                  <p className="user-email">{user.email}</p>
                </div>
              </div>

              <div className="user-team-box">
                <span className="user-team-label">Équipe</span>
                <strong className="user-team-value">{user.team}</strong>
              </div>

              <div className="user-role-box">
                <span className="user-role-label">Rôle actuel</span>
                <strong className="user-role-value">{user.role}</strong>
              </div>

              <div className="user-select-box">
                <label className="user-select-label">Changer le rôle</label>
                <select
                  className="role-select"
                  value={user.role}
                  onChange={(e) => handleRoleChange(user.id, e.target.value)}
                >
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}