import Link from "next/link";
import { useRouter } from "next/router";
import { useMemo } from "react";

const navItems = [
  { href: "/", label: "Painel" },
  { href: "/services", label: "Cultos" },
  { href: "/songs", label: "Repertório" },
  { href: "/volunteers", label: "Servos" },
  { href: "/media", label: "Mídia" },
  { href: "/automations", label: "Automação" },
  { href: "/analytics", label: "Analytics" },
  { href: "/settings", label: "Configurações" }
];

export default function Layout({ children }) {
  const router = useRouter();
  const activeSection = useMemo(() => {
    const found = navItems.find((link) => link.href === router.pathname);
    return found?.label ?? "";
  }, [router.pathname]);

  return (
    <div className="layout">
      <aside className="sidebar">
        <div>
          <h1>
            <span role="img" aria-label="harpa">
              🎵
            </span>
            WorshipFlow
          </h1>
          <p style={{ color: "#94a3b8", marginTop: "8px" }}>
            Plataforma integrada de adoração para equipes modernas.
          </p>
        </div>
        <nav className="nav-section">
          {navItems.map((item) => {
            const isActive = router.pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={`nav-link${isActive ? " active" : ""}`}>
                <span>{item.label}</span>
                {isActive ? <span className="tag">Agora</span> : null}
              </Link>
            );
          })}
        </nav>
        <div style={{ marginTop: "auto", display: "grid", gap: "12px" }}>
          <div className="card" style={{ padding: "18px" }}>
            <h2 style={{ fontSize: "1rem", margin: 0 }}>Plataforma multiplataforma</h2>
            <p style={{ fontSize: "0.85rem", color: "#94a3b8" }}>
              Web responsivo, aplicativo mobile (React Native) e painel desktop (Electron) prontos para distribuição.
            </p>
          </div>
          <div className="card" style={{ padding: "18px" }}>
            <p style={{ fontSize: "0.95rem", margin: 0, color: "#e0e7ff" }}>
              Serviços conectados, automações inteligentes e colaboração em tempo real.
            </p>
          </div>
        </div>
      </aside>
      <main className="main">
        <header className="top-bar">
          <div>
            <h1 style={{ marginBottom: "6px", fontSize: "1.7rem" }}>{activeSection}</h1>
            <p style={{ margin: 0, color: "#cbd5f5" }}>Fluxo total integrado para cada culto e equipe.</p>
          </div>
          <div className="search-bar">
            <input className="search-input" placeholder="Buscar cultos, músicas, voluntários ou automações" />
            <span
              style={{
                position: "absolute",
                left: "16px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#818cf8"
              }}
            >
              🔍
            </span>
          </div>
          <div className="card" style={{ padding: "12px 18px", alignItems: "flex-start", gap: "8px" }}>
            <span className="tag">Visão 360º</span>
            <div style={{ fontWeight: 600 }}>Modo Diretor</div>
            <p style={{ margin: 0, fontSize: "0.75rem", color: "#cbd5f5" }}>
              Sincronize com projeção, app músico e console de som.
            </p>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
