import { motion } from "framer-motion";
import { testimonialsData } from "../lib/data";

const avatarColors = ["#f5b731", "#ef4444", "#f5b731"];

export function Testimonials() {
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: "#f5b731", fontFamily: "JetBrains Mono,monospace" }}>
            Community
          </p>
          <h2 className="font-black text-white"
            style={{ fontFamily: "Syne,sans-serif", fontSize: "clamp(2rem, 4.5vw, 3.2rem)", letterSpacing: "-0.03em" }}>
            Built by traders,{" "}
            <span className="gold-text">for traders.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {testimonialsData.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-3xl p-7 flex flex-col justify-between"
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-5">
                {[...Array(5)].map((_, j) => (
                  <span key={j} style={{ color: "#f5b731", fontSize: "14px" }}>★</span>
                ))}
              </div>

              <p className="text-white/75 leading-relaxed mb-6 flex-1" style={{ fontFamily: "Inter,sans-serif", fontSize: "0.95rem" }}>
                "{t.content}"
              </p>

              <div className="flex items-center gap-3 pt-5"
                style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-[11px] font-black shrink-0"
                  style={{ background: `${avatarColors[i]}18`, border: `1px solid ${avatarColors[i]}35`, color: avatarColors[i] }}>
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-white font-bold text-sm" style={{ fontFamily: "Syne,sans-serif" }}>{t.name}</div>
                  <div className="text-xs" style={{ color: avatarColors[i], opacity: 0.8 }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
