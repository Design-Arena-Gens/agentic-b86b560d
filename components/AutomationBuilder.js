import { useState } from "react";

const defaultAutomation = {
  name: "",
  trigger: "",
  actions: [""],
  integrations: [""],
  notifyTeam: true
};

export default function AutomationBuilder({ onSave }) {
  const [automation, setAutomation] = useState(defaultAutomation);

  const updateField = (field, value) => {
    setAutomation((prev) => ({ ...prev, [field]: value }));
  };

  const updateList = (field, index, value) => {
    setAutomation((prev) => {
      const next = prev[field].slice();
      next[index] = value;
      return { ...prev, [field]: next };
    });
  };

  const addListItem = (field) => {
    setAutomation((prev) => ({
      ...prev,
      [field]: [...prev[field], ""]
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!automation.name || !automation.trigger) return;

    onSave?.(automation);
    setAutomation(defaultAutomation);
  };

  return (
    <form onSubmit={handleSubmit} className="panel">
      <div className="form-grid">
        <div>
          <label htmlFor="automation-name" style={{ display: "block", marginBottom: 8 }}>
            Nome do fluxo
          </label>
          <input
            id="automation-name"
            value={automation.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Ex: Pré-culto domingo"
          />
        </div>
        <div>
          <label htmlFor="automation-trigger" style={{ display: "block", marginBottom: 8 }}>
            Disparador
          </label>
          <input
            id="automation-trigger"
            value={automation.trigger}
            onChange={(event) => updateField("trigger", event.target.value)}
            placeholder="Ex: 3 dias antes do culto"
          />
        </div>
      </div>

      <div>
        <label style={{ display: "block", marginBottom: 8 }}>Ações automáticas</label>
        <div className="form-grid">
          {automation.actions.map((action, index) => (
            <input
              key={`action-${index}`}
              value={action}
              onChange={(event) => updateList("actions", index, event.target.value)}
              placeholder="Ex: Enviar setlist para músicos"
            />
          ))}
        </div>
        <button type="button" className="primary" style={{ marginTop: 12 }} onClick={() => addListItem("actions")}>
          + Adicionar ação
        </button>
      </div>

      <div>
        <label style={{ display: "block", marginBottom: 8 }}>Integrações</label>
        <div className="form-grid two">
          {automation.integrations.map((integration, index) => (
            <input
              key={`integration-${index}`}
              value={integration}
              onChange={(event) => updateList("integrations", index, event.target.value)}
              placeholder="Ex: YouTube, Slack, ProPresenter"
            />
          ))}
        </div>
        <button type="button" className="primary" style={{ marginTop: 12 }} onClick={() => addListItem("integrations")}>
          + Adicionar integração
        </button>
      </div>

      <label style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <input
          type="checkbox"
          checked={automation.notifyTeam}
          onChange={(event) => updateField("notifyTeam", event.target.checked)}
          style={{ width: 18, height: 18 }}
        />
        Notificar equipes conectadas automaticamente
      </label>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button type="submit" className="primary">
          Publicar automação
        </button>
      </div>
    </form>
  );
}
