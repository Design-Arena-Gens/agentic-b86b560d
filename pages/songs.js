import { useMemo, useState } from "react";
import SectionCard from "../components/SectionCard";
import { songs } from "../data/songs";

const defaultSong = {
  title: "",
  key: "",
  bpm: 0,
  arrangement: "",
  categories: "",
  notes: ""
};

export default function SongsPage() {
  const [search, setSearch] = useState("");
  const [songForm, setSongForm] = useState(defaultSong);

  const filtered = useMemo(() => {
    return songs.filter((song) => song.title.toLowerCase().includes(search.toLowerCase()));
  }, [search]);

  const handleSubmit = (event) => {
    event.preventDefault();
    console.info("New song", songForm);
    setSongForm(defaultSong);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <SectionCard
        title="Biblioteca integrada"
        subtitle="Repertório, arranjos, multitracks e notas distribuídas automaticamente"
      >
        <div className="panel" style={{ gap: 20 }}>
          <div className="flex-between">
            <input
              className="search-input"
              placeholder="Buscar música"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <button className="primary">Importar do WorshipTools</button>
          </div>
          <div className="responsive-table">
            <table>
              <thead>
                <tr>
                  <th>Música</th>
                  <th>Tom</th>
                  <th>BPM</th>
                  <th>Arranjo</th>
                  <th>Categorias</th>
                  <th>Último uso</th>
                  <th>Recursos</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((song) => (
                  <tr key={song.id}>
                    <td>{song.title}</td>
                    <td>{song.key}</td>
                    <td>{song.bpm}</td>
                    <td>{song.arrangement}</td>
                    <td>{song.categories.join(", ")}</td>
                    <td>{song.lastUsed}</td>
                    <td>
                      <div className="chip-list">
                        <span className="chip">Letra</span>
                        <span className="chip">ChordPro</span>
                        {song.resources.multitracks ? <span className="chip">MultiTracks</span> : null}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Adicionar música" subtitle="Distribua automaticamente para a equipe">
        <form onSubmit={handleSubmit} className="form-grid two">
          <div>
            <label style={{ display: "block", marginBottom: 8 }}>Título</label>
            <input value={songForm.title} onChange={(event) => setSongForm((prev) => ({ ...prev, title: event.target.value }))} />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: 8 }}>Tom</label>
            <input value={songForm.key} onChange={(event) => setSongForm((prev) => ({ ...prev, key: event.target.value }))} />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: 8 }}>BPM</label>
            <input
              type="number"
              value={songForm.bpm}
              onChange={(event) => setSongForm((prev) => ({ ...prev, bpm: Number(event.target.value) }))}
            />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: 8 }}>Arranjo</label>
            <input
              value={songForm.arrangement}
              onChange={(event) => setSongForm((prev) => ({ ...prev, arrangement: event.target.value }))}
            />
          </div>
          <div style={{ gridColumn: "span 2" }}>
            <label style={{ display: "block", marginBottom: 8 }}>Categorias</label>
            <input
              value={songForm.categories}
              onChange={(event) => setSongForm((prev) => ({ ...prev, categories: event.target.value }))}
              placeholder="Separadas por vírgula"
            />
          </div>
          <div style={{ gridColumn: "span 2" }}>
            <label style={{ display: "block", marginBottom: 8 }}>Notas</label>
            <textarea
              value={songForm.notes}
              onChange={(event) => setSongForm((prev) => ({ ...prev, notes: event.target.value }))}
              placeholder="Instruções para a equipe"
            />
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gridColumn: "span 2" }}>
            <button type="submit" className="primary">
              Salvar música
            </button>
          </div>
        </form>
      </SectionCard>
    </div>
  );
}
