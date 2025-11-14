import SectionCard from "../components/SectionCard";
import { analytics } from "../data/analytics";

export default function AnalyticsPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <SectionCard title="Visão executiva" subtitle="Métricas chave para liderança">
        <div className="cards-grid">
          {analytics.overview.map((metric) => (
            <div key={metric.id} className="card" style={{ gap: 12 }}>
              <div style={{ fontWeight: 600 }}>{metric.label}</div>
              <div className="metric">{metric.value}</div>
              <div style={{ color: "#86efac" }}>{metric.trend}</div>
              <div style={{ color: "#cbd5f5", fontSize: "0.85rem" }}>{metric.caption}</div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Presença" subtitle="Participação semanal consolidada">
        <div className="panel" style={{ gap: 16 }}>
          {analytics.attendance.map((row) => (
            <div key={row.label} className="list-row" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div style={{ fontWeight: 600 }}>{row.label}</div>
              <div style={{ color: "#cbd5f5" }}>{row.value} pessoas</div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Satisfação" subtitle="Feedback via app multiplataforma">
        <div className="panel" style={{ gap: 16 }}>
          {analytics.satisfaction.map((row) => (
            <div key={row.label} className="list-row" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div style={{ fontWeight: 600 }}>{row.label}</div>
              <div style={{ color: "#cbd5f5" }}>{row.value}/5</div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Uso por plataforma" subtitle="Distribuição Web, Mobile e Desktop">
        <div className="panel" style={{ gap: 16 }}>
          {analytics.platformUsage.map((row) => (
            <div key={row.platform} className="list-row" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div>{row.platform}</div>
              <div style={{ color: "#cbd5f5" }}>{row.percentage}%</div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
