import { useMemo, useState } from "react";
import SectionCard from "../components/SectionCard";
import { mediaAssets } from "../data/media";
import { services } from "../data/services";

const defaultMedia = {
  name: "",
  type: "Áudio",
  tags: "",
  linkedServices: [],
  storage: "cloud"
};

export default function MediaPage() {
  const [search, setSearch] = useState("");
  const [mediaForm, setMediaForm] = useState(defaultMedia);

  const filtered = useMemo(
    () =>
      mediaAssets.filter((asset) =>
        asset.name.toLowerCase().includes(search.toLowerCase()) ||
        asset.tags.join(" ").toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  const toggleService = (serviceId) => {
    setMediaForm((prev) => {
      const exists = prev.linkedServices.includes(serviceId);
      return {
        ...prev,
        linkedServices: exists
          ? prev.linkedServices.filter((id) => id !== serviceId)
          : [...prev.linkedServices, serviceId]
      };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.info("Media asset", mediaForm);
    setMediaForm(defaultMedia);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <SectionCard
        title="Biblioteca central"
        subtitle="Gerencie loops, letras, artes, roteiros e sincronize com todas as plataformas"
        action={<button className="primary">Sincronizar cloud</button>}
      >
        <div className="panel" style={{ gap: 20 }}>
          <input
            className="search-input"
            placeholder="Buscar mídia"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <div className="responsive-table">
            <table>
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Tipo</th>
                  <th>Tags</th>
                  <th>Cultos linkados</th>
                  <th>Armazenamento</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((asset) => (
                  <tr key={asset.id}>
                    <td>{asset.name}</td>
                    <td>{asset.type}</td>
                    <td>{asset.tags.join(", ")}</td>
                    <td>
                      <div className="chip-list">
                        {asset.linkedServices.map((serviceId) => {
                          const service = services.find((srv) => srv.id === serviceId);
                          return (
                            <span key={serviceId} className="chip">
                              {service?.title ?? serviceId}
                            </span>
                          );
                        })}
                      </div>
                    </td>
                    <td>{asset.storage}</td>
                    <td>{asset.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Cadastrar mídia" subtitle="Distribua automaticamente para app de músicos, projeção e transmissão">
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-grid two">
            <div>
              <label style={{ display: "block", marginBottom: 8 }}>Nome</label>
              <input
                value={mediaForm.name}
                onChange={(event) => setMediaForm((prev) => ({ ...prev, name: event.target.value }))}
              />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: 8 }}>Tipo</label>
              <select value={mediaForm.type} onChange={(event) => setMediaForm((prev) => ({ ...prev, type: event.target.value }))}>
                <option>Áudio</option>
                <option>Visual</option>
                <option>Documento</option>
                <option>Video</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: "block", marginBottom: 8 }}>Tags</label>
            <input
              value={mediaForm.tags}
              onChange={(event) => setMediaForm((prev) => ({ ...prev, tags: event.target.value }))}
              placeholder="Separadas por vírgula"
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: 8 }}>Cultos vinculados</label>
            <div className="chip-list">
              {services.map((service) => {
                const active = mediaForm.linkedServices.includes(service.id);
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => toggleService(service.id)}
                    className="chip"
                    style={{
                      border: active ? "1px solid rgba(99, 102, 241, 0.7)" : "1px solid transparent",
                      background: active ? "rgba(99, 102, 241, 0.25)" : "rgba(203, 213, 225, 0.16)",
                      color: active ? "#e0e7ff" : "inherit"
                    }}
                  >
                    {service.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label style={{ display: "block", marginBottom: 8 }}>Armazenamento</label>
            <select
              value={mediaForm.storage}
              onChange={(event) => setMediaForm((prev) => ({ ...prev, storage: event.target.value }))}
            >
              <option value="cloud">Cloud</option>
              <option value="local">Local</option>
              <option value="híbrido">Híbrido</option>
            </select>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button type="submit" className="primary">
              Salvar mídia
            </button>
          </div>
        </form>
      </SectionCard>
    </div>
  );
}
