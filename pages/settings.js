import { useState } from "react";
import SectionCard from "../components/SectionCard";

const defaultSettings = {
  organizationName: "Igreja Vida Plena",
  campus: "Sede Central",
  timezone: "America/Sao_Paulo",
  messaging: {
    whatsapp: true,
    email: true,
    push: true
  },
  integrations: {
    worshipTools: true,
    planningCenter: false,
    multitracks: true,
    propresenter: true
  }
};

export default function SettingsPage() {
  const [settings, setSettings] = useState(defaultSettings);

  const toggle = (path) => {
    setSettings((prev) => {
      const [root, key] = path.split(".");
      return {
        ...prev,
        [root]: {
          ...prev[root],
          [key]: !prev[root][key]
        }
      };
    });
  };

  const updateField = (field, value) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.info("Settings", settings);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <SectionCard title="Organização" subtitle="Sincronização avançada com todas as equipes">
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-grid two">
            <div>
              <label style={{ display: "block", marginBottom: 8 }}>Nome da igreja</label>
              <input
                value={settings.organizationName}
                onChange={(event) => updateField("organizationName", event.target.value)}
              />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: 8 }}>Campus padrão</label>
              <input value={settings.campus} onChange={(event) => updateField("campus", event.target.value)} />
            </div>
          </div>

          <div>
            <label style={{ display: "block", marginBottom: 8 }}>Timezone</label>
            <select value={settings.timezone} onChange={(event) => updateField("timezone", event.target.value)}>
              <option value="America/Sao_Paulo">America/Sao_Paulo</option>
              <option value="America/Manaus">America/Manaus</option>
              <option value="Europe/Lisbon">Europe/Lisbon</option>
            </select>
          </div>

          <div className="panel" style={{ gap: 12 }}>
            <h3 style={{ margin: 0 }}>Canais de comunicação</h3>
            {Object.entries(settings.messaging).map(([key, value]) => (
              <label key={key} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <input type="checkbox" checked={value} onChange={() => toggle(`messaging.${key}`)} />
                {key === "whatsapp" ? "WhatsApp" : key === "email" ? "Email" : "Push"}
              </label>
            ))}
          </div>

          <div className="panel" style={{ gap: 12 }}>
            <h3 style={{ margin: 0 }}>Integrações</h3>
            {Object.entries(settings.integrations).map(([key, value]) => (
              <label key={key} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <input type="checkbox" checked={value} onChange={() => toggle(`integrations.${key}`)} />
                {key}
              </label>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button type="submit" className="primary">
              Salvar configurações
            </button>
          </div>
        </form>
      </SectionCard>
    </div>
  );
}
