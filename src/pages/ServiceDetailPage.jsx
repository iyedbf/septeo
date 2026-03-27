import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../pagesStyles/ServiceDetailPage.css";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function ServiceDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const servicesData = [
    {
      id: 1,
      name: "DIRECTION",
      code: "DIR",
      collaboratorsCount: 19,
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
    },
    {
      id: 2,
      name: "D&S Admin",
      code: "LTG",
      collaboratorsCount: 54,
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
    },
    {
      id: 3,
      name: "D&S Accueil Tél",
      code: "LTA",
      collaboratorsCount: 89,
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
    },
    {
      id: 4,
      name: "SEPTEO SERVICES",
      code: "TR",
      collaboratorsCount: 19,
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
    },
    {
      id: 5,
      name: "D&S Transcription",
      code: "LT",
      collaboratorsCount: 47,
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
    },
    {
      id: 6,
      name: "SUPPORT",
      code: "SP",
      collaboratorsCount: 164,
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
    },
    {
      id: 7,
      name: "R&D",
      code: "RD",
      collaboratorsCount: 49,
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
    },
  ];

  const service = servicesData.find((item) => item.id === Number(id));

  if (!service) {
    return (
      <div className="service-detail-page">
        <div className="service-full-card">
          <h2>Service introuvable</h2>
          <button className="back-services-btn" onClick={() => navigate("/dashboard/services")}>
            Retour aux services
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="service-detail-page">
      <div className="service-detail-header">
        <div>
          <span className="service-detail-page-badge">Détail service</span>
          <h1 className="service-detail-page-title">{service.name}</h1>
          <p className="service-detail-page-text">{service.description}</p>
        </div>

        <button className="back-services-btn" onClick={() => navigate("/dashboard/services")}>
          Retour aux services
        </button>
      </div>

      <div className="service-detail-main-grid">
        <div className="service-full-card">
          <div className="service-full-head">
            <div>
              <span className="service-mini-kicker">Responsable</span>
              <h3>Directeur du service</h3>
            </div>
          </div>

          <div className="service-detail-director">
            <img
              src={service.director.photo}
              alt={service.director.name}
              className="service-detail-director-photo"
            />
            <div>
              <h4>{service.director.name}</h4>
              <p>{service.director.role}</p>
            </div>
          </div>
        </div>

        <div className="service-full-card">
          <div className="service-full-head">
            <div>
              <span className="service-mini-kicker">Graphique</span>
              <h3>Évolution détaillée</h3>
            </div>
          </div>

          <div className="service-detail-chart-wrap">
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={service.stats}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="label" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#574d9d"
                  fill="#8c99fc"
                  fillOpacity={0.35}
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="service-full-card">
        <div className="service-full-head">
          <div>
            <span className="service-mini-kicker">Collaborateurs</span>
            <h3>Liste complète de l’équipe</h3>
          </div>
          <span className="members-total">{service.collaborators.length} affichés</span>
        </div>

        <div className="service-detail-members-grid">
          {service.collaborators.map((member, index) => (
            <div key={member.name + index} className="member-item-card">
              <div className="member-avatar">{member.name.charAt(0).toUpperCase()}</div>
              <div>
                <p className="member-name">{member.name}</p>
                <span className="member-role">{member.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}