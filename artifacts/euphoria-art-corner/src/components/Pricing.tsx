import { motion } from "framer-motion";
import { pricingData, serverInfo } from "../lib/data";
import { Check } from "lucide-react";

export function Pricing() {
  return (
    <section id="pricing" className="py-28 relative overflow-hidden"
      style={{ background: "rgba(0,0,0,0.25)", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(245,183,49,0.05) 0%, transparent 60%)" }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: "#f5b731", fontFamily: "JetBrains Mono,monospace" }}>
            Membership
          </p>
          <h2 className="font-black text-white"
            style={{ fontFamily: "Syne,sans-serif", fontSize: "clamp(2rem, 4.5vw, 3.2rem)", letterSpacing: "-0.03em" }}>
            Invest in your <span className="gold-text">edge.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {pricingData.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="rounded-3xl p-8 relative overflow-hidden"
              style={{
                background: plan.isPopular
                  ? "linear-gradient(135deg, rgba(245,183,49,0.1) 0%, rgba(232,132,30,0.05) 100%)"
                  : "rgba(255,255,255,0.02)",
                border: plan.isPopular ? "1px solid rgba(245,183,49,0.3)" : "1px solid rgba(255,255,255,0.07)",
                boxShadow: plan.isPopular ? "0 0 60px rgba(245,183,49,0.08)" : "none",
              }}
            >
              {plan.isPopular && (
                <div className="absolute top-6 right-6 text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full"
                  style={{ background: "rgba(245,183,49,0.15)", color: "#f5b731", border: "1px solid rgba(245,183,49,0.3)" }}>
                  Best Value
                </div>
              )}

              <div className="mb-7">
                <p className="text-white/40 text-sm font-medium mb-2">{plan.tier}</p>
                <div className="flex items-baseline gap-1">
                  <span className="font-black text-4xl text-white" style={{ fontFamily: "Syne,sans-serif", letterSpacing: "-0.04em" }}>
                    {plan.price}
                  </span>
                  {plan.isPopular && <span className="text-white/30 text-sm">/month</span>}
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        background: plan.isPopular ? "rgba(245,183,49,0.15)" : "rgba(255,255,255,0.07)",
                      }}>
                      <Check className="w-3 h-3" style={{ color: plan.isPopular ? "#f5b731" : "rgba(255,255,255,0.5)" }} />
                    </div>
                    <span className="text-sm text-white/60" style={{ fontFamily: "Inter,sans-serif" }}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={serverInfo.inviteLink}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={plan.isPopular ? "button-get-elite" : "button-join-free"}
                className="block w-full text-center py-4 rounded-2xl font-bold text-[15px] transition-all duration-200 hover:scale-[1.02] active:scale-95"
                style={plan.isPopular ? {
                  background: "linear-gradient(135deg, #f5b731 0%, #e8841e 100%)",
                  color: "#0a0b14",
                  boxShadow: "0 0 30px rgba(245,183,49,0.3)",
                } : {
                  background: "rgba(255,255,255,0.06)",
                  color: "rgba(255,255,255,0.7)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {plan.isPopular ? "Claim Empire Elite" : "Join for Free"}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
