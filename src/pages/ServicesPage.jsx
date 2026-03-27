import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../pagesStyles/ServicesPage.css";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
} from "recharts";

export default function ServicesPage() {
  const navigate = useNavigate();

  const servicesData = [
    {
      id: 1,
      name: "DIRECTION",
      code: "DIR",
      collaboratorsCount: 19,
      badgeClass: "badge-blue",
      director: {
        name: "Manel Mardessi",
        role: "Directeur Général",
        photo:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop",
      },
      collaborators: [
        { name: "Amine Trabelsi", role: "Assistant de direction" },
        { name: "Lina Jlassi", role: "Chargée de coordination" },
        { name: "Sami Khélifi", role: "Responsable planning" },
        { name: "Nour Ben Salem", role: "Analyste organisation" },
      ],
      description:
        "Pilotage global, coordination stratégique et suivi des orientations du groupe.",
      stats: [
        { label: "Jan", value: 12 },
        { label: "Fév", value: 15 },
        { label: "Mar", value: 13 },
        { label: "Avr", value: 17 },
        { label: "Mai", value: 18 },
        { label: "Juin", value: 19 },
      ],
      indicators: {
        satisfaction: "96%",
        tickets: 42,
        performance: "Élevée",
      },
    },
    {
      id: 2,
      name: "D&S Admin",
      code: "LTG",
      collaboratorsCount: 54,
      badgeClass: "badge-green",
      director: {
        name: "Yassine Gharbi",
        role: "Directeur Administration",
        photo:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop",
      },
      collaborators: [
        { name: "Sarra Ben Amor", role: "Responsable administratif" },
        { name: "Wassim Karray", role: "Gestionnaire dossiers" },
        { name: "Rim Ben Ali", role: "Assistante administrative" },
        { name: "Moez Saidi", role: "Coordinateur support" },
        { name: "Alya Tounsi", role: "Agent administratif" },
      ],
      description:
        "Gestion administrative, support opérationnel et traitement des flux internes.",
      stats: [
        { label: "Jan", value: 40 },
        { label: "Fév", value: 44 },
        { label: "Mar", value: 46 },
        { label: "Avr", value: 49 },
        { label: "Mai", value: 51 },
        { label: "Juin", value: 54 },
      ],
      indicators: {
        satisfaction: "94%",
        tickets: 126,
        performance: "Très bonne",
      },
    },
    {
      id: 3,
      name: "D&S Accueil Tél",
      code: "LTA",
      collaboratorsCount: 89,
      badgeClass: "badge-red",
      director: {
        name: "Rania Chebbi",
        role: "Responsable accueil téléphonique",
        photo:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=300&auto=format&fit=crop",
      },
      collaborators: [
        { name: "Marwen Sassi", role: "Téléconseiller" },
        { name: "Hiba Zaier", role: "Chargée d’accueil" },
        { name: "Firas Ben Hmida", role: "Téléopérateur" },
        { name: "Ines Ferjani", role: "Superviseur plateau" },
        { name: "Sahar Hamdi", role: "Chargée relation client" },
      ],
      description:
        "Gestion des appels entrants, accueil téléphonique et orientation des demandes.",
      stats: [
        { label: "Jan", value: 70 },
        { label: "Fév", value: 73 },
        { label: "Mar", value: 76 },
        { label: "Avr", value: 81 },
        { label: "Mai", value: 85 },
        { label: "Juin", value: 89 },
      ],
      indicators: {
        satisfaction: "91%",
        tickets: 210,
        performance: "Bonne",
      },
    },
    {
      id: 4,
      name: "SEPTEO SERVICES",
      code: "TR",
      collaboratorsCount: 19,
      badgeClass: "badge-yellow",
      director: {
        name: "Ahmed Khlifi",
        role: "Directeur Services",
        photo:
          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300&auto=format&fit=crop",
      },
      collaborators: [
        { name: "Salma Nouiri", role: "Chef de service" },
        { name: "Hatem Jaziri", role: "Chargé opérations" },
        { name: "Meriem Ben Youssef", role: "Gestionnaire service" },
      ],
      description:
        "Coordination des services transverses et accompagnement des besoins métiers.",
      stats: [
        { label: "Jan", value: 14 },
        { label: "Fév", value: 15 },
        { label: "Mar", value: 16 },
        { label: "Avr", value: 17 },
        { label: "Mai", value: 18 },
        { label: "Juin", value: 19 },
      ],
      indicators: {
        satisfaction: "93%",
        tickets: 38,
        performance: "Stable",
      },
    },
    {
      id: 5,
      name: "D&S Transcription",
      code: "LT",
      collaboratorsCount: 47,
      badgeClass: "badge-cyan",
      director: {
        name: "Nadia Rekik",
        role: "Responsable transcription",
        photo:
          "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop",
      },
      collaborators: [
        { name: "Malek Bouzid", role: "Transcripteur" },
        { name: "Aymen Baccar", role: "Coordinateur transcription" },
        { name: "Nesrine Siala", role: "Relectrice qualité" },
        { name: "Houssem Gdiri", role: "Agent de traitement" },
      ],
      description:
        "Transcription, contrôle qualité documentaire et gestion des contenus traités.",
      stats: [
        { label: "Jan", value: 36 },
        { label: "Fév", value: 38 },
        { label: "Mar", value: 41 },
        { label: "Avr", value: 43 },
        { label: "Mai", value: 45 },
        { label: "Juin", value: 47 },
      ],
      indicators: {
        satisfaction: "95%",
        tickets: 88,
        performance: "Très bonne",
      },
    },
    {
      id: 6,
      name: "SUPPORT",
      code: "SP",
      collaboratorsCount: 164,
      badgeClass: "badge-gray",
      director: {
        name: "Walid Ben Salah",
        role: "Responsable support",
        photo:
          "https://images.unsplash.com/photo-1504257432389-52343af06ae3?q=80&w=300&auto=format&fit=crop",
      },
      collaborators: [
        { name: "Ons Triki", role: "Support niveau 1" },
        { name: "Mehdi Khemiri", role: "Support niveau 2" },
        { name: "Asma Ghariani", role: "Superviseur support" },
        { name: "Khalil Boussetta", role: "Technicien support" },
        { name: "Yasmine Bouslama", role: "Chargée assistance" },
        { name: "Skander Mhamdi", role: "Analyste support" },
      ],
      description:
        "Accompagnement des utilisateurs, assistance technique et résolution des incidents.",
      stats: [
        { label: "Jan", value: 130 },
        { label: "Fév", value: 136 },
        { label: "Mar", value: 142 },
        { label: "Avr", value: 149 },
        { label: "Mai", value: 156 },
        { label: "Juin", value: 164 },
      ],
      indicators: {
        satisfaction: "90%",
        tickets: 320,
        performance: "Forte activité",
      },
    },
    {
      id: 7,
      name: "R&D",
      code: "RD",
      collaboratorsCount: 49,
      badgeClass: "badge-dark",
      director: {
        name: "Karim Ayari",
        role: "Directeur R&D",
        photo:
          "https://images.unsplash.com/photo-1504593811423-6dd665756598?q=80&w=300&auto=format&fit=crop",
      },
      collaborators: [
        { name: "Syrine Hadded", role: "Product analyst" },
        { name: "Bilel Ben Romdhane", role: "Ingénieur recherche" },
        { name: "Mouna Ghorbel", role: "Chef innovation" },
        { name: "Ahmed Tlatli", role: "Développeur R&D" },
      ],
      description:
        "Innovation, recherche produit et conception de nouvelles solutions à forte valeur.",
      stats: [
        { label: "Jan", value: 34 },
        { label: "Fév", value: 36 },
        { label: "Mar", value: 39 },
        { label: "Avr", value: 43 },
        { label: "Mai", value: 46 },
        { label: "Juin", value: 49 },
      ],
      indicators: {
        satisfaction: "97%",
        tickets: 51,
        performance: "Excellente",
      },
    },
  ];

  const [search, setSearch] = useState("");
  const [selectedServiceId, setSelectedServiceId] = useState(servicesData[0].id);

  const filteredServices = useMemo(() => {
    return servicesData.filter(
      (service) =>
        service.name.toLowerCase().includes(search.toLowerCase()) ||
        service.code.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const selectedService =
    servicesData.find((service) => service.id === selectedServiceId) ||
    servicesData[0];

  const totalCollaborators = servicesData.reduce(
    (sum, service) => sum + service.collaboratorsCount,
    0
  );

  return (
    <div className="services-page">
      <div className="services-header-row">
        <div className="services-title-wrap">
          <div className="services-title-icon">▦</div>
          <div>
            <h1 className="services-page-title">Liste des services</h1>
            <p className="services-page-subtitle">
              Consultez les services, leurs responsables et leurs collaborateurs.
            </p>
          </div>
        </div>

        <div className="services-summary-card">
          <div className="services-summary-left">
            <span className="services-summary-icon">👥</span>
            <span className="services-summary-label">Collaborateurs</span>
          </div>
          <span className="services-summary-badge">{totalCollaborators}</span>
        </div>
      </div>

      <div className="services-layout-grid">
        <section className="services-left-column">
          <div className="services-search-card">
            <span className="services-search-icon">⌕</span>
            <input
              type="text"
              placeholder="Rechercher un service..."
              className="services-search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="services-list">
            {filteredServices.map((service) => (
              <button
                key={service.id}
                className={`service-list-card ${
                  selectedServiceId === service.id ? "active" : ""
                }`}
                onClick={() => setSelectedServiceId(service.id)}
              >
                <div className="service-list-main">
                  <h3 className="service-name">{service.name}</h3>
                  <p className="service-code">{service.code}</p>
                </div>

                <div className={`service-count-badge ${service.badgeClass}`}>
                  {service.collaboratorsCount}
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="services-right-column">
          <div className="service-detail-card">
            <div className="service-detail-top">
              <div>
                <span className="service-detail-badge">Service sélectionné</span>
                <h2 className="service-detail-title">{selectedService.name}</h2>
                <p className="service-detail-description">
                  {selectedService.description}
                </p>
              </div>

              <div className="service-code-box">{selectedService.code}</div>
            </div>

            <div className="service-detail-indicators">
              <div className="indicator-card">
                <span className="indicator-label">Satisfaction</span>
                <strong className="indicator-value">
                  {selectedService.indicators.satisfaction}
                </strong>
              </div>
              <div className="indicator-card">
                <span className="indicator-label">Demandes</span>
                <strong className="indicator-value">
                  {selectedService.indicators.tickets}
                </strong>
              </div>
              <div className="indicator-card">
                <span className="indicator-label">Performance</span>
                <strong className="indicator-value">
                  {selectedService.indicators.performance}
                </strong>
              </div>
            </div>
          </div>

          <div className="service-analytics-grid">
            <div className="service-chart-card">
              <div className="service-chart-head">
                <div>
                  <span className="members-kicker">Mini graphique</span>
                  <h3>Évolution du service</h3>
                </div>
              </div>

              <div className="service-chart-wrap">
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={selectedService.stats}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="label" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#8c99fc"
                      strokeWidth={3}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="director-card">
              <div className="director-card-left">
                <img
                  src={selectedService.director.photo}
                  alt={selectedService.director.name}
                  className="director-photo"
                />

                <div>
                  <h3 className="director-name">{selectedService.director.name}</h3>
                  <p className="director-role">{selectedService.director.role}</p>
                </div>
              </div>

              <div className="director-tag">Directeur du service</div>
            </div>
          </div>

          <div className="members-card">
            <div className="members-card-head">
              <div>
                <span className="members-kicker">Équipe</span>
                <h3>Collaborateurs du service</h3>
              </div>

              <div className="members-head-actions">
                <span className="members-total">
                  {selectedService.collaborators.length} affichés
                </span>

                <button
                  className="service-detail-link-btn"
                  onClick={() =>
                    navigate(`/dashboard/services/${selectedService.id}`)
                  }
                >
                  Voir détail
                </button>
              </div>
            </div>

            <div className="members-grid">
              {selectedService.collaborators.map((member, index) => (
                <div key={member.name + index} className="member-item-card">
                  <div className="member-avatar">
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="member-name">{member.name}</p>
                    <span className="member-role">{member.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}