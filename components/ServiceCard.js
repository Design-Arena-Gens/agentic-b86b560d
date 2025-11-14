import Link from "next/link";
import { formatDate, formatTime, statusColor } from "../lib/utils";

export default function ServiceCard({ service }) {
  return (
    <div className="card">
      <div className="flex-between">
        <div>
          <span className={statusColor(service.status)}>{service.status}</span>
          <h2 style={{ marginTop: "10px" }}>{service.title}</h2>
        </div>
        <div style={{ textAlign: "right", color: "#cbd5f5" }}>
          <div>{formatDate(service.date)}</div>
          <div>{formatTime(service.time)}</div>
        </div>
      </div>
      <p style={{ margin: 0, color: "#cbd5f5" }}>{service.theme}</p>
      <div>
        <h3 style={{ marginBottom: "8px", fontSize: "0.95rem", color: "#e2e8f0" }}>Setlist</h3>
        <div className="chip-list">
          {service.setlist.map((song) => (
            <span key={song} className="chip">
              {song}
            </span>
          ))}
        </div>
      </div>
      <div style={{ color: "#cbd5f5", fontSize: "0.9rem" }}>{service.notes}</div>
      <div className="flex-between">
        <div style={{ fontSize: "0.85rem", color: "#94a3b8" }}>
          Ensaio: {formatDate(service.rehearsal.date)} às {formatTime(service.rehearsal.time)}
        </div>
        <Link href="/services" className="tag">
          Detalhes
        </Link>
      </div>
    </div>
  );
}
