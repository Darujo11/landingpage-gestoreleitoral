import { useReveal } from "./hooks";

interface Feature {
  icon: string;
  title: string;
  description: string;
  iconBg: string;
  iconBorder: string;
  badges: { label: string; variant: string }[];
}

const FEATURES: Feature[] = [
  {
    icon: "📊",
    title: "Painel de Controle",
    description: "Dashboard em tempo real com KPIs, projeção de votos, alertas inteligentes e ranking de indicações. Sua campanha em um único lugar.",
    iconBg: "rgba(59,130,246,0.1)", iconBorder: "rgba(59,130,246,0.2)",
    badges: [{ label: "Tempo real", variant: "badge-blue" }, { label: "KPIs", variant: "badge-green" }],
  },
  {
    icon: "👥",
    title: "Gestão de Eleitores",
    description: "Cadastro de milhares de eleitores com scroll virtual de alta performance. Status por Confirmado, Pendente, Indeciso e Não localizado.",
    iconBg: "rgba(16,185,129,0.1)", iconBorder: "rgba(16,185,129,0.2)",
    badges: [{ label: "Virtual Scroll", variant: "badge-green" }, { label: "Filtros avançados", variant: "badge-blue" }],
  },
  {
    icon: "🤝",
    title: "Rede de Apoiadores",
    description: "Gerencie apoiadores com metas de votos, controle de reuniões, ranking de indicações e assistente IA para conversão de eleitores.",
    iconBg: "rgba(245,158,11,0.1)", iconBorder: "rgba(245,158,11,0.2)",
    badges: [{ label: "Ranking", variant: "badge-amber" }, { label: "IA integrada", variant: "badge-blue" }],
  },
  {
    icon: "🗺️",
    title: "Mapa de Votos",
    description: "Mapa de calor geográfico por bairro mostrando densidade de votos e atingimento de meta por liderança. Identifique territórios críticos.",
    iconBg: "rgba(34,211,238,0.1)", iconBorder: "rgba(34,211,238,0.2)",
    badges: [{ label: "Mapa de calor", variant: "badge-blue" }, { label: "Por bairro", variant: "badge-green" }],
  },
  {
    icon: "📋",
    title: "Central de Demandas",
    description: "Controle pedidos e demandas com prioridade Urgente/Alta/Média/Baixa, prazos definidos e alertas automáticos de vencimento.",
    iconBg: "rgba(239,68,68,0.1)", iconBorder: "rgba(239,68,68,0.2)",
    badges: [{ label: "Urgente", variant: "badge-red" }, { label: "Com prazos", variant: "badge-amber" }],
  },
  {
    icon: "💬",
    title: "WhatsApp & Relatórios",
    description: "Envie relatórios completos da campanha via WhatsApp com um clique. Controle de gastos e prestação de contas em PDF e Excel.",
    iconBg: "rgba(16,185,129,0.1)", iconBorder: "rgba(16,185,129,0.2)",
    badges: [{ label: "WhatsApp", variant: "badge-green" }, { label: "PDF / Excel", variant: "badge-blue" }],
  },
  {
    icon: "📅",
    title: "Agenda Eleitoral",
    description: "Calendário completo de eventos da campanha com controle de status e registro de resultados. Alertas para eventos sem resultado registrado.",
    iconBg: "rgba(168,85,247,0.1)", iconBorder: "rgba(168,85,247,0.2)",
    badges: [{ label: "Calendário", variant: "badge-blue" }, { label: "Resultados", variant: "badge-green" }],
  },
  {
    icon: "💰",
    title: "Controle de Gastos",
    description: "Controle financeiro completo da campanha. Registro de despesas por categoria, fornecedor e período. Prestação de contas integrada.",
    iconBg: "rgba(239,68,68,0.1)", iconBorder: "rgba(239,68,68,0.2)",
    badges: [{ label: "Financeiro", variant: "badge-red" }, { label: "Relatórios", variant: "badge-amber" }],
  },
  {
    icon: "📦",
    title: "Material de Campanha",
    description: "Gestão de estoque de materiais eleitorais: santinhos, camisetas, bonés e adesivos. Controle de distribuição e quantidade restante.",
    iconBg: "rgba(99,102,241,0.1)", iconBorder: "rgba(99,102,241,0.2)",
    badges: [{ label: "Estoque", variant: "badge-blue" }, { label: "Distribuição", variant: "badge-green" }],
  },
];

const DELAYS = ["", "landing-delay-1", "landing-delay-2", "landing-delay-1", "landing-delay-2", "landing-delay-3", "landing-delay-1", "landing-delay-2", "landing-delay-3"];

export default function LandingFeatures() {
  const headerRef = useReveal();

  return (
    <section id="funcionalidades" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 50% at 50% 50%,rgba(59,130,246,.05) 0%,transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-5 lg:px-8 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="landing-reveal text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full badge-blue text-xs font-semibold mb-6" style={{ fontFamily: "Syne, sans-serif" }}>
            FUNCIONALIDADES
          </div>
          <h2 className="text-white mb-4" style={{ fontFamily: "Bebas Neue, cursive", fontSize: "clamp(2.4rem,5vw,4.2rem)" }}>
            TUDO QUE SUA CAMPANHA PRECISA
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Uma plataforma completa para gerenciar cada aspecto da sua campanha com precisão e inteligência.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} feature={f} delay={DELAYS[i]} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature, delay }: { feature: Feature; delay: string }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`landing-reveal landing-glass rounded-2xl p-6 ${delay}`}>
      <div
        className="landing-ficon mb-4"
        style={{ background: feature.iconBg, border: `1px solid ${feature.iconBorder}` }}
      >
        {feature.icon}
      </div>
      <h3 className="font-bold text-white text-lg mb-2" style={{ fontFamily: "Syne, sans-serif" }}>
        {feature.title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
      <div className="flex flex-wrap gap-2 mt-4">
        {feature.badges.map((b) => (
          <span key={b.label} className={`text-xs px-2 py-0.5 rounded-full ${b.variant}`} style={{ fontFamily: "Syne, sans-serif" }}>
            {b.label}
          </span>
        ))}
      </div>
    </div>
  );
}
