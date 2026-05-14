import { useReveal } from "./hooks";

export default function LandingCta() {
  const ref = useReveal();

  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 landing-grid-bg opacity-60" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%,rgba(37,99,235,.11) 0%,transparent 70%)" }}
      />

      <div ref={ref} className="landing-reveal max-w-4xl mx-auto px-5 lg:px-8 relative z-10 text-center">
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full badge-green text-xs font-semibold mb-8"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          COMECE HOJE MESMO
        </div>

        <h2
          className="text-white mb-6"
          style={{ fontFamily: "Bebas Neue, cursive", fontSize: "clamp(3rem,8vw,6rem)", lineHeight: 0.9 }}
        >
          SUA VITÓRIA<br />
          <span className="landing-grad-text">COMEÇA AQUI</span>
        </h2>

        <p className="text-slate-400 text-lg max-w-xl mx-auto mb-10">
          14 dias grátis. Sem cartão de crédito. Configuração em minutos. Comece a transformar sua campanha agora.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#"
            className="landing-btn-primary px-9 py-4 rounded-xl font-bold text-lg inline-flex items-center gap-2"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
            Começar Grátis — 14 dias
          </a>
          <a
            href="#"
            className="landing-btn-ghost px-9 py-4 rounded-xl font-semibold text-lg"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Agendar Demo
          </a>
        </div>

        <p className="text-slate-600 text-xs mt-7">
          Sem fidelidade · Cancele quando quiser · Dados protegidos pela LGPD
        </p>
      </div>
    </section>
  );
}
