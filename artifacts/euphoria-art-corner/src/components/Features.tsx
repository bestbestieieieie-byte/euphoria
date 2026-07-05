import { motion } from "framer-motion";
import { Zap, Headphones, Activity, Briefcase, TrendingUp, Globe } from "lucide-react";

const bentoItems = [
  {
    icon: Zap,
    title: "Real-Time Signals",
    desc: "Institutional-grade alerts with entry, stop-loss, and target — delivered the moment our analysts spot the setup.",
    span: "col-span-2 row-span-2",
    accent: "#f5b731",
    big: true,
  },
  {
    icon: Headphones,
    title: "Live Voice Trading",
    desc: "Join analysts every morning on live voice. Watch the screens, hear the logic, take the trades.",
    span: "col-span-1 row-span-1",
    accent: "#ef4444",
    big: false,
  },
  {
    icon: Activity,
    title: "Algo Bots",
    desc: "Proprietary bots scanning whale wallets, order flow, and momentum 24/7.",
    span: "col-span-1 row-span-1",
    accent: "#f5b731",
    big: false,
  },
  {
    icon: Briefcase,
    title: "Education Library",
    desc: "A curated vault of strategies, TA breakdowns, and risk management frameworks.",
    span: "col-span-1 row-span-1",
    accent: "#ef4444",
    big: false,
  },
  {
    icon: Globe,
    title: "All Markets",
    desc: "Crypto · Forex · Options · Stocks · Futures. One server, every edge.",
    span: "col-span-1 row-span-1",
    accent: "#f5b731",
    big: false,
  },
];

export function Features() {
  return (
    <section id="features" className="py-28 relative overflow-hidden">
      <div className="absolute right-0 top-1/3 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(245,183,49,0.05) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: "#f5b731", fontFamily: "JetBrains Mono,monospace" }}>
            The Arsenal
          </p>
          <h2 className="font-black text-white leading-tight"
            style={{ fontFamily: "Syne,sans-serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.03em" }}>
            Tools that give you<br /><span className="gold-text">an unfair edge.</span>
          </h2>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Big card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-1 md:row-span-2 rounded-3xl p-8 relative overflow-hidden flex flex-col justify-between min-h-[320px]"
            style={{
              background: "linear-gradient(135deg, rgba(245,183,49,0.08) 0%, rgba(232,132,30,0.04) 100%)",
              border: "1px solid rgba(245,183,49,0.15)",
            }}
          >
            <div>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: "rgba(245,183,49,0.12)", border: "1px solid rgba(245,183,49,0.2)" }}>
                <Zap className="w-7 h-7" style={{ color: "#f5b731" }} />
              </div>
              <h3 className="text-2xl font-black text-white mb-3" style={{ fontFamily: "Syne,sans-serif", letterSpacing: "-0.02em" }}>
                Real-Time Signals
              </h3>
              <p className="text-white/45 leading-relaxed" style={{ fontFamily: "Inter,sans-serif", fontSize: "0.9rem" }}>
                Institutional-grade alerts with entry, stop-loss, and target — delivered the moment our analysts spot the setup. Over 120 signals per day across all markets.
              </p>
            </div>
            {/* mini signal preview */}
            <div className="mt-8 space-y-2">
              {[
                { sym: "BTC/USDT", dir: "LONG", pnl: "+6.5%" },
                { sym: "ETH/USDT", dir: "LONG", pnl: "+9.9%" },
              ].map((s, i) => (
                <div key={i} className="flex items-center justify-between rounded-xl px-4 py-2.5"
                  style={{ background: "rgba(0,0,0,0.25)", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black px-1.5 py-0.5 rounded" style={{ background: "rgba(245,183,49,0.2)", color: "#f5b731" }}>
                      {s.dir}
                    </span>
                    <span className="text-white/70 text-xs font-mono">{s.sym}</span>
                  </div>
                  <span className="text-green-400 text-xs font-bold font-mono">{s.pnl}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Other 4 cards */}
          {[
            { icon: Headphones, title: "Live Voice Trading", desc: "Trade alongside analysts every morning. Hear the logic in real time.", accent: "#ef4444" },
            { icon: Activity, title: "Algo Bots", desc: "Whale wallets, order flow, and momentum scanned 24/7 by our bots.", accent: "#f5b731" },
            { icon: Briefcase, title: "Education Vault", desc: "Every strategy, breakdown, and framework you need to trade independently.", accent: "#f5b731" },
            { icon: Globe, title: "All Markets", desc: "Crypto · Forex · Options · Stocks · Futures. One server, every edge.", accent: "#ef4444" },
          ].map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.08 * (i + 1) }}
                className="rounded-3xl p-7 relative overflow-hidden group"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  transition: "border-color 0.3s",
                }}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: `${card.accent}15`, border: `1px solid ${card.accent}25` }}>
                  <Icon className="w-5 h-5" style={{ color: card.accent }} />
                </div>
                <h3 className="text-[17px] font-black text-white mb-2" style={{ fontFamily: "Syne,sans-serif", letterSpacing: "-0.01em" }}>
                  {card.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed" style={{ fontFamily: "Inter,sans-serif" }}>
                  {card.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
