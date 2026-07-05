import { motion } from "framer-motion";

const trades = [
  { pair: "BTC Options", result: "WIN", roi: "+428%", period: "Last 30 days", market: "Crypto" },
  { pair: "Crypto Scalps", result: "WIN", roi: "+185%", period: "Last 30 days", market: "Crypto" },
  { pair: "EUR/USD", result: "WIN", roi: "+92%", period: "Last 30 days", market: "Forex" },
  { pair: "SPY Puts", result: "WIN", roi: "+210%", period: "Last 30 days", market: "Options" },
  { pair: "NVDA Calls", result: "WIN", roi: "+340%", period: "Last 30 days", market: "Stocks" },
];

export function Performance() {
  return (
    <section id="performance" className="py-28 relative overflow-hidden"
      style={{ background: "rgba(0,0,0,0.3)", borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
      <div className="absolute left-0 top-0 w-[500px] h-[500px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 0% 0%, rgba(245,183,49,0.05) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: "#ef4444", fontFamily: "JetBrains Mono,monospace" }}>
              Track Record
            </p>
            <h2 className="font-black text-white leading-tight mb-6"
              style={{ fontFamily: "Syne,sans-serif", fontSize: "clamp(2rem, 4.5vw, 3.2rem)", letterSpacing: "-0.03em" }}>
              Data doesn't<br /><span className="gold-text">lie.</span>
            </h2>
            <p className="text-white/40 leading-relaxed mb-10 max-w-md" style={{ fontFamily: "Inter,sans-serif" }}>
              Every signal is logged and verified. We trade live on voice every morning, openly publishing every win and every loss. No cherry-picking.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 mb-10">
              {[
                { label: "Win Rate", value: "84%", color: "#f5b731" },
                { label: "Avg ROI", value: "+247%", color: "#22c55e" },
                { label: "Signals/Day", value: "120+", color: "#f5b731" },
              ].map((s, i) => (
                <div key={i} className="rounded-2xl p-4 text-center"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <div className="text-2xl font-black mb-1" style={{ fontFamily: "Syne,sans-serif", color: s.color }}>
                    {s.value}
                  </div>
                  <div className="text-[11px] text-white/35 uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="rounded-2xl p-5 relative overflow-hidden"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex justify-between items-center mb-4">
                <span className="text-white/40 text-xs font-mono uppercase tracking-widest">Portfolio Growth — 30d</span>
                <span className="text-green-400 text-xs font-bold font-mono">+428%</span>
              </div>
              <div className="relative h-[120px]">
                <svg viewBox="0 0 500 120" className="w-full h-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="gold-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f5b731" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#f5b731" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2 }}
                    d="M0,110 L40,105 L80,100 L120,85 L160,90 L200,65 L240,70 L280,45 L320,50 L360,25 L400,30 L440,10 L500,5"
                    fill="url(#gold-grad)"
                    stroke="none"
                  />
                  <motion.path
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    d="M0,110 L40,105 L80,100 L120,85 L160,90 L200,65 L240,70 L280,45 L320,50 L360,25 L400,30 L440,10 L500,5"
                    fill="none"
                    stroke="#f5b731"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    style={{ filter: "drop-shadow(0 0 6px rgba(245,183,49,0.6))" }}
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </div>
              <div className="flex justify-between mt-2 text-[10px] text-white/20 font-mono">
                <span>W1</span><span>W2</span><span>W3</span><span>W4</span>
              </div>
            </div>
          </motion.div>

          {/* Right — trade log */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="rounded-3xl overflow-hidden"
              style={{ border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)" }}>
              <div className="px-6 py-4 flex items-center justify-between"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", background: "rgba(0,0,0,0.3)" }}>
                <span className="text-white/40 text-xs font-mono tracking-widest uppercase">Verified Trade Log</span>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-green-400 text-xs font-mono">Live</span>
                </div>
              </div>

              <div className="divide-y" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                {trades.map((t, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 * i }}
                    className="flex items-center justify-between px-6 py-4"
                  >
                    <div>
                      <div className="text-white font-bold text-sm mb-0.5" style={{ fontFamily: "Syne,sans-serif" }}>{t.pair}</div>
                      <div className="text-white/30 text-xs font-mono">{t.market} · {t.period}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-black font-mono text-lg" style={{ color: "#22c55e" }}>{t.roi}</div>
                      <div className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full inline-block"
                        style={{ background: "rgba(34,197,94,0.1)", color: "#22c55e" }}>
                        {t.result}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="px-6 py-4 flex items-center justify-between"
                style={{ borderTop: "1px solid rgba(255,255,255,0.05)", background: "rgba(0,0,0,0.2)" }}>
                <span className="text-white/25 text-xs">Publicly verified · Updated daily</span>
                <span className="font-black text-sm gold-text" style={{ fontFamily: "Syne,sans-serif" }}>84.2% wins</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
