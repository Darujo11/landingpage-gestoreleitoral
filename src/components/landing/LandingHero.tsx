

function DashboardMockupMini() {
  return (
    <div className="landing-dash">
      <div className="landing-titlebar">
        <div className="landing-dot bg-red-500" />
        <div className="landing-dot bg-amber-400" />
        <div className="landing-dot bg-green-500" />
        <span className="text-xs text-slate-600 ml-3" style={{ fontFamily: "JetBrains Mono, monospace" }}>
          gestor-eleitoral.app — Painel de Controle
        </span>
      </div>

      <div style={{ display: "flex", height: 330, overflow: "hidden" }}>
        {/* Sidebar */}
        <div style={{ width: 152, background: "#071020", borderRight: "1px solid rgba(59,130,246,.1)", padding: "10px 8px", flexShrink: 0 }}>
          {[
            { icon: "📊", label: "Painel", active: true },
            { icon: "👥", label: "Eleitores" },
            { icon: "🤝", label: "Apoiadores" },
            { icon: "🗺️", label: "Mapa Votos" },
            { icon: "📋", label: "Demandas" },
            { icon: "💰", label: "Gastos" },
            { icon: "🎯", label: "Metas" },
            { icon: "📅", label: "Agenda" },
          ].map((item) => (
            <div key={item.label} className={`landing-sidebar-item${item.active ? " active" : ""}`}>
              <span>{item.icon}</span>
              <span style={{ fontSize: 11, color: item.active ? "#60a5fa" : "#475569", fontFamily: "DM Sans, sans-serif", fontWeight: item.active ? 600 : 400 }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Main */}
        <div style={{ flex: 1, padding: 14, background: "#0a1220", overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 13, color: "#f1f5f9", fontWeight: 700, fontFamily: "DM Sans, sans-serif" }}>Painel de Controle</div>
              <div style={{ fontSize: 10, color: "#475569", fontFamily: "DM Sans, sans-serif" }}>Inteligência eleitoral em tempo real</div>
            </div>
            <div style={{ fontSize: 10, padding: "3px 9px", borderRadius: 5, background: "rgba(16,185,129,.13)", color: "#34d399", border: "1px solid rgba(16,185,129,.25)", fontFamily: "DM Sans, sans-serif", display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#10b981", display: "inline-block" }} />
              Ao vivo
            </div>
          </div>

          {/* KPIs */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 12 }}>
            {[
              { label: "Eleitores", value: "2.847", color: "#60a5fa", sub: "↑ +143 hoje", subColor: "#10b981" },
              { label: "Apoiadores", value: "148", color: "#10b981", sub: "↑ +12 semana", subColor: "#10b981" },
              { label: "Votos Proj.", value: "1.923", color: "#f59e0b", sub: "73% da meta", subColor: "#f59e0b" },
              { label: "Gastos", value: "R$34.500", color: "#f87171", sub: "Acumulado", subColor: "#475569" },
            ].map((k) => (
              <div key={k.label} className="landing-kpi">
                <div style={{ fontSize: 9, color: "#475569", marginBottom: 4, fontFamily: "DM Sans, sans-serif", textTransform: "uppercase", letterSpacing: ".05em" }}>{k.label}</div>
                <div style={{ fontFamily: "Bebas Neue, cursive", fontSize: k.label === "Gastos" ? 15 : 20, color: k.color, lineHeight: 1 }}>{k.value}</div>
                <div style={{ fontSize: 9, color: k.subColor, fontFamily: "DM Sans, sans-serif" }}>{k.sub}</div>
              </div>
            ))}
          </div>

          {/* Mini charts */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <div style={{ background: "#0f1a2e", borderRadius: 8, border: "1px solid rgba(59,130,246,.14)", padding: 10 }}>
              <div style={{ fontSize: 10, color: "#94a3b8", marginBottom: 8, fontFamily: "DM Sans, sans-serif", fontWeight: 600 }}>🎯 Projeção de Votos</div>
              <div style={{ fontFamily: "Bebas Neue, cursive", fontSize: 30, color: "#60a5fa", lineHeight: 1, marginBottom: 6 }}>73%</div>
              <div style={{ height: 6, background: "rgba(255,255,255,.05)", borderRadius: 3, overflow: "hidden", marginBottom: 6 }}>
                <div style={{ height: "100%", width: "73%", background: "linear-gradient(90deg,#10b981,#34d399)", borderRadius: 3 }} />
              </div>
              <div style={{ fontSize: 8, color: "#475569", fontFamily: "DM Sans, sans-serif" }}>892 confirmados · 731 pendentes</div>
            </div>
            <div style={{ background: "#0f1a2e", borderRadius: 8, border: "1px solid rgba(59,130,246,.14)", padding: 10 }}>
              <div style={{ fontSize: 10, color: "#94a3b8", marginBottom: 8, fontFamily: "DM Sans, sans-serif", fontWeight: 600 }}>📋 Demandas</div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 52 }}>
                {[
                  { h: "90%", color: "#ef4444", label: "Urgente" },
                  { h: "60%", color: "#f59e0b", label: "Alta" },
                  { h: "40%", color: "#3b82f6", label: "Média" },
                  { h: "20%", color: "#334155", label: "Baixa" },
                ].map((b) => (
                  <div key={b.label} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, height: "100%", justifyContent: "flex-end" }}>
                    <div style={{ width: "100%", background: b.color, borderRadius: "2px 2px 0 0", height: b.h }} />
                    <div style={{ fontSize: 7, color: b.color, fontFamily: "DM Sans, sans-serif" }}>{b.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { AnimatedHero } from "@/components/ui/animated-hero";

export default function LandingHero() {
  return (
    <div className="pt-16">
      {/* Animated hero com palavra rotativa */}
      <AnimatedHero />

      {/* Dashboard preview com perspectiva */}
      <div className="relative pb-24 overflow-hidden" style={{ background: "#060b18" }}>
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <p
            className="text-center text-xs uppercase tracking-widest mb-8"
            style={{ color: "#334155", fontFamily: "Syne, sans-serif" }}
          >
            Interface real do sistema
          </p>

          <div style={{ transform: "perspective(1200px) rotateX(6deg)", transformOrigin: "top center" }}>
            <DashboardMockupMini />
          </div>

          {/* Fade bottom */}
          <div
            className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
            style={{ background: "linear-gradient(to top, #060b18 0%, transparent 100%)" }}
          />
        </div>
      </div>
    </div>
  );
}
