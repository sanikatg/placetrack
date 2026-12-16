export default function StatsBar({ applications }) {
  const total = applications.length;
  const active = applications.filter((a) =>
    ["Applied", "OA", "Interview"].includes(a.status)
  ).length;
  const interviews = applications.filter((a) => a.status === "Interview").length;
  const offers = applications.filter((a) => a.status === "Offer").length;

  const stats = [
    { label: "Total Applications", value: total, accent: "stat-blue" },
    { label: "In Progress", value: active, accent: "stat-amber" },
    { label: "Interviews", value: interviews, accent: "stat-purple" },
    { label: "Offers", value: offers, accent: "stat-green" },
  ];

  return (
    <div className="stats-grid">
      {stats.map((s) => (
        <div key={s.label} className={`stat-card ${s.accent}`}>
          <span className="stat-value">{s.value}</span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </div>
  );
}