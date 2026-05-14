import { useReveal } from "./hooks";

interface Plan {
  name: string;
  price: string;
  priceColor: string;
  description: string;
  features: string[];
  checkColor: string;
  cta: string;
  ctaStyle: "primary" | "ghost" | "amber";
  popular?: boolean;
}

const PLANS: Plan[] = [
  {
    name: "Candidato",
    price: "97",
    priceColor: "#60a5fa",
    description: "Ideal para candidatos a vereador iniciando a campanha.",
    features: ["Até 1.000 eleitores", "Até 20 apoiadores", "Dashboard completo", "Demandas e agenda", "Relatório WhatsApp", "1 usuário"],
    checkColor: "#10b981",
    cta: "Começar Agora",
    ctaStyle: "ghost",
  },
  {
    name: "Vereador",
    price: "197",
    priceColor: "#60a5fa",
    description: "Para candidatos que levam a sério a gestão da campanha.",
    features: ["Eleitores ilimitados", "Apoiadores ilimitados", "Mapa de calor de votos", "Controle de gastos e materiais", "IA para conversão de apoiadores", "Prestação de contas", "Até 3 usuários", "Suporte prioritário"],
    checkColor: "#60a5fa",
    cta: "Começar Agora",
    ctaStyle: "primary",
    popular: true,
  },
  {
    name: "Deputado",
    price: "397",
    priceColor: "#f59e0b",
    description: "Para campanhas de grande escala e múltiplos municípios.",
    features: ["Tudo do plano Vereador", "Múltiplos municípios", "API de integração", "Treinamento da equipe", "Usuários ilimitados", "Gerente de conta dedicado", "SLA garantido 99,9%"],
    checkColor: "#f59e0b",
    cta: "Falar com Vendas",
    ctaStyle: "amber",
  },
];

export default function LandingPricing() {
  const headerRef = useReveal();

  return (
    <section id="precos" style={{ background: "linear-gradient(180deg,#060b18 0%,#070d1e 100%)" }} className="py-24">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div ref={headerRef} className="landing-reveal text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full badge-blue text-xs font-semibold mb-6" style={{ fontFamily: "Syne, sans-serif" }}>
            PLANOS E PREÇOS
          </div>
          <h2 className="text-white mb-4" style={{ fontFamily: "Bebas Neue, cursive", fontSize: "clamp(2.4rem,5vw,4.2rem)" }}>
            INVISTA NA SUA VITÓRIA
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Planos para cada nível de campanha. Cancele quando quiser, sem fidelidade.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PLANS.map((plan, i) => (
            <PricingCard key={plan.name} plan={plan} delay={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingCard({ plan, delay }: { plan: Plan; delay: number }) {
  const ref = useReveal();
  const delayClass = ["", "landing-delay-2", "landing-delay-3"][delay] ?? "";

  return (
    <div
      ref={ref}
      className={`landing-reveal ${delayClass} rounded-2xl p-8 relative`}
      style={
        plan.popular
          ? { background: "linear-gradient(135deg,rgba(37,99,235,.14),rgba(10,18,32,.97))", border: "1px solid rgba(59,130,246,.38)", boxShadow: "0 0 60px rgba(59,130,246,.12),0 20px 60px rgba(0,0,0,.35)" }
          : { background: "rgba(13,21,38,.82)", border: "1px solid rgba(59,130,246,.12)" }
      }
    >
      {plan.popular && (
        <div
          className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-5 py-1 rounded-full text-xs font-bold text-white"
          style={{ background: "linear-gradient(90deg,#2563eb,#0ea5e9)", fontFamily: "Syne, sans-serif" }}
        >
          ⭐ MAIS POPULAR
        </div>
      )}

      <div
        className="text-xs font-semibold uppercase tracking-widest mb-3"
        style={{ color: plan.popular ? "#60a5fa" : plan.priceColor === "#f59e0b" ? "#f59e0b" : "#94a3b8", fontFamily: "Syne, sans-serif" }}
      >
        {plan.name}
      </div>

      <div className="flex items-end gap-2 mb-2">
        <span style={{ fontFamily: "Bebas Neue, cursive", fontSize: "3rem", color: plan.priceColor, lineHeight: 1 }}>
          {plan.price}
        </span>
        <div className="pb-1 text-slate-400 text-sm">
          <span className="text-slate-300 font-semibold">R$</span> /mês
        </div>
      </div>

      <p className="text-slate-500 text-sm mb-7">{plan.description}</p>

      <ul className="space-y-3 mb-8">
        {plan.features.map((f) => (
          <li key={f} className="flex items-center gap-3 text-sm" style={{ color: plan.popular ? "#e2e8f0" : "#cbd5e1" }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={plan.checkColor} strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            {f}
          </li>
        ))}
      </ul>

      <CtaButton style={plan.ctaStyle} label={plan.cta} />
    </div>
  );
}

function CtaButton({ style, label }: { style: Plan["ctaStyle"]; label: string }) {
  if (style === "primary") {
    return (
      <a href="#" className="landing-btn-primary block text-center py-3 rounded-xl font-semibold" style={{ fontFamily: "Syne, sans-serif" }}>
        {label}
      </a>
    );
  }
  if (style === "amber") {
    return (
      <a
        href="#"
        className="block text-center py-3 rounded-xl font-semibold transition-all"
        style={{ background: "rgba(245,158,11,.1)", border: "1px solid rgba(245,158,11,.3)", color: "#f59e0b", fontFamily: "Syne, sans-serif" }}
      >
        {label}
      </a>
    );
  }
  return (
    <a href="#" className="landing-btn-ghost block text-center py-3 rounded-xl font-semibold" style={{ fontFamily: "Syne, sans-serif" }}>
      {label}
    </a>
  );
}
