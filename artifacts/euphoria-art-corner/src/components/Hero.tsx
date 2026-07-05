import { motion } from "framer-motion";
import { ArrowUpRight, Users } from "lucide-react";
import { serverInfo } from "../lib/data";

const signals = [
  { asset: "BTC/USDT", dir: "LONG", entry: "$97,420", tp: "$103,800", pnl: "+6.5%", time: "2m ago" },
  { asset: "ETH/USDT", dir: "LONG", entry: "$3,620", tp: "$3,980", pnl: "+9.9%", time: "14m ago" },
  { asset: "AAPL", dir: "CALL", entry: "$218.40", tp: "$231.00", pnl: "+12.1%", time: "38m ago" },
  { asset: "SPY", dir: "PUT", entry: "$542", tp: "$528", pnl: "+8.4%", time: "1h ago" },
  { asset: "SOL/USDT", dir: "LONG", entry: "$168", tp: "$192", pnl: "+14.3%", time: "2h ago" },
];

function SignalCard({ signal, delay }: { signal: typeof signals[0]; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay }}
      className="rounded-2xl p-4 flex items-center gap-4"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-[10px] font-black shrink-0"
        style={{
          background: signal.dir === "PUT" || signal.dir === "SHORT"
            ? "rgba(239,68,68,0.15)"
            : "rgba(245,183,49,0.15)",
          color: signal.dir === "PUT" || signal.dir === "SHORT" ? "#ef4444" : "#f5b731",
          border: `1px solid ${signal.dir === "PUT" || signal.dir === "SHORT" ? "rgba(239,68,68,0.3)" : "rgba(245,183,49,0.3)"}`,
        }}
      >
        {signal.dir}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <span className="text-white font-bold text-sm">{signal.asset}</span>
          <span className="font-mono text-xs font-bold" style={{ color: "#22c55e" }}>{signal.pnl}</span>
        </div>
        <div className="flex items-center justify-between mt-1">
          <span className="text-white/30 text-xs font-mono">@ {signal.entry} → {signal.tp}</span>
          <span className="text-white/25 text-[10px]">{signal.time}</span>
        </div>
      </div>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Grid bg */}
      <div className="absolute inset-0 line-grid opacity-60 pointer-events-none" />
      {/* Gold blob */}
      <div className="absolute top-0 right-0 w-[800px] h-[700px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 70% 30%, rgba(245,183,49,0.07) 0%, transparent 70%)" }} />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 30% 70%, rgba(229,62,48,0.06) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT — text */}
          <div>
            {/* badge */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase"
              style={{
                background: "rgba(245,183,49,0.08)",
                border: "1px solid rgba(245,183,49,0.2)",
                color: "#f5b731",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              45,000+ Active Traders
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-black leading-[0.9] tracking-tight mb-8"
              style={{ fontFamily: "Syne, sans-serif", fontSize: "clamp(3rem, 7vw, 5.5rem)", letterSpacing: "-0.04em" }}
            >
              <span className="text-white">Build Your</span>
              <br />
              <span className="gold-text">Trading</span>
              <br />
              <span className="text-white">Empire.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/45 text-lg leading-relaxed mb-10 max-w-md"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Real-time signals, live voice trading sessions, and algorithmic bots — 
              the same tools institutional traders use, now in your Discord.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 items-start"
            >
              <a
                href={serverInfo.inviteLink}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="button-join-server-hero"
                className="group inline-flex items-center gap-2 px-7 py-4 rounded-2xl font-bold text-[15px] transition-all duration-200 hover:scale-105 active:scale-95"
                style={{
                  background: "linear-gradient(135deg, #f5b731 0%, #e8841e 100%)",
                  color: "#0a0b14",
                  boxShadow: "0 0 40px rgba(245,183,49,0.35), 0 4px 24px rgba(0,0,0,0.4)",
                }}
              >
                Join for Free
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a
                href="#features"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl font-semibold text-[15px] text-white/60 hover:text-white/90 transition-colors"
                style={{ border: "1px solid rgba(255,255,255,0.08)" }}
              >
                View Signals
              </a>
            </motion.div>

            {/* social proof avatars */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center gap-3 mt-10"
            >
              <div className="flex -space-x-2">
                {["A","M","S","J","K"].map((l, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-background flex items-center justify-center text-[10px] font-black"
                    style={{ background: `hsl(${i * 40 + 20}, 80%, 35%)`, color: "#fff" }}>
                    {l}
                  </div>
                ))}
              </div>
              <div className="text-sm text-white/40" style={{ fontFamily: "Inter,sans-serif" }}>
                <span className="text-white/70 font-semibold">2,400+</span> joined this month
              </div>
            </motion.div>
          </div>

          {/* RIGHT — signal feed */}
          <div className="relative hidden lg:block">
            {/* glow behind cards */}
            <div className="absolute inset-0 rounded-3xl pointer-events-none"
              style={{ background: "radial-gradient(ellipse at center, rgba(245,183,49,0.07) 0%, transparent 70%)" }} />

            {/* header */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="rounded-3xl overflow-hidden"
              style={{ border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)" }}
            >
              <div className="flex items-center justify-between px-5 py-4"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(0,0,0,0.3)" }}>
                <div className="flex items-center gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white/50 text-xs font-mono tracking-widest uppercase">Live Signal Feed</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-3 h-3 text-white/25" />
                  <span className="text-white/30 text-xs font-mono">45,284 online</span>
                </div>
              </div>

              <div className="p-4 space-y-3">
                {signals.map((s, i) => (
                  <SignalCard key={i} signal={s} delay={0.3 + i * 0.08} />
                ))}
              </div>

              <div className="px-5 py-3 flex items-center justify-between"
                style={{ borderTop: "1px solid rgba(255,255,255,0.05)", background: "rgba(0,0,0,0.2)" }}>
                <span className="text-white/25 text-xs font-mono">Win Rate (30d)</span>
                <span className="font-mono font-bold text-sm" style={{ color: "#f5b731" }}>84.2% ↑</span>
              </div>
            </motion.div>

            {/* floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="absolute -bottom-5 -left-8 rounded-2xl px-5 py-3 flex items-center gap-3"
              style={{
                background: "linear-gradient(135deg, rgba(245,183,49,0.12) 0%, rgba(245,183,49,0.06) 100%)",
                border: "1px solid rgba(245,183,49,0.2)",
                backdropFilter: "blur(20px)",
              }}
            >
              <div className="text-2xl font-black gold-text" style={{ fontFamily: "Syne,sans-serif" }}>+428%</div>
              <div>
                <div className="text-white text-xs font-semibold">Options ROI</div>
                <div className="text-white/40 text-[10px]">Last 30 days</div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
