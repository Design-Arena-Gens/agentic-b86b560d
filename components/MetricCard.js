export default function MetricCard({ label, value, trend, caption }) {
  return (
    <div className="card" style={{ gap: "12px" }}>
      <span className="tag">Métrica</span>
      <div style={{ fontWeight: 600 }}>{label}</div>
      <div className="metric">{value}</div>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span style={{ color: trend?.startsWith("-") ? "#fca5a5" : "#86efac", fontWeight: 600 }}>{trend}</span>
        <span style={{ color: "#cbd5f5", fontSize: "0.8rem" }}>{caption}</span>
      </div>
    </div>
  );
}
