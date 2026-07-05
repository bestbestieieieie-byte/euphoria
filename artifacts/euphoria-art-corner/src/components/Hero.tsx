import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Users, Zap } from "lucide-react";
import { serverInfo } from "../lib/data";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,255,136,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Radial glow blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center max-w-5xl">
        {/* Pill badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-semibold tracking-wide"
        >
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          The #1 Trading Community on Discord
        </motion.div>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 relative"
        >
          <div
            className="w-28 h-28 rounded-2xl overflow-hidden ring-1 ring-primary/30"
            style={{ boxShadow: "0 0 60px rgba(0,255,136,0.2)" }}
          >
            <img
              src="/assets/trading-logo-optimized.gif"
              alt="Trading Empire Logo"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[0.95]"
        >
          <span className="text-white">Trade Like </span>
          <span
            style={{
              background: "linear-gradient(135deg, hsl(152,100%,60%), hsl(190,100%,55%))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            An Empire.
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-4 leading-relaxed"
        >
          Join 45,000+ traders getting real-time signals, live trading sessions,
          and institutional-grade data — all in one Discord server.
        </motion.p>

        {/* Social proof strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-6 mb-10 text-sm text-muted-foreground"
        >
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-primary" />
            <span>45K+ members</span>
          </div>
          <span className="w-1 h-1 bg-white/20 rounded-full hidden sm:block" />
          <div className="flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-accent" />
            <span>84% win rate</span>
          </div>
          <span className="w-1 h-1 bg-white/20 rounded-full hidden sm:block" />
          <div className="flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-primary" />
            <span>120+ signals/day</span>
          </div>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <a
            href={serverInfo.inviteLink}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="button-join-server-hero"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base text-black transition-all duration-300 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, hsl(152,100%,50%), hsl(190,100%,50%))",
              boxShadow: "0 0 40px rgba(0,255,136,0.35)",
            }}
          >
            Join Trading Empire
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#features"
            data-testid="link-learn-more"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base text-white border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300"
          >
            See Features
          </a>
        </motion.div>

        {/* Markets floating strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-20 glass-card rounded-2xl px-6 py-5 flex flex-wrap gap-8 justify-center border border-primary/10"
          style={{ boxShadow: "0 0 60px rgba(0,255,136,0.06)" }}
        >
          {[
            { label: "Crypto", dotClass: "bg-primary" },
            { label: "Forex", dotClass: "bg-accent" },
            { label: "Options", dotClass: "bg-yellow-400" },
            { label: "Stocks", dotClass: "bg-primary" },
            { label: "Futures", dotClass: "bg-accent" },
          ].map((market) => (
            <div key={market.label} className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <span className={`w-2 h-2 rounded-full ${market.dotClass}`} />
              {market.label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
