import React, { useEffect, useRef, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import "./DashboardLayout.css";
import companyLogo from "../assets/company-logo.png";

export default function DashboardLayout() {
  const userIdentifier = localStorage.getItem("userIdentifier") || "admin";
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userIdentifier");
    navigate("/");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const pageTitleMap = {
    "/dashboard": "Dashboard",
    "/dashboard/statistics": "Statistique",
    "/dashboard/bu": "BU",
    "/dashboard/services": "Services",
    "/dashboard/podium": "Podium",
    "/dashboard/training": "Formation",
    "/dashboard/contact": "Contact",
    "/dashboard/permissions": "Permissions",
    "/dashboard/attendance": "Absences",
    "/dashboard/audit": "Audit",
  };

  const currentTitle = pageTitleMap[location.pathname] || "Dashboard";

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <div className="sidebar-top">
          <div className="sidebar-logo-box">
            <img src={companyLogo} alt="Septeo Logo" className="sidebar-logo" />
          </div>
        </div>

        <nav className="sidebar-nav">
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) =>
              `sidebar-nav-item ${isActive ? "active" : ""}`
            }
          >
            <span className="sidebar-icon">⌂</span>
            <span className="sidebar-label">Dashboard</span>
          </NavLink>

          <NavLink
            to="/dashboard/statistics"
            className={({ isActive }) =>
              `sidebar-nav-item ${isActive ? "active" : ""}`
            }
          >
            <span className="sidebar-icon">◔</span>
            <span className="sidebar-label">Statistique</span>
          </NavLink>

           <NavLink
        to="/dashboard/attendance"
      className={({ isActive }) =>
        `sidebar-nav-item ${isActive ? "active" : ""}`
       }
     >
      <span className="sidebar-icon">◌</span>
      <span className="sidebar-label">Absences</span>
        </NavLink>

          <NavLink
            to="/dashboard/bu"
            className={({ isActive }) =>
              `sidebar-nav-item ${isActive ? "active" : ""}`
            }
          >
            <span className="sidebar-icon">▣</span>
            <span className="sidebar-label">BU</span>
          </NavLink>

          <NavLink
            to="/dashboard/services"
            className={({ isActive }) =>
              `sidebar-nav-item ${isActive ? "active" : ""}`
            }
          >
            <span className="sidebar-icon">✦</span>
            <span className="sidebar-label">Services</span>
          </NavLink>

<NavLink
  to="/dashboard/podium"
  className={({ isActive }) =>
    `sidebar-nav-item ${isActive ? "active" : ""}`
  }
>
  <span className="sidebar-icon">✦</span>
  <span className="sidebar-label">Podium performances</span>
</NavLink>

<NavLink
  to="/dashboard/training"
  className={({ isActive }) =>
    `sidebar-nav-item ${isActive ? "active" : ""}`
  }
>
  <span className="sidebar-icon">◉</span>
  <span className="sidebar-label">Formations et certifs</span>
</NavLink>

<NavLink
  to="/dashboard/permissions"
  className={({ isActive }) =>
    `sidebar-nav-item ${isActive ? "active" : ""}`
  }
>
  <span className="sidebar-icon">⚙</span>
  <span className="sidebar-label">Permissions</span>
</NavLink>

<NavLink
  to="/dashboard/audit"
  className={({ isActive }) =>
    `sidebar-nav-item ${isActive ? "active" : ""}`
  }
>
  <span className="sidebar-icon">◈</span>
  <span className="sidebar-label">Audit</span>
</NavLink>


          <NavLink
            to="/dashboard/contact"
            className={({ isActive }) =>
              `sidebar-nav-item ${isActive ? "active" : ""}`
            }
          >
            <span className="sidebar-icon">✉</span>
            <span className="sidebar-label">Contact</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <p className="sidebar-footer-title">Septeo Dashboard</p>
          <p className="sidebar-footer-text">Interface moderne et cohérente</p>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <div className="dashboard-search-wrapper">
            <span className="search-icon">⌕</span>
            <input
              type="text"
              placeholder={`Rechercher dans ${currentTitle}...`}
              className="dashboard-search-input"
            />
          </div>

          <div className="dashboard-user-menu" ref={dropdownRef}>
            <button
              className="user-avatar-button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <div className="user-avatar-circle">
                {userIdentifier.charAt(0).toUpperCase()}
              </div>

              <div className="user-avatar-info">
                <span className="user-name">{userIdentifier}</span>
                <span className="user-role">Administrateur</span>
              </div>

              <span className="user-dropdown-arrow">⌄</span>
            </button>

            {isDropdownOpen && (
              <div className="user-dropdown-menu">
                <button
  className="user-dropdown-item"
  onClick={() => {
    setIsDropdownOpen(false);
    navigate("/dashboard/profile");
  }}
>
  Gérer mon profil
</button>
                <button className="user-dropdown-item">Paramètres</button>
                <button
                  className="user-dropdown-item logout-item"
                  onClick={handleLogout}
                >
                  Déconnexion
                </button>
              </div>
            )}
          </div>
        </header>

        <section className="dashboard-page-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}