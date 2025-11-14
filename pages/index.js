import ServiceCard from "../components/ServiceCard";
import SectionCard from "../components/SectionCard";
import MetricCard from "../components/MetricCard";
import ServiceScheduleBoard from "../components/ServiceScheduleBoard";
import Timeline from "../components/Timeline";
import { services } from "../data/services";
import { automations } from "../data/automations";
import { analytics } from "../data/analytics";

const strategicTimeline = [
  {
    title: "Sincronização multiplataforma",
    description: "Check de status dos aplicativos mobile e desktop" ,
    meta: "Hoje · 10:00"
  },
  {
    title: "Revisar repertório",
    description: "Sugestão automática baseada em músicas mais cantadas",
    meta: "Hoje · 14:30"
  },
  {
    title: "Briefing com mídia",
    description: "Integração com OBS + YouTube, confirmar cenas",
    meta: "Amanhã · 09:00"
  }
];

export default function Dashboard() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div className="cards-grid">
        {analytics.overview.map((metric) => (
          <MetricCard key={metric.id} {...metric} />
        ))}
      </div>

      <div className="grid-2">
        <SectionCard
          title="Cultos em destaque"
          subtitle="Visão consolidada dos próximos encontros"
          action={<button className="primary">Novo culto</button>}
        >
          <div className="cards-grid">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Automações prontas"
          subtitle="Fluxos que mantém tudo em sincronia"
          action={<button className="primary">Criar automação</button>}
        >
          <div className="list">
            {automations.map((automation) => (
              <div key={automation.id} className="list-row">
                <div>
                  <div style={{ fontWeight: 600 }}>{automation.name}</div>
                  <div style={{ color: "#94a3b8", fontSize: "0.85rem" }}>{automation.trigger}</div>
                </div>
                <div style={{ color: "#cbd5f5", fontSize: "0.85rem" }}>
                  {automation.actions.length} ações
                </div>
                <div style={{ textAlign: "right" }}>
                  <span className="tag">{automation.status}</span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid-2">
        <ServiceScheduleBoard />
        <SectionCard title="Linha estratégica" subtitle="Foco da liderança">
          <Timeline items={strategicTimeline} />
        </SectionCard>
      </div>

      <SectionCard
        title="Assistente inteligente"
        subtitle="Sugestões baseadas em dados reais e engajamento"
      >
        <div className="smart-assist">
          <div className="smart-card">
            <h3>Repertório balanceado</h3>
            <p>
              Sugerir inserir "Santo Espírito" no culto de domingo para aumentar participação.
            </p>
            <button className="primary">Aplicar ao culto</button>
          </div>
          <div className="smart-card">
            <h3>Equipe mídia</h3>
            <p>
              Enviar treinamento rápido sobre nova cena de iluminação para equipe Jovem.
            </p>
            <button className="primary">Agendar envio</button>
          </div>
          <div className="smart-card">
            <h3>Automação extra</h3>
            <p>
              Criar fluxo para publicar resumo do culto no Telegram após transmissão.
            </p>
            <button className="primary">Gerar automação</button>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
