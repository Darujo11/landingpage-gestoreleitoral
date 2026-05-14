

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

export default function LandingHero() {
  return (
    <section className="landing-grid-bg min-h-screen flex items-center pt-16 relative overflow-hidden">
      {/* Radar rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div style={{ position: "relative", width: 320, height: 320, opacity: 0.7 }}>
          <div className="landing-ring" />
          <div className="landing-ring" />
          <div className="landing-ring" />
        </div>
      </div>

      {/* Ambient orbs */}
      <div className="landing-orb1 absolute pointer-events-none" style={{ top: "15%", right: "5%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(59,130,246,.07) 0%,transparent 70%)" }} />
      <div className="landing-orb2 absolute pointer-events-none" style={{ bottom: "10%", left: "-5%", width: 380, height: 380, borderRadius: "50%", background: "radial-gradient(circle,rgba(16,185,129,.06) 0%,transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-0 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-10 items-center">

          {/* Left */}
          <div>
            <div className="landing-anim-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-full badge-blue text-xs font-semibold mb-7" style={{ fontFamily: "Syne, sans-serif" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              PLATAFORMA DE INTELIGÊNCIA ELEITORAL
            </div>

            <h1
              className="text-white mb-5 landing-anim-1"
              style={{ fontFamily: "Bebas Neue, cursive", fontSize: "clamp(3.8rem,9.5vw,8.5rem)", lineHeight: 0.92 }}
            >
              VENÇA A<br />
              <span className="landing-grad-text">ELEIÇÃO</span><br />
              COM DADOS
            </h1>

            <p className="text-slate-400 text-lg max-w-lg mb-9 leading-relaxed landing-anim-2">
              Gerencie eleitores, apoiadores, demandas e gastos em uma plataforma de inteligência eleitoral completa. Tome decisões baseadas em dados e maximize cada voto.
            </p>

            <div className="flex flex-wrap gap-4 mb-12 landing-anim-3">
              <a href="#" className="landing-btn-primary px-7 py-3.5 rounded-xl font-semibold text-base inline-flex items-center gap-2" style={{ fontFamily: "Syne, sans-serif" }}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>
                Começar Agora
              </a>
              <a href="#demo" className="landing-btn-ghost px-7 py-3.5 rounded-xl font-semibold text-base inline-flex items-center gap-2" style={{ fontFamily: "Syne, sans-serif" }}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polygon points="10 8 16 12 10 16 10 8" /></svg>
                Ver Demo
              </a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4 landing-anim-4">
              <div className="flex -space-x-2.5">
                {[
                  { initials: "MR", color: "bg-blue-500" },
                  { initials: "PS", color: "bg-emerald-500" },
                  { initials: "JA", color: "bg-amber-500" },
                  { initials: "LC", color: "bg-purple-500" },
                ].map((a) => (
                  <div key={a.initials} className={`w-9 h-9 rounded-full border-2 border-[#060b18] ${a.color} flex items-center justify-center text-white text-xs font-bold`}>
                    {a.initials}
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-400">
                <span className="text-white font-semibold">500+</span> campanhas ativas hoje
              </p>
            </div>
          </div>

          {/* Right: mockup */}
          <div className="landing-anim-dash">
            <div style={{ transform: "perspective(1100px) rotateY(-7deg) rotateX(4deg)" }}>
              <DashboardMockupMini />
            </div>
            <div style={{ marginTop: -30, height: 60, background: "linear-gradient(to top,rgba(59,130,246,.12),transparent)", filter: "blur(24px)" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
