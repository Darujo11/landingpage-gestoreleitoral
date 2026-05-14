import { useState } from "react";
import { useReveal } from "./hooks";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: "Como funciona o período de teste gratuito?",
    answer: "Você pode testar o Gestor Eleitoral gratuitamente por 14 dias sem precisar inserir cartão de crédito. Durante o período de teste você tem acesso a todas as funcionalidades do plano Vereador. Após os 14 dias, escolha o plano que melhor se encaixa na sua campanha.",
  },
  {
    question: "Meus dados eleitorais são seguros na plataforma?",
    answer: "Sim. Todos os dados são criptografados em repouso e em trânsito com AES-256. Utilizamos infraestrutura com servidores no Brasil, garantindo conformidade com a LGPD. Seus dados de eleitores e apoiadores nunca são compartilhados com terceiros.",
  },
  {
    question: "Posso importar minha base de eleitores existente?",
    answer: "Sim! O sistema aceita importação via planilha Excel ou CSV com mapeamento inteligente de colunas. A plataforma possui scroll virtual para gerenciar dezenas de milhares de registros com fluidez absoluta.",
  },
  {
    question: "O sistema funciona em celular?",
    answer: "Sim, o Gestor Eleitoral é totalmente responsivo e funciona perfeitamente em smartphones e tablets. Sua equipe de campo pode registrar eleitores, atualizar demandas e consultar informações diretamente pelo celular em qualquer lugar.",
  },
  {
    question: "Posso cancelar a qualquer momento?",
    answer: "Sim, sem fidelidade e sem multa. Você pode cancelar sua assinatura a qualquer momento pelo painel de configurações. Seus dados ficam disponíveis para exportação por 30 dias após o cancelamento.",
  },
];

export default function LandingFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const headerRef = useReveal();
  const listRef = useReveal();

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="faq" className="py-24">
      <div className="max-w-3xl mx-auto px-5 lg:px-8">
        <div ref={headerRef} className="landing-reveal text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full badge-blue text-xs font-semibold mb-6" style={{ fontFamily: "Syne, sans-serif" }}>
            FAQ
          </div>
          <h2 className="text-white" style={{ fontFamily: "Bebas Neue, cursive", fontSize: "clamp(2.4rem,5vw,4.2rem)" }}>
            PERGUNTAS FREQUENTES
          </h2>
        </div>

        <div ref={listRef} className="landing-reveal">
          {FAQS.map((faq, i) => (
            <div
              key={faq.question}
              style={{ borderBottom: "1px solid rgba(255,255,255,.06)" }}
              className="py-5"
            >
              <button
                className="w-full text-left flex items-center justify-between gap-4"
                onClick={() => toggle(i)}
              >
                <span className="font-semibold text-white text-sm md:text-base" style={{ fontFamily: "Syne, sans-serif" }}>
                  {faq.question}
                </span>
                <svg
                  className={`landing-chevron w-5 h-5 text-slate-500 flex-shrink-0 ${openIndex === i ? "rotated" : ""}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              <div className={`landing-faq-body ${openIndex === i ? "open" : ""}`}>
                <p className="text-slate-400 text-sm leading-relaxed pt-3 pb-1">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
