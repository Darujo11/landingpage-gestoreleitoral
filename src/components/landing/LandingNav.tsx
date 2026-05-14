export default function LandingNav() {
  return (
    <nav className="landing-nav fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center"
            style={{ boxShadow: "0 0 20px rgba(37,99,235,.55)" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
              <rect x="9" y="3" width="6" height="4" rx="1" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
          </div>
          <span
            className="font-bold text-white text-lg tracking-tight"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Gestor<span className="text-blue-400">Eleitoral</span>
          </span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          {["Funcionalidades", "Demo", "Preços", "FAQ"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace("ç", "c").replace("õ", "o")}`}
              className="text-sm text-slate-400 hover:text-white transition-colors"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a
            href="/login"
            className="hidden sm:block text-sm text-slate-400 hover:text-white transition-colors px-3 py-2"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Entrar
          </a>
          <a
            href="#"
            className="landing-btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold inline-block"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Começar Grátis
          </a>
        </div>
      </div>
    </nav>
  );
}
