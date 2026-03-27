import React, { useMemo, useState } from "react";
import "../pagesStyles/StatisticsPage.css";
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

export default function StatisticsPage() {
  const collaborators = [
    {
      id: 1,
      name: "Wassim Karray",
      role: "Gestionnaire dossiers",
      team: "Administration",
      scoreValue: 98,
      score: "98%",
      objectives: "14 / 14",
      quality: "99%",
      productivity: "Très élevée",
      periodData: {
        Mensuel: [
          { label: "Jan", performance: 78, quality: 82, objectives: 8 },
          { label: "Fév", performance: 82, quality: 85, objectives: 9 },
          { label: "Mar", performance: 86, quality: 88, objectives: 10 },
          { label: "Avr", performance: 89, quality: 91, objectives: 11 },
          { label: "Mai", performance: 94, quality: 95, objectives: 13 },
          { label: "Juin", performance: 98, quality: 99, objectives: 14 },
        ],
        Trimestriel: [
          { label: "T1", performance: 82, quality: 85, objectives: 9 },
          { label: "T2", performance: 94, quality: 95, objectives: 13 },
          { label: "T3", performance: 96, quality: 97, objectives: 14 },
          { label: "T4", performance: 98, quality: 99, objectives: 14 },
        ],
        Annuel: [
          { label: "2023", performance: 81, quality: 84, objectives: 8 },
          { label: "2024", performance: 89, quality: 91, objectives: 11 },
          { label: "2025", performance: 95, quality: 97, objectives: 13 },
          { label: "2026", performance: 98, quality: 99, objectives: 14 },
        ],
      },
      indicators: [
        { name: "Qualité", value: 99 },
        { name: "Productivité", value: 96 },
        { name: "Présence", value: 94 },
        { name: "Réactivité", value: 97 },
        { name: "Objectifs", value: 100 },
      ],
      radar: [
        { subject: "Qualité", A: 99 },
        { subject: "Organisation", A: 91 },
        { subject: "Réactivité", A: 97 },
        { subject: "Autonomie", A: 94 },
        { subject: "Communication", A: 88 },
        { subject: "Objectifs", A: 100 },
      ],
      kpis: [
        {
          title: "Score global",
          value: "98%",
          subtitle: "Performance mensuelle",
          className: "stats-kpi-purple",
        },
        {
          title: "Objectifs atteints",
          value: "14 / 14",
          subtitle: "Tous validés",
          className: "stats-kpi-orange",
        },
        {
          title: "Qualité",
          value: "99%",
          subtitle: "Très haut niveau",
          className: "stats-kpi-teal",
        },
        {
          title: "Temps moyen",
          value: "00:06",
          subtitle: "Traitement moyen",
          className: "stats-kpi-blue",
        },
      ],
    },
    {
      id: 2,
      name: "Sarra Ben Amor",
      role: "Responsable administratif",
      team: "Administration",
      scoreValue: 94,
      score: "94%",
      objectives: "12 / 13",
      quality: "96%",
      productivity: "Élevée",
      periodData: {
        Mensuel: [
          { label: "Jan", performance: 70, quality: 76, objectives: 7 },
          { label: "Fév", performance: 74, quality: 80, objectives: 8 },
          { label: "Mar", performance: 79, quality: 84, objectives: 9 },
          { label: "Avr", performance: 86, quality: 89, objectives: 10 },
          { label: "Mai", performance: 91, quality: 94, objectives: 11 },
          { label: "Juin", performance: 94, quality: 96, objectives: 12 },
        ],
        Trimestriel: [
          { label: "T1", performance: 74, quality: 80, objectives: 8 },
          { label: "T2", performance: 90, quality: 93, objectives: 11 },
          { label: "T3", performance: 92, quality: 95, objectives: 12 },
          { label: "T4", performance: 94, quality: 96, objectives: 12 },
        ],
        Annuel: [
          { label: "2023", performance: 73, quality: 78, objectives: 7 },
          { label: "2024", performance: 84, quality: 88, objectives: 10 },
          { label: "2025", performance: 90, quality: 93, objectives: 11 },
          { label: "2026", performance: 94, quality: 96, objectives: 12 },
        ],
      },
      indicators: [
        { name: "Qualité", value: 96 },
        { name: "Productivité", value: 91 },
        { name: "Présence", value: 95 },
        { name: "Réactivité", value: 92 },
        { name: "Objectifs", value: 92 },
      ],
      radar: [
        { subject: "Qualité", A: 96 },
        { subject: "Organisation", A: 90 },
        { subject: "Réactivité", A: 92 },
        { subject: "Autonomie", A: 91 },
        { subject: "Communication", A: 89 },
        { subject: "Objectifs", A: 92 },
      ],
      kpis: [
        {
          title: "Score global",
          value: "94%",
          subtitle: "Performance mensuelle",
          className: "stats-kpi-purple",
        },
        {
          title: "Objectifs atteints",
          value: "12 / 13",
          subtitle: "Très bon niveau",
          className: "stats-kpi-orange",
        },
        {
          title: "Qualité",
          value: "96%",
          subtitle: "Très bonne qualité",
          className: "stats-kpi-teal",
        },
        {
          title: "Temps moyen",
          value: "00:08",
          subtitle: "Traitement moyen",
          className: "stats-kpi-blue",
        },
      ],
    },
    {
      id: 3,
      name: "Rim Ben Ali",
      role: "Assistante administrative",
      team: "Administration",
      scoreValue: 91,
      score: "91%",
      objectives: "11 / 13",
      quality: "94%",
      productivity: "Bonne",
      periodData: {
        Mensuel: [
          { label: "Jan", performance: 66, quality: 72, objectives: 6 },
          { label: "Fév", performance: 70, quality: 76, objectives: 7 },
          { label: "Mar", performance: 75, quality: 81, objectives: 8 },
          { label: "Avr", performance: 82, quality: 86, objectives: 9 },
          { label: "Mai", performance: 88, quality: 91, objectives: 10 },
          { label: "Juin", performance: 91, quality: 94, objectives: 11 },
        ],
        Trimestriel: [
          { label: "T1", performance: 70, quality: 76, objectives: 7 },
          { label: "T2", performance: 87, quality: 90, objectives: 10 },
          { label: "T3", performance: 89, quality: 92, objectives: 10 },
          { label: "T4", performance: 91, quality: 94, objectives: 11 },
        ],
        Annuel: [
          { label: "2023", performance: 69, quality: 74, objectives: 6 },
          { label: "2024", performance: 80, quality: 85, objectives: 9 },
          { label: "2025", performance: 87, quality: 90, objectives: 10 },
          { label: "2026", performance: 91, quality: 94, objectives: 11 },
        ],
      },
      indicators: [
        { name: "Qualité", value: 94 },
        { name: "Productivité", value: 88 },
        { name: "Présence", value: 93 },
        { name: "Réactivité", value: 89 },
        { name: "Objectifs", value: 85 },
      ],
      radar: [
        { subject: "Qualité", A: 94 },
        { subject: "Organisation", A: 86 },
        { subject: "Réactivité", A: 89 },
        { subject: "Autonomie", A: 87 },
        { subject: "Communication", A: 90 },
        { subject: "Objectifs", A: 85 },
      ],
      kpis: [
        {
          title: "Score global",
          value: "91%",
          subtitle: "Performance mensuelle",
          className: "stats-kpi-purple",
        },
        {
          title: "Objectifs atteints",
          value: "11 / 13",
          subtitle: "Bonne progression",
          className: "stats-kpi-orange",
        },
        {
          title: "Qualité",
          value: "94%",
          subtitle: "Bon niveau",
          className: "stats-kpi-teal",
        },
        {
          title: "Temps moyen",
          value: "00:09",
          subtitle: "Traitement moyen",
          className: "stats-kpi-blue",
        },
      ],
    },
    {
      id: 4,
      name: "Alya Tounsi",
      role: "Agent administratif",
      team: "Support",
      scoreValue: 87,
      score: "87%",
      objectives: "10 / 12",
      quality: "90%",
      productivity: "Bonne",
      periodData: {
        Mensuel: [
          { label: "Jan", performance: 63, quality: 70, objectives: 5 },
          { label: "Fév", performance: 67, quality: 74, objectives: 6 },
          { label: "Mar", performance: 72, quality: 79, objectives: 7 },
          { label: "Avr", performance: 79, quality: 84, objectives: 8 },
          { label: "Mai", performance: 84, quality: 88, objectives: 9 },
          { label: "Juin", performance: 87, quality: 90, objectives: 10 },
        ],
        Trimestriel: [
          { label: "T1", performance: 67, quality: 74, objectives: 6 },
          { label: "T2", performance: 84, quality: 88, objectives: 9 },
          { label: "T3", performance: 86, quality: 89, objectives: 10 },
          { label: "T4", performance: 87, quality: 90, objectives: 10 },
        ],
        Annuel: [
          { label: "2023", performance: 65, quality: 72, objectives: 5 },
          { label: "2024", performance: 76, quality: 82, objectives: 8 },
          { label: "2025", performance: 83, quality: 87, objectives: 9 },
          { label: "2026", performance: 87, quality: 90, objectives: 10 },
        ],
      },
      indicators: [
        { name: "Qualité", value: 90 },
        { name: "Productivité", value: 86 },
        { name: "Présence", value: 91 },
        { name: "Réactivité", value: 84 },
        { name: "Objectifs", value: 83 },
      ],
      radar: [
        { subject: "Qualité", A: 90 },
        { subject: "Organisation", A: 82 },
        { subject: "Réactivité", A: 84 },
        { subject: "Autonomie", A: 83 },
        { subject: "Communication", A: 85 },
        { subject: "Objectifs", A: 83 },
      ],
      kpis: [
        {
          title: "Score global",
          value: "87%",
          subtitle: "Performance mensuelle",
          className: "stats-kpi-purple",
        },
        {
          title: "Objectifs atteints",
          value: "10 / 12",
          subtitle: "Niveau correct",
          className: "stats-kpi-orange",
        },
        {
          title: "Qualité",
          value: "90%",
          subtitle: "Bon niveau",
          className: "stats-kpi-teal",
        },
        {
          title: "Temps moyen",
          value: "00:11",
          subtitle: "Traitement moyen",
          className: "stats-kpi-blue",
        },
      ],
    },
    {
      id: 5,
      name: "Mehdi Khemiri",
      role: "Manager Support",
      team: "Support",
      scoreValue: 93,
      score: "93%",
      objectives: "12 / 12",
      quality: "95%",
      productivity: "Très élevée",
      periodData: {
        Mensuel: [
          { label: "Jan", performance: 74, quality: 79, objectives: 7 },
          { label: "Fév", performance: 79, quality: 84, objectives: 8 },
          { label: "Mar", performance: 83, quality: 88, objectives: 9 },
          { label: "Avr", performance: 88, quality: 91, objectives: 10 },
          { label: "Mai", performance: 91, quality: 94, objectives: 11 },
          { label: "Juin", performance: 93, quality: 95, objectives: 12 },
        ],
        Trimestriel: [
          { label: "T1", performance: 79, quality: 84, objectives: 8 },
          { label: "T2", performance: 91, quality: 94, objectives: 11 },
          { label: "T3", performance: 92, quality: 94, objectives: 12 },
          { label: "T4", performance: 93, quality: 95, objectives: 12 },
        ],
        Annuel: [
          { label: "2023", performance: 76, quality: 80, objectives: 7 },
          { label: "2024", performance: 85, quality: 89, objectives: 10 },
          { label: "2025", performance: 90, quality: 93, objectives: 11 },
          { label: "2026", performance: 93, quality: 95, objectives: 12 },
        ],
      },
      indicators: [
        { name: "Qualité", value: 95 },
        { name: "Productivité", value: 92 },
        { name: "Présence", value: 94 },
        { name: "Réactivité", value: 91 },
        { name: "Objectifs", value: 97 },
      ],
      radar: [
        { subject: "Qualité", A: 95 },
        { subject: "Organisation", A: 90 },
        { subject: "Réactivité", A: 91 },
        { subject: "Autonomie", A: 93 },
        { subject: "Communication", A: 88 },
        { subject: "Objectifs", A: 97 },
      ],
      kpis: [
        {
          title: "Score global",
          value: "93%",
          subtitle: "Performance mensuelle",
          className: "stats-kpi-purple",
        },
        {
          title: "Objectifs atteints",
          value: "12 / 12",
          subtitle: "Tous validés",
          className: "stats-kpi-orange",
        },
        {
          title: "Qualité",
          value: "95%",
          subtitle: "Très bonne qualité",
          className: "stats-kpi-teal",
        },
        {
          title: "Temps moyen",
          value: "00:07",
          subtitle: "Traitement moyen",
          className: "stats-kpi-blue",
        },
      ],
    },
  ];

  const [selectedTeam, setSelectedTeam] = useState("Toutes");
  const [selectedCollaboratorId, setSelectedCollaboratorId] = useState(1);
  const [comparisonCollaboratorId, setComparisonCollaboratorId] = useState(2);
  const [selectedPeriod, setSelectedPeriod] = useState("Mensuel");

  const teams = ["Toutes", ...new Set(collaborators.map((c) => c.team))];

  const filteredCollaborators = useMemo(() => {
    if (selectedTeam === "Toutes") return collaborators;
    return collaborators.filter((c) => c.team === selectedTeam);
  }, [collaborators, selectedTeam]);

  const safeSelectedCollaboratorId = filteredCollaborators.some(
    (c) => c.id === selectedCollaboratorId
  )
    ? selectedCollaboratorId
    : filteredCollaborators[0]?.id ?? collaborators[0].id;

  const selectedCollaborator = useMemo(
    () =>
      collaborators.find((c) => c.id === safeSelectedCollaboratorId) ||
      collaborators[0],
    [collaborators, safeSelectedCollaboratorId]
  );

  const comparisonOptions = filteredCollaborators.filter(
    (c) => c.id !== selectedCollaborator.id
  );

  const safeComparisonCollaboratorId = comparisonOptions.some(
    (c) => c.id === comparisonCollaboratorId
  )
    ? comparisonCollaboratorId
    : comparisonOptions[0]?.id ?? selectedCollaborator.id;

  const comparisonCollaborator = useMemo(
    () =>
      collaborators.find((c) => c.id === safeComparisonCollaboratorId) ||
      selectedCollaborator,
    [collaborators, safeComparisonCollaboratorId, selectedCollaborator]
  );

  const performanceData = selectedCollaborator.periodData[selectedPeriod];
  const compareData = comparisonCollaborator.periodData[selectedPeriod];

  const comparisonChartData = performanceData.map((item, index) => ({
    label: item.label,
    selected: item.performance,
    compare: compareData[index]?.performance ?? 0,
  }));

  const currentPeriodPerf = performanceData.map((item) => item.performance);
  const bestMonthItem = performanceData.reduce((best, current) =>
    current.performance > best.performance ? current : best
  );
  const worstMonthItem = performanceData.reduce((worst, current) =>
    current.performance < worst.performance ? current : worst
  );

  const rankingInTeam = filteredCollaborators
    .slice()
    .sort((a, b) => b.scoreValue - a.scoreValue)
    .findIndex((c) => c.id === selectedCollaborator.id) + 1;

  const teamAverage =
    filteredCollaborators.reduce((sum, c) => sum + c.scoreValue, 0) /
    filteredCollaborators.length;

  const details = [
    { label: "Nom", value: selectedCollaborator.name },
    { label: "Poste", value: selectedCollaborator.role },
    { label: "Équipe", value: selectedCollaborator.team },
    { label: "Score", value: selectedCollaborator.score },
    { label: "Objectifs", value: selectedCollaborator.objectives },
    { label: "Qualité", value: selectedCollaborator.quality },
    { label: "Productivité", value: selectedCollaborator.productivity },
  ];

  return (
    <div className="statistics-page">
      <section className="statistics-hero-card">
        <div>
          <span className="statistics-badge">Statistiques collaborateur</span>
          <h1 className="statistics-title">Performance individuelle</h1>
          <p className="statistics-subtitle">
            Analysez les indicateurs de performance, les objectifs atteints, la
            qualité de service et comparez plusieurs collaborateurs selon une
            période et une équipe données.
          </p>
        </div>

        <div className="statistics-highlight-card">
          <span className="statistics-highlight-label">
            Collaborateur suivi
          </span>
          <strong className="statistics-highlight-value">
            {selectedCollaborator.name}
          </strong>
          <span className="statistics-highlight-note">
            {selectedCollaborator.role} · {selectedCollaborator.team}
          </span>
        </div>
      </section>

      <section className="statistics-toolbar-grid">
        <div className="statistics-filter-card">
          <span className="statistics-toolbar-label">Équipe</span>
          <select
            className="statistics-select"
            value={selectedTeam}
            onChange={(e) => setSelectedTeam(e.target.value)}
          >
            {teams.map((team) => (
              <option key={team} value={team}>
                {team}
              </option>
            ))}
          </select>
        </div>

        <div className="statistics-filter-card">
          <span className="statistics-toolbar-label">
            Collaborateur principal
          </span>
          <select
            className="statistics-select"
            value={safeSelectedCollaboratorId}
            onChange={(e) => setSelectedCollaboratorId(Number(e.target.value))}
          >
            {filteredCollaborators.map((collaborator) => (
              <option key={collaborator.id} value={collaborator.id}>
                {collaborator.name}
              </option>
            ))}
          </select>
        </div>

        <div className="statistics-filter-card">
          <span className="statistics-toolbar-label">Comparer avec</span>
          <select
            className="statistics-select"
            value={safeComparisonCollaboratorId}
            onChange={(e) =>
              setComparisonCollaboratorId(Number(e.target.value))
            }
          >
            {comparisonOptions.map((collaborator) => (
              <option key={collaborator.id} value={collaborator.id}>
                {collaborator.name}
              </option>
            ))}
          </select>
        </div>

        <div className="statistics-filter-card">
          <span className="statistics-toolbar-label">Période</span>
          <select
            className="statistics-select"
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
          >
            <option value="Mensuel">Mensuel</option>
            <option value="Trimestriel">Trimestriel</option>
            <option value="Annuel">Annuel</option>
          </select>
        </div>
      </section>

      <section className="statistics-kpi-grid">
        {selectedCollaborator.kpis.map((item) => (
          <div
            key={item.title}
            className={`statistics-kpi-card ${item.className}`}
          >
            <span className="statistics-kpi-title">{item.title}</span>
            <strong className="statistics-kpi-value">{item.value}</strong>
            <span className="statistics-kpi-subtitle">{item.subtitle}</span>
          </div>
        ))}
      </section>

      <section className="statistics-extra-stats-grid">
        <div className="statistics-extra-card">
          <span className="statistics-extra-label">Meilleur mois</span>
          <strong className="statistics-extra-value">
            {bestMonthItem.label}
          </strong>
          <span className="statistics-extra-note">
            Performance : {bestMonthItem.performance}%
          </span>
        </div>

        <div className="statistics-extra-card">
          <span className="statistics-extra-label">Moins bon mois</span>
          <strong className="statistics-extra-value">
            {worstMonthItem.label}
          </strong>
          <span className="statistics-extra-note">
            Performance : {worstMonthItem.performance}%
          </span>
        </div>

        <div className="statistics-extra-card">
          <span className="statistics-extra-label">Rang dans l’équipe</span>
          <strong className="statistics-extra-value">
            {rankingInTeam} / {filteredCollaborators.length}
          </strong>
          <span className="statistics-extra-note">
            Équipe : {selectedCollaborator.team}
          </span>
        </div>

        <div className="statistics-extra-card">
          <span className="statistics-extra-label">Moyenne équipe</span>
          <strong className="statistics-extra-value">
            {teamAverage.toFixed(1)}%
          </strong>
          <span className="statistics-extra-note">
            Comparée au score de {selectedCollaborator.score}
          </span>
        </div>
      </section>

      <section className="statistics-main-grid">
        <div className="statistics-card large-card">
          <div className="statistics-card-head">
            <div>
              <span className="statistics-card-kicker">Évolution</span>
              <h3>Courbe de performance</h3>
            </div>
            <span className="statistics-chip">{selectedPeriod}</span>
          </div>

          <div className="statistics-chart-wrap">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="label" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="performance"
                  stroke="#574d9d"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="quality"
                  stroke="#fd794f"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="statistics-card">
          <div className="statistics-card-head">
            <div>
              <span className="statistics-card-kicker">Répartition</span>
              <h3>Indicateurs clés</h3>
            </div>
          </div>

          <div className="statistics-chart-wrap small-chart">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={selectedCollaborator.indicators}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="value"
                  fill="#8c99fc"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="statistics-main-grid compare-grid">
        <div className="statistics-card large-card">
          <div className="statistics-card-head">
            <div>
              <span className="statistics-card-kicker">Comparaison</span>
              <h3>
                {selectedCollaborator.name} vs {comparisonCollaborator.name}
              </h3>
            </div>
            <span className="statistics-chip">{selectedPeriod}</span>
          </div>

          <div className="statistics-chart-wrap">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={comparisonChartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="label" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="selected"
                  stroke="#574d9d"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  name={selectedCollaborator.name}
                />
                <Line
                  type="monotone"
                  dataKey="compare"
                  stroke="#65d4c5"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  name={comparisonCollaborator.name}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="statistics-card">
          <div className="statistics-card-head">
            <div>
              <span className="statistics-card-kicker">Synthèse</span>
              <h3>Écart rapide</h3>
            </div>
          </div>

          <div className="comparison-summary-list">
            <div className="comparison-summary-item">
              <span>{selectedCollaborator.name}</span>
              <strong>{selectedCollaborator.score}</strong>
            </div>
            <div className="comparison-summary-item">
              <span>{comparisonCollaborator.name}</span>
              <strong>{comparisonCollaborator.score}</strong>
            </div>
            <div className="comparison-summary-item">
              <span>Qualité</span>
              <strong>
                {selectedCollaborator.quality} /{" "}
                {comparisonCollaborator.quality}
              </strong>
            </div>
            <div className="comparison-summary-item">
              <span>Objectifs</span>
              <strong>
                {selectedCollaborator.objectives} /{" "}
                {comparisonCollaborator.objectives}
              </strong>
            </div>
          </div>
        </div>
      </section>

      <section className="statistics-bottom-grid">
        <div className="statistics-card">
          <div className="statistics-card-head">
            <div>
              <span className="statistics-card-kicker">Compétences</span>
              <h3>Radar de performance</h3>
            </div>
          </div>

          <div className="statistics-chart-wrap small-chart">
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={selectedCollaborator.radar}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis />
                <Radar
                  name="Performance"
                  dataKey="A"
                  stroke="#574d9d"
                  fill="#8c99fc"
                  fillOpacity={0.45}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="statistics-card">
          <div className="statistics-card-head">
            <div>
              <span className="statistics-card-kicker">Détails</span>
              <h3>Résumé collaborateur</h3>
            </div>
          </div>

          <div className="statistics-details-list">
            {details.map((item) => (
              <div key={item.label} className="statistics-detail-row">
                <span className="statistics-detail-label">{item.label}</span>
                <strong className="statistics-detail-value">{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}