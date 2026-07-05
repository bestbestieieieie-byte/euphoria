import { serverInfo } from "../lib/data";

export function Footer() {
  return (
    <footer className="relative" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl overflow-hidden"
              style={{ boxShadow: "0 0 12px rgba(245,183,49,0.2)" }}>
              <img src="/assets/trading-logo-optimized.gif" alt="Trading Empire" className="w-full h-full object-cover" />
            </div>
            <span className="font-black text-white text-[15px]" style={{ fontFamily: "Syne,sans-serif", letterSpacing: "-0.02em" }}>
              Trading Empire
            </span>
          </div>

          <p className="text-white/20 text-xs text-center max-w-sm" style={{ fontFamily: "Inter,sans-serif" }}>
            Trading involves significant risk. This is not financial advice. Educational purposes only.
          </p>

          <p className="text-white/20 text-xs" style={{ fontFamily: "JetBrains Mono,monospace" }}>
            © {new Date().getFullYear()} Trading Empire
          </p>
        </div>
      </div>
    </footer>
  );
}
