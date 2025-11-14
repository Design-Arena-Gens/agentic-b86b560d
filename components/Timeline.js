export default function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.map((item) => (
        <div key={item.title} className="timeline-item">
          <div style={{ fontWeight: 600 }}>{item.title}</div>
          <p style={{ margin: "6px 0 0", color: "#cbd5f5" }}>{item.description}</p>
          {item.meta ? <div style={{ color: "#94a3b8", fontSize: "0.8rem", marginTop: "4px" }}>{item.meta}</div> : null}
        </div>
      ))}
    </div>
  );
}
