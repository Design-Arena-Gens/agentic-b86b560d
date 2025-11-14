import { services } from "../data/services";
import { formatDate, formatTime, statusColor } from "../lib/utils";

export default function ServiceScheduleBoard() {
  return (
    <div className="panel">
      <header className="section-title">
        <h2 style={{ margin: 0 }}>Linha do tempo de cultos</h2>
        <span className="tag">Atualizado em tempo real</span>
      </header>
      <div className="timeline">
        {services.map((service) => (
          <div key={service.id} className="timeline-item">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: 600 }}>{service.title}</div>
              <span className={statusColor(service.status)}>{service.status}</span>
            </div>
            <div style={{ color: "#cbd5f5" }}>
              {formatDate(service.date)} às {formatTime(service.time)} — {service.theme}
            </div>
            <div style={{ marginTop: "6px", color: "#94a3b8", fontSize: "0.85rem" }}>
              Equipe: {service.team.worshipLeader} + {service.team.musicians.length} músicos
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
