import { useReveal } from "./hooks";

const SIDEBAR_ITEMS = [
  { icon: "📊", label: "Painel", active: true },
  { icon: "🏙️", label: "Cidades" },
  { icon: "👥", label: "Eleitores" },
  { icon: "🤝", label: "Apoiadores" },
  { icon: "📋", label: "Demandas" },
  { icon: "📅", label: "Agenda" },
  { icon: "💰", label: "Gastos" },
  { icon: "📦", label: "Material" },
  { icon: "🗺️", label: "Mapa Votos" },
  { icon: "🎯", label: "Metas" },
  { icon: "💬", label: "WhatsApp" },
];

const KPIS = [
  { label: "Cidades", value: "18", color: "#60a5fa", sub: "cadastradas", subColor: "#475569", icon: "🏙️" },
  { label: "Eleitores", value: "2.847", color: "#e2e8f0", sub: "↑ +143 hoje", subColor: "#10b981", icon: "👥" },
  { label: "Apoiadores Ativos", value: "148", color: "#10b981", sub: "↑ +12 semana", subColor: "#10b981", icon: "🤝" },
  { label: "Votos Esperados", value: "1.923", color: "#f59e0b", sub: "73% da meta", subColor: "#f59e0b", icon: "🗳️" },
];

const RANKING = [
  { name: "Carlos Mendes", city: "Macaé", votos: 89, badgeBg: "#f59e0b", badgeColor: "#000" },
  { name: "Ana Paula Lima", city: "Campos", votos: 67, badgeBg: "#94a3b8", badgeColor: "#000" },
  { name: "José Roberto", city: "Macaé", votos: 52, badgeBg: "#92400e", badgeColor: "#fff" },
  { name: "Fernanda Costa", city: "Rio das Ostras", votos: 38, badgeBg: "#334155", badgeColor: "#94a3b8" },
];

export default function LandingDashboard() {
  const headerRef = useReveal();
  const mockupRef = useReveal();

  return (
    <section id="demo" style={{ background: "linear-gradient(180deg,#060b18 0%,#070d1e 50%,#060b18 100%)" }} className="py-24">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="landing-reveal text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full badge-green text-xs font-semibold mb-6" style={{ fontFamily: "Syne, sans-serif" }}>
            DEMO AO VIVO
          </div>
          <h2 className="text-white mb-4" style={{ fontFamily: "Bebas Neue, cursive", fontSize: "clamp(2.4rem,5vw,4.2rem)" }}>
            VEJA O SISTEMA EM AÇÃO
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Interface limpa e poderosa, projetada para tomadas de decisão rápidas em qualquer momento da campanha.
          </p>
        </div>

        {/* Full Mockup */}
        <div ref={mockupRef} className="landing-reveal">
          <div className="landing-dash max-w-5xl mx-auto">
            {/* Titlebar */}
            <div className="landing-titlebar">
              <div className="landing-dot bg-red-500" />
              <div className="landing-dot bg-amber-400" />
              <div className="landing-dot bg-green-500" />
              <div className="flex-1 mx-6">
                <div style={{ background: "rgba(255,255,255,.05)", borderRadius: 5, padding: "3px 12px", textAlign: "center", maxWidth: 320, margin: "0 auto" }}>
                  <span style={{ fontSize: 11, color: "#475569", fontFamily: "JetBrains Mono, monospace" }}>🔒 gestor-eleitoral.app/painel</span>
                </div>
              </div>
              <span style={{ fontSize: 11, color: "#334155", fontFamily: "JetBrains Mono, monospace" }} className="hidden sm:block">Eleição 2024</span>
            </div>

            {/* Content */}
            <div style={{ display: "flex", minHeight: 500, overflow: "hidden" }}>
              {/* Sidebar */}
              <div style={{ width: 196, background: "#071020", borderRight: "1px solid rgba(59,130,246,.1)", padding: "16px 10px", flexShrink: 0, display: "flex", flexDirection: "column" }}>
                <div style={{ padding: 10, borderBottom: "1px solid rgba(255,255,255,.05)", marginBottom: 14, display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 30, height: 30, background: "#2563eb", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>🗳️</div>
                  <div>
                    <div style={{ fontSize: 11, color: "#e2e8f0", fontWeight: 700, fontFamily: "DM Sans, sans-serif" }}>GestorEleitoral</div>
                    <div style={{ fontSize: 9, color: "#475569", fontFamily: "DM Sans, sans-serif" }}>Campanha 2024</div>
                  </div>
                </div>
                {SIDEBAR_ITEMS.map((item) => (
                  <div key={item.label} className={`landing-sidebar-item${item.active ? " active" : ""}`}>
                    <span>{item.icon}</span>
                    <span style={{ fontSize: 11, color: item.active ? "#60a5fa" : "#64748b", fontFamily: "DM Sans, sans-serif", fontWeight: item.active ? 600 : 400 }}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Main content */}
              <div style={{ flex: 1, padding: 22, background: "#0a1220", overflow: "hidden" }}>
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
                  <div>
                    <div style={{ fontSize: 17, color: "#f1f5f9", fontWeight: 700, fontFamily: "DM Sans, sans-serif" }}>Painel de Controle</div>
                    <div style={{ fontSize: 12, color: "#475569", fontFamily: "DM Sans, sans-serif" }}>Inteligência eleitoral em tempo real</div>
                  </div>
                  <div style={{ fontSize: 11, padding: "5px 12px", borderRadius: 7, background: "rgba(16,185,129,.11)", color: "#34d399", border: "1px solid rgba(16,185,129,.22)", fontFamily: "DM Sans, sans-serif", display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981", display: "inline-block" }} />
                    Sistema ao vivo
                  </div>
                </div>

                {/* KPI row */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 14 }}>
                  {KPIS.map((k) => (
                    <div key={k.label} className="landing-kpi" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <div style={{ fontSize: 10, color: "#475569", marginBottom: 6, fontFamily: "DM Sans, sans-serif", textTransform: "uppercase", letterSpacing: ".06em" }}>{k.label}</div>
                        <div style={{ fontFamily: "Bebas Neue, cursive", fontSize: 28, color: k.color, lineHeight: 1 }}>{k.value}</div>
                        <div style={{ fontSize: 9, color: k.subColor, fontFamily: "DM Sans, sans-serif", marginTop: 2 }}>{k.sub}</div>
                      </div>
                      <span style={{ fontSize: 18 }}>{k.icon}</span>
                    </div>
                  ))}
                </div>

                {/* Charts row */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  {/* Projeção */}
                  <div style={{ background: "#0f1a2e", borderRadius: 10, border: "1px solid rgba(59,130,246,.14)", padding: 16 }}>
                    <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 14, fontFamily: "DM Sans, sans-serif", fontWeight: 600 }}>🎯 Projeção de Votos</div>
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 12, marginBottom: 12 }}>
                      <div style={{ fontFamily: "Bebas Neue, cursive", fontSize: 44, color: "#60a5fa", lineHeight: 1 }}>73%</div>
                      <div style={{ fontSize: 11, color: "#475569", fontFamily: "DM Sans, sans-serif", paddingBottom: 4 }}>1.923 de 2.630<br />votos projetados</div>
                    </div>
                    <div style={{ height: 8, background: "rgba(255,255,255,.05)", borderRadius: 4, overflow: "hidden", marginBottom: 10 }}>
                      <div style={{ height: "100%", width: "73%", background: "linear-gradient(90deg,#10b981,#34d399)", borderRadius: 4 }} />
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                      {[
                        { color: "#10b981", label: "Confirmados:", val: "892" },
                        { color: "#f59e0b", label: "Pendentes:", val: "731" },
                        { color: "#3b82f6", label: "Indecisos:", val: "300" },
                        { color: "#475569", label: "Faltam:", val: "707" },
                      ].map((item) => (
                        <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <div style={{ width: 8, height: 8, borderRadius: "50%", background: item.color, flexShrink: 0 }} />
                          <span style={{ fontSize: 10, color: "#475569", fontFamily: "DM Sans, sans-serif" }}>
                            {item.label} <b style={{ color: "#94a3b8" }}>{item.val}</b>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Ranking */}
                  <div style={{ background: "#0f1a2e", borderRadius: 10, border: "1px solid rgba(245,158,11,.2)", padding: 16 }}>
                    <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 12, fontFamily: "DM Sans, sans-serif", fontWeight: 600, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span>🏆 Ranking de Indicações</span>
                      <span style={{ fontSize: 10, color: "#f59e0b", background: "rgba(245,158,11,.1)", padding: "2px 8px", borderRadius: 4, border: "1px solid rgba(245,158,11,.2)" }}>Top 4</span>
                    </div>
                    {RANKING.map((r, i) => (
                      <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 0", borderBottom: i < RANKING.length - 1 ? "1px solid rgba(255,255,255,.04)" : "none" }}>
                        <div style={{ width: 22, height: 22, borderRadius: "50%", background: r.badgeBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 700, color: r.badgeColor, flexShrink: 0 }}>{i + 1}</div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 11, color: "#e2e8f0", fontFamily: "DM Sans, sans-serif", fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.name}</div>
                          <div style={{ fontSize: 9, color: "#475569", fontFamily: "DM Sans, sans-serif" }}>{r.city}</div>
                        </div>
                        <div style={{ fontSize: 12, color: "#10b981", fontFamily: "Bebas Neue, cursive" }}>{r.votos} ✓</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
