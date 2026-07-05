import { motion } from "framer-motion";
import { statsData } from "../lib/data";

export function Stats() {
  return (
    <section className="relative py-5" style={{ borderTop: "1px solid rgba(245,183,49,0.08)", borderBottom: "1px solid rgba(245,183,49,0.08)" }}>
      {/* Ticker tape */}
      <div className="overflow-hidden relative">
        <div className="flex ticker-scroll gap-0">
          {[...Array(2)].map((_, pass) => (
            <div key={pass} className="flex items-center gap-0 shrink-0" style={{ minWidth: "max-content" }}>
              {[
                { sym: "BTC", val: "$97,420", chg: "+2.4%" },
                { sym: "ETH", val: "$3,620", chg: "+1.8%" },
                { sym: "SOL", val: "$168.40", chg: "+5.2%" },
                { sym: "AAPL", val: "$218.40", chg: "+0.6%" },
                { sym: "SPY", val: "$542.10", chg: "-0.3%" },
                { sym: "NVDA", val: "$875.30", chg: "+3.1%" },
                { sym: "BNB", val: "$598", chg: "+1.2%" },
                { sym: "XRP", val: "$2.14", chg: "+4.8%" },
                { sym: "TSLA", val: "$248.60", chg: "+1.9%" },
                { sym: "QQQ", val: "$470.20", chg: "+0.8%" },
                { sym: "EUR/USD", val: "1.0841", chg: "-0.1%" },
                { sym: "GLD", val: "$242.80", chg: "+0.5%" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 px-6 py-3" style={{ borderRight: "1px solid rgba(255,255,255,0.05)" }}>
                  <span className="text-xs font-black text-white/50 tracking-widest uppercase" style={{ fontFamily: "JetBrains Mono,monospace" }}>
                    {item.sym}
                  </span>
                  <span className="text-sm font-mono font-bold text-white/80">{item.val}</span>
                  <span className={`text-xs font-mono font-bold ${item.chg.startsWith("+") ? "text-green-400" : "text-red-400"}`}>
                    {item.chg}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
