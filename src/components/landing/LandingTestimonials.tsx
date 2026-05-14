import { useReveal } from "./hooks";

interface Testimonial {
  text: string;
  initials: string;
  name: string;
  role: string;
  avatarColor: string;
  featured?: boolean;
}

const TESTIMONIALS: Testimonial[] = [
  {
    text: '"Com o Gestor Eleitoral mapeei mais de 3.000 eleitores em menos de um mês. O mapa de calor por bairro foi decisivo para onde concentrar esforços. Fui eleito com 15% a mais de votos que nas últimas eleições."',
    initials: "MR",
    name: "Marcos Rodrigues",
    role: "Vereador eleito — Macaé/RJ",
    avatarColor: "bg-blue-500",
  },
  {
    text: '"A funcionalidade de relatório por WhatsApp economizou horas de trabalho da minha equipe toda semana. O controle de demandas e a agenda integrada tornaram nossa operação muito mais profissional. Recomendo para qualquer candidato sério."',
    initials: "PS",
    name: "Patrícia Santos",
    role: "Deputada Estadual — São Paulo/SP",
    avatarColor: "bg-emerald-500",
    featured: true,
  },
  {
    text: '"Antes usávamos planilhas e perdíamos muito tempo. Com o Gestor Eleitoral, minha equipe trabalha de forma coordenada. O controle de gastos nos ajudou a ficar dentro do orçamento e a prestação de contas ficou simples."',
    initials: "JA",
    name: "João Almeida",
    role: "Candidato a Vereador — Campos/RJ",
    avatarColor: "bg-amber-500",
  },
];

const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

export default function LandingTestimonials() {
  const headerRef = useReveal();

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 landing-dots-bg opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 lg:px-8 relative z-10">
        <div ref={headerRef} className="landing-reveal text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full badge-amber text-xs font-semibold mb-6" style={{ fontFamily: "Syne, sans-serif" }}>
            DEPOIMENTOS
          </div>
          <h2 className="text-white" style={{ fontFamily: "Bebas Neue, cursive", fontSize: "clamp(2.4rem,5vw,4.2rem)" }}>
            QUEM USA, VENCE
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} delay={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial: t, delay }: { testimonial: Testimonial; delay: number }) {
  const ref = useReveal();
  const delayClass = ["", "landing-delay-2", "landing-delay-3"][delay] ?? "";

  return (
    <div
      ref={ref}
      className={`landing-reveal ${delayClass} rounded-2xl p-7`}
      style={
        t.featured
          ? { background: "linear-gradient(135deg,rgba(37,99,235,.15),rgba(13,21,38,.97))", border: "1px solid rgba(59,130,246,.32)" }
          : { background: "rgba(13,21,38,.82)", border: "1px solid rgba(59,130,246,.12)", backdropFilter: "blur(12px)" }
      }
    >
      <div className="flex gap-0.5 mb-5">
        {[1, 2, 3, 4, 5].map((n) => <StarIcon key={n} />)}
      </div>

      <p className={`text-sm leading-relaxed mb-6 ${t.featured ? "text-slate-200" : "text-slate-300"}`}>
        {t.text}
      </p>

      <div
        className="flex items-center gap-3 pt-4"
        style={{ borderTop: t.featured ? "1px solid rgba(59,130,246,.2)" : "1px solid rgba(255,255,255,.05)" }}
      >
        <div className={`w-10 h-10 rounded-full ${t.avatarColor} flex items-center justify-center font-bold text-white text-sm`}>
          {t.initials}
        </div>
        <div>
          <div className="text-sm font-semibold text-white" style={{ fontFamily: "Syne, sans-serif" }}>{t.name}</div>
          <div className="text-xs" style={{ color: t.featured ? "#60a5fa" : "#64748b" }}>{t.role}</div>
        </div>
      </div>
    </div>
  );
}
