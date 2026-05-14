import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

function AnimatedHero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["eleitores", "apoiadores", "demandas", "votos", "vitórias"],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setTitleNumber((prev) => (prev === titles.length - 1 ? 0 : prev + 1));
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <div className="w-full relative overflow-hidden" style={{ background: "linear-gradient(135deg, #060b18 0%, #0a1020 50%, #060b18 100%)" }}>
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(59,130,246,0.15) 0%, transparent 60%), linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)",
          backgroundSize: "auto, 64px 64px, 64px 64px",
        }}
      />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)", filter: "blur(40px)" }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)", filter: "blur(40px)" }} />

      <div className="container mx-auto relative z-10">
        <div className="flex gap-8 py-24 lg:py-40 items-center justify-center flex-col">

          {/* Eyebrow badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Button variant="secondary" size="sm" className="gap-3 rounded-full px-5 text-xs font-semibold tracking-wide" style={{ fontFamily: "Syne, sans-serif", background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.3)", color: "#60a5fa" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              PLATAFORMA DE INTELIGÊNCIA ELEITORAL
              <MoveRight className="w-3 h-3" />
            </Button>
          </motion.div>

          {/* Headline with animated word */}
          <div className="flex gap-3 flex-col items-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-center text-white"
              style={{ fontFamily: "Bebas Neue, cursive", fontSize: "clamp(3.5rem, 9vw, 8rem)", lineHeight: 0.92, letterSpacing: "-0.01em" }}
            >
              <span>VENÇA A ELEIÇÃO</span>
              <br />
              <span>GERENCIANDO SEUS</span>

              {/* Animated rotating word */}
              <span className="relative flex w-full justify-center overflow-hidden" style={{ height: "clamp(3.5rem, 9vw, 8rem)", marginTop: "0.1em" }}>
                &nbsp;
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className="absolute font-bold"
                    style={{
                      background: "linear-gradient(130deg, #60a5fa 0%, #22d3ee 50%, #10b981 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      fontFamily: "Bebas Neue, cursive",
                    }}
                    initial={{ opacity: 0, y: -100 }}
                    transition={{ type: "spring", stiffness: 50 }}
                    animate={
                      titleNumber === index
                        ? { y: 0, opacity: 1 }
                        : { y: titleNumber > index ? -150 : 150, opacity: 0 }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-lg md:text-xl leading-relaxed text-center max-w-2xl mt-2"
              style={{ color: "#64748b" }}
            >
              Gerencie eleitores, apoiadores, demandas e gastos em uma plataforma de inteligência eleitoral completa. Tome decisões baseadas em dados e maximize cada voto.
            </motion.p>
          </div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-row gap-4 flex-wrap justify-center"
          >
            <Button
              size="lg"
              className="gap-3 rounded-xl font-semibold px-8"
              style={{ fontFamily: "Syne, sans-serif", background: "linear-gradient(135deg, #2563eb, #1d4ed8)", border: "1px solid rgba(99,153,255,0.3)", boxShadow: "0 8px 32px rgba(37,99,235,0.35)" }}
            >
              <Zap className="w-4 h-4" />
              Começar Agora — Grátis
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="gap-3 rounded-xl font-semibold px-8"
              style={{ fontFamily: "Syne, sans-serif" }}
              onClick={() => document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" })}
            >
              Ver Demo <MoveRight className="w-4 h-4" />
            </Button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex items-center gap-4"
          >
            <div className="flex -space-x-2.5">
              {[
                { i: "MR", c: "bg-blue-500" },
                { i: "PS", c: "bg-emerald-500" },
                { i: "JA", c: "bg-amber-500" },
                { i: "LC", c: "bg-purple-500" },
              ].map((a) => (
                <div key={a.i} className={`w-9 h-9 rounded-full border-2 border-[#060b18] ${a.c} flex items-center justify-center text-white text-xs font-bold`}>
                  {a.i}
                </div>
              ))}
            </div>
            <p className="text-sm" style={{ color: "#64748b" }}>
              <span className="text-white font-semibold">500+</span> campanhas ativas hoje
            </p>
          </motion.div>

        </div>
      </div>
    </div>
  );
}

export { AnimatedHero };
