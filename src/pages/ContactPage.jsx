import React from "react";
import "../pagesStyles/ContactPage.css";

export default function ContactPage() {
  return (
    <div className="simple-page-card">
      <span className="simple-page-badge">Contact</span>
      <h1 className="simple-page-title">Page Contact</h1>
      <p className="simple-page-text">
        Cette page affichera les contacts, les informations de communication et
        les échanges utiles.
      </p>
    </div>
  );
}