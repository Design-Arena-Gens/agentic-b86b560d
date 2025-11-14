export default function SectionCard({ title, subtitle, action, children, footer }) {
  return (
    <section className="card">
      <header className="section-title">
        <div>
          <h2 style={{ margin: 0, fontSize: "1.1rem" }}>{title}</h2>
          {subtitle ? (
            <p style={{ margin: "6px 0 0", color: "#cbd5f5", fontSize: "0.85rem" }}>{subtitle}</p>
          ) : null}
        </div>
        {action ?? null}
      </header>
      <div>{children}</div>
      {footer ? <footer style={{ marginTop: "16px" }}>{footer}</footer> : null}
    </section>
  );
}
