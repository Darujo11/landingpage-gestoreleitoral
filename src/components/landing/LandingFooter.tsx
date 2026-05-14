const LINKS = {
  Produto: ["Funcionalidades", "Preços", "Demo ao vivo", "Changelog"],
  Suporte: ["Central de Ajuda", "Documentação", "Status do Sistema", "Contato"],
  Legal: ["Termos de Uso", "Privacidade", "Política LGPD", "Cookies"],
};

export default function LandingFooter() {
  return (
    <footer style={{ background: "#020917", borderTop: "1px solid rgba(255,255,255,.05)" }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center"
                style={{ boxShadow: "0 0 18px rgba(37,99,235,.45)" }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                  <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="1" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
              </div>
              <span className="font-bold text-white" style={{ fontFamily: "Syne, sans-serif" }}>
                Gestor<span className="text-blue-400">Eleitoral</span>
              </span>
            </div>
            <p className="text-slate-600 text-xs leading-relaxed">
              Plataforma de inteligência eleitoral para candidatos e campanhas políticas brasileiras.
            </p>
          </div>

          {/* Link groups */}
          {Object.entries(LINKS).map(([group, items]) => (
            <div key={group}>
              <div className="text-xs text-slate-500 uppercase tracking-widest mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
                {group}
              </div>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,.05)" }}
        >
          <p className="text-slate-600 text-xs">© 2024 GestorEleitoral. Todos os direitos reservados.</p>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-slate-600">Todos os sistemas operacionais</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
