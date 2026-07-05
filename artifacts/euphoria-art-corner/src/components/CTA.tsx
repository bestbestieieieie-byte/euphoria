import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { serverInfo } from "../lib/data";

export function CTA() {
  return (
    <section className="py-28 relative overflow-hidden">
      {/* Gold blobs */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(245,183,49,0.07) 0%, transparent 65%)" }} />

      <div className="max-w-5xl mx-auto px-6 lg:px-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-[2rem] overflow-hidden relative"
          style={{
            background: "linear-gradient(135deg, rgba(245,183,49,0.08) 0%, rgba(20,15,35,0.6) 60%)",
            border: "1px solid rgba(245,183,49,0.15)",
            boxShadow: "0 0 80px rgba(245,183,49,0.06), inset 0 1px 0 rgba(245,183,49,0.1)",
          }}
        >
          {/* Line grid inside card */}
          <div className="absolute inset-0 opacity-30 pointer-events-none line-grid" />

          <div className="relative z-10 px-10 md:px-20 py-20 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-8"
              style={{ background: "rgba(245,183,49,0.1)", border: "1px solid rgba(245,183,49,0.2)", color: "#f5b731" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              Open Enrollment
            </div>

            <h2 className="font-black text-white leading-tight mb-6"
              style={{ fontFamily: "Syne,sans-serif", fontSize: "clamp(2.4rem, 6vw, 4.5rem)", letterSpacing: "-0.04em" }}>
              Stop trading alone.<br />
              <span className="gold-text">Start winning together.</span>
            </h2>

            <p className="text-white/40 text-lg mb-10 max-w-xl mx-auto" style={{ fontFamily: "Inter,sans-serif" }}>
              Join 45,000+ traders capitalizing on every market move. Real signals. Real results. Right now.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={serverInfo.inviteLink}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="button-cta-join"
                className="group inline-flex items-center gap-2 px-9 py-5 rounded-2xl font-bold text-[16px] transition-all duration-200 hover:scale-105 active:scale-95"
                style={{
                  background: "linear-gradient(135deg, #f5b731 0%, #e8841e 100%)",
                  color: "#0a0b14",
                  boxShadow: "0 0 50px rgba(245,183,49,0.4), 0 6px 30px rgba(0,0,0,0.5)",
                }}
              >
                Enter Trading Empire
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            <p className="text-white/20 text-sm mt-6" style={{ fontFamily: "Inter,sans-serif" }}>
              Free to join · No credit card required
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
