import { useState, useEffect } from "react";
import { serverInfo } from "../lib/data";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(6,7,16,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(245,183,49,0.08)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between">
        <a href="/" className="flex items-center gap-3 group">
          <div
            className="w-9 h-9 rounded-xl overflow-hidden transition-all duration-300 group-hover:scale-105"
            style={{ boxShadow: "0 0 16px rgba(245,183,49,0.25)" }}
          >
            <img src="/assets/trading-logo-optimized.gif" alt="Trading Empire" className="w-full h-full object-cover" />
          </div>
          <span className="font-black text-[17px] text-white tracking-tight" style={{ fontFamily: "Syne,sans-serif", letterSpacing: "-0.03em" }}>
            Trading Empire
          </span>
        </a>

        <div className="hidden md:flex items-center gap-9">
          {[["Signals", "#features"], ["Performance", "#performance"], ["Membership", "#pricing"]].map(([label, href]) => (
            <a key={href} href={href} className="text-[13px] font-medium text-white/40 hover:text-white/90 transition-colors tracking-wide uppercase">
              {label}
            </a>
          ))}
        </div>

        <a
          href={serverInfo.inviteLink}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="button-nav-join"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-bold tracking-wide transition-all duration-200 hover:scale-105 active:scale-95"
          style={{
            background: "linear-gradient(135deg, #f5b731 0%, #e8841e 100%)",
            color: "#0a0b14",
            boxShadow: "0 0 24px rgba(245,183,49,0.3)",
          }}
        >
          Join Server
        </a>
      </div>
    </nav>
  );
}
