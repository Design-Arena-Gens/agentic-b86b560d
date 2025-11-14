import { useState } from "react";
import SectionCard from "../components/SectionCard";
import AutomationBuilder from "../components/AutomationBuilder";
import { automations } from "../data/automations";

export default function AutomationsPage() {
  const [list, setList] = useState(automations);

  const handleSave = (automation) => {
    const enriched = {
      ...automation,
      id: `auto-${list.length + 1}`,
      actions: automation.actions.filter(Boolean),
      integrations: automation.integrations.filter(Boolean),
      status: "Ativo"
    };
    setList((prev) => [enriched, ...prev]);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <SectionCard
        title="Central de automações"
        subtitle="Orquestre notificações, mídia, iluminação e integrações"
      >
        <div className="panel" style={{ gap: 20 }}>
          <div className="list">
            {list.map((automation) => (
              <div key={automation.id} className="list-row" style={{ gridTemplateColumns: "1.5fr 1fr 1fr" }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{automation.name}</div>
                  <div style={{ color: "#94a3b8", fontSize: "0.85rem" }}>{automation.trigger}</div>
                </div>
                <div style={{ color: "#cbd5f5" }}>{automation.actions.join(" · ")}</div>
                <div style={{ textAlign: "right" }}>
                  <span className="tag">{automation.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Nova automação" subtitle="Fluxos multiplataforma conectados">
        <AutomationBuilder onSave={handleSave} />
      </SectionCard>
    </div>
  );
}
