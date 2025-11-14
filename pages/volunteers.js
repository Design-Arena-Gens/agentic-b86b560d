import { useMemo, useState } from "react";
import SectionCard from "../components/SectionCard";
import { services } from "../data/services";
import { volunteers } from "../data/volunteers";

const defaultVolunteer = {
  name: "",
  role: "",
  skills: "",
  availability: "",
  notifications: true
};

export default function VolunteersPage() {
  const [search, setSearch] = useState("");
  const [volunteerForm, setVolunteerForm] = useState(defaultVolunteer);

  const filtered = useMemo(
    () =>
      volunteers.filter((volunteer) =>
        volunteer.name.toLowerCase().includes(search.toLowerCase()) ||
        volunteer.role.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    console.info("Volunteer", volunteerForm);
    setVolunteerForm(defaultVolunteer);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <SectionCard
        title="Escala inteligente"
        subtitle="Orquestração completa dos voluntários e equipes de serviço"
        action={<button className="primary">Gerar escala automática</button>}
      >
        <div className="panel" style={{ gap: 20 }}>
          <input
            className="search-input"
            placeholder="Buscar servo"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <div className="responsive-table">
            <table>
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Papel</th>
                  <th>Disponibilidade</th>
                  <th>Skills</th>
                  <th>Cultos atribuídos</th>
                  <th>Notificações</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((volunteer) => (
                  <tr key={volunteer.id}>
                    <td>{volunteer.name}</td>
                    <td>{volunteer.role}</td>
                    <td>{volunteer.availability.join(", ")}</td>
                    <td>{volunteer.skills.join(", ")}</td>
                    <td>
                      <div className="chip-list">
                        {volunteer.assignedServices.map((serviceId) => {
                          const service = services.find((srv) => srv.id === serviceId);
                          return (
                            <span key={serviceId} className="chip">
                              {service?.title ?? serviceId}
                            </span>
                          );
                        })}
                      </div>
                    </td>
                    <td>{volunteer.notifications ? "Ativo" : "Silenciado"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Cadastrar servo" subtitle="Disponibilize acesso instantâneo ao app">
        <form onSubmit={handleSubmit} className="form-grid two">
          <div>
            <label style={{ display: "block", marginBottom: 8 }}>Nome</label>
            <input
              value={volunteerForm.name}
              onChange={(event) => setVolunteerForm((prev) => ({ ...prev, name: event.target.value }))}
            />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: 8 }}>Função</label>
            <input
              value={volunteerForm.role}
              onChange={(event) => setVolunteerForm((prev) => ({ ...prev, role: event.target.value }))}
            />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: 8 }}>Skills</label>
            <input
              value={volunteerForm.skills}
              onChange={(event) => setVolunteerForm((prev) => ({ ...prev, skills: event.target.value }))}
              placeholder="Separadas por vírgula"
            />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: 8 }}>Disponibilidade</label>
            <input
              value={volunteerForm.availability}
              onChange={(event) => setVolunteerForm((prev) => ({ ...prev, availability: event.target.value }))}
              placeholder="Ex: Domingo, Sexta"
            />
          </div>
          <label style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <input
              type="checkbox"
              checked={volunteerForm.notifications}
              onChange={(event) => setVolunteerForm((prev) => ({ ...prev, notifications: event.target.checked }))}
            />
            Enviar notificações pelo app e WhatsApp
          </label>
          <div style={{ display: "flex", justifyContent: "flex-end", gridColumn: "span 2" }}>
            <button type="submit" className="primary">
              Salvar servo
            </button>
          </div>
        </form>
      </SectionCard>
    </div>
  );
}
