import { useMemo, useState } from "react";
import SectionCard from "../components/SectionCard";
import { services } from "../data/services";
import { formatDate, formatTime, statusColor } from "../lib/utils";

const emptyService = {
  title: "",
  date: "",
  time: "",
  theme: "",
  notes: "",
  setlist: [""],
  team: {
    worshipLeader: "",
    musicians: [""],
    vocals: [""],
    media: [""],
    intercession: [""]
  },
  rehearsal: {
    date: "",
    time: "",
    location: ""
  }
};

export default function ServicesPage() {
  const [activeServiceId, setActiveServiceId] = useState(services[0]?.id ?? "");
  const [serviceForm, setServiceForm] = useState(emptyService);

  const activeService = useMemo(
    () => services.find((service) => service.id === activeServiceId),
    [activeServiceId]
  );

  const updateForm = (field, value) => {
    setServiceForm((prev) => ({ ...prev, [field]: value }));
  };

  const updateNested = (field, index, value, nestedKey) => {
    setServiceForm((prev) => {
      const current = nestedKey ? prev[field][nestedKey].slice() : prev[field].slice();
      current[index] = value;

      if (nestedKey) {
        return {
          ...prev,
          [field]: {
            ...prev[field],
            [nestedKey]: current
          }
        };
      }

      return {
        ...prev,
        [field]: current
      };
    });
  };

  const addNestedField = (field, nestedKey) => {
    setServiceForm((prev) => {
      if (nestedKey) {
        return {
          ...prev,
          [field]: {
            ...prev[field],
            [nestedKey]: [...prev[field][nestedKey], ""]
          }
        };
      }

      return {
        ...prev,
        [field]: [...prev[field], ""]
      };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.info("Service draft", serviceForm);
    setServiceForm(emptyService);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <SectionCard
        title="Linha detalhada"
        subtitle="Gerencie cultos, setlists, equipes e ensaios"
        action={<button className="primary">Sincronizar com calendário</button>}
      >
        <div className="grid-2">
          <div className="panel" style={{ gap: 20 }}>
            <header className="section-title">
              <h2 style={{ margin: 0 }}>Próximos cultos</h2>
              <span className="tag">Equipe completa</span>
            </header>
            <div className="list">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setActiveServiceId(service.id)}
                  className="list-row"
                  style={{
                    gridTemplateColumns: "2fr 1fr",
                    cursor: "pointer",
                    border: activeServiceId === service.id ? "1px solid rgba(99, 102, 241, 0.6)" : "1px solid transparent"
                  }}
                >
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontWeight: 600 }}>{service.title}</div>
                    <div style={{ color: "#cbd5f5", fontSize: "0.85rem" }}>{service.theme}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div>{formatDate(service.date)}</div>
                    <div>{formatTime(service.time)}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="panel" style={{ gap: 20 }}>
            {activeService ? (
              <div style={{ display: "grid", gap: "18px" }}>
                <div className="flex-between">
                  <h2 style={{ margin: 0 }}>{activeService.title}</h2>
                  <span className={statusColor(activeService.status)}>{activeService.status}</span>
                </div>
                <div style={{ color: "#cbd5f5" }}>{activeService.theme}</div>

                <div className="grid-2">
                  <div>
                    <h3 style={{ marginBottom: 8 }}>Setlist</h3>
                    <div className="chip-list">
                      {activeService.setlist.map((song) => (
                        <span key={song} className="chip">
                          {song}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 style={{ marginBottom: 8 }}>Integrações</h3>
                    <div className="chip-list">
                      {activeService.automation.integrations.map((integration) => (
                        <span key={integration} className="chip">
                          {integration}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid-3">
                  <div className="card" style={{ padding: "16px" }}>
                    <h4>Liderança</h4>
                    <p style={{ color: "#cbd5f5" }}>{activeService.team.worshipLeader}</p>
                  </div>
                  <div className="card" style={{ padding: "16px" }}>
                    <h4>Músicos</h4>
                    <p style={{ color: "#cbd5f5" }}>{activeService.team.musicians.join(", ")}</p>
                  </div>
                  <div className="card" style={{ padding: "16px" }}>
                    <h4>Vocais & Mídia</h4>
                    <p style={{ color: "#cbd5f5" }}>
                      Vocais: {activeService.team.vocals.join(", ")}
                      <br />
                      Mídia: {activeService.team.media.join(", ")}
                    </p>
                  </div>
                </div>

                <div className="panel" style={{ gap: 12 }}>
                  <h3 style={{ margin: 0 }}>Runbook automatizado</h3>
                  <ol style={{ margin: 0, paddingLeft: 20, color: "#cbd5f5", display: "grid", gap: 8 }}>
                    {activeService.automation.runbook.map((step, index) => (
                      <li key={step} style={{ lineHeight: 1.6 }}>
                        {index + 1}. {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div style={{ color: "#94a3b8", fontSize: "0.85rem" }}>
                  Ensaio {formatDate(activeService.rehearsal.date)} às {formatTime(activeService.rehearsal.time)} · {activeService.rehearsal.location}
                </div>
              </div>
            ) : (
              <p>Nenhum culto selecionado.</p>
            )}
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Criar novo culto" subtitle="Planejamento completo e automatizado">
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-grid two">
            <div>
              <label style={{ display: "block", marginBottom: 8 }}>Título do culto</label>
              <input value={serviceForm.title} onChange={(event) => updateForm("title", event.target.value)} />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: 8 }}>Tema</label>
              <input value={serviceForm.theme} onChange={(event) => updateForm("theme", event.target.value)} />
            </div>
          </div>

          <div className="form-grid two">
            <div>
              <label style={{ display: "block", marginBottom: 8 }}>Data</label>
              <input type="date" value={serviceForm.date} onChange={(event) => updateForm("date", event.target.value)} />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: 8 }}>Horário</label>
              <input type="time" value={serviceForm.time} onChange={(event) => updateForm("time", event.target.value)} />
            </div>
          </div>

          <div>
            <label style={{ display: "block", marginBottom: 8 }}>Notas importantes</label>
            <textarea
              value={serviceForm.notes}
              onChange={(event) => updateForm("notes", event.target.value)}
              placeholder="Instruções gerais, clima desejado, etc."
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: 8 }}>Setlist</label>
            <div className="form-grid two">
              {serviceForm.setlist.map((song, index) => (
                <input
                  key={`setlist-${index}`}
                  value={song}
                  onChange={(event) => updateNested("setlist", index, event.target.value)}
                  placeholder="Título da música"
                />
              ))}
            </div>
            <button type="button" className="primary" style={{ marginTop: 12 }} onClick={() => addNestedField("setlist")}>Adicionar música</button>
          </div>

          <div className="grid-3">
            <div>
              <label style={{ display: "block", marginBottom: 8 }}>Líder de louvor</label>
              <input
                value={serviceForm.team.worshipLeader}
                onChange={(event) =>
                  setServiceForm((prev) => ({
                    ...prev,
                    team: { ...prev.team, worshipLeader: event.target.value }
                  }))
                }
                placeholder="Nome"
              />
            </div>
            {[
              { key: "musicians", label: "Músicos" },
              { key: "vocals", label: "Vocais" },
              { key: "media", label: "Mídia" },
              { key: "intercession", label: "Intercessão" }
            ].map(({ key, label }) => (
              <div key={key}>
                <label style={{ display: "block", marginBottom: 8 }}>{label}</label>
                <div className="form-grid">
                  {serviceForm.team[key].map((member, index) => (
                    <input
                      key={`${key}-${index}`}
                      value={member}
                      onChange={(event) => updateNested("team", index, event.target.value, key)}
                      placeholder="Nome"
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="primary"
                  style={{ marginTop: 12 }}
                  onClick={() => addNestedField("team", key)}
                >
                  Adicionar {label.toLowerCase()}
                </button>
              </div>
            ))}
          </div>

          <div className="form-grid two">
            <div>
              <label style={{ display: "block", marginBottom: 8 }}>Data do ensaio</label>
              <input
                type="date"
                value={serviceForm.rehearsal.date}
                onChange={(event) => updateForm("rehearsal", { ...serviceForm.rehearsal, date: event.target.value })}
              />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: 8 }}>Horário do ensaio</label>
              <input
                type="time"
                value={serviceForm.rehearsal.time}
                onChange={(event) => updateForm("rehearsal", { ...serviceForm.rehearsal, time: event.target.value })}
              />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: 8 }}>Local do ensaio</label>
              <input
                value={serviceForm.rehearsal.location}
                onChange={(event) => updateForm("rehearsal", { ...serviceForm.rehearsal, location: event.target.value })}
              />
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
            <button type="submit" className="primary">
              Salvar culto
            </button>
          </div>
        </form>
      </SectionCard>
    </div>
  );
}
