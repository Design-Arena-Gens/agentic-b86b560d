export default function PlatformStatus({ data }) {
  return (
    <div className="card" style={{ gap: "16px" }}>
      <h2>Plataformas sincronizadas</h2>
      <div className="list">
        {data.map((item) => (
          <div key={item.platform} className="list-row" style={{ gridTemplateColumns: "1.5fr 1fr 1fr" }}>
            <div style={{ fontWeight: 600 }}>{item.platform}</div>
            <div style={{ color: "#cbd5f5" }}>{item.percentage}% dos acessos</div>
            <div>
              <span className="tag">{item.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
