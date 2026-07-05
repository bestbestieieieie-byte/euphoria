import { motion } from "framer-motion";
import { serverInfo } from "../lib/data";

export function CTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5" />
      <div className="noise-bg absolute inset-0 mix-blend-overlay opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-card max-w-4xl mx-auto p-12 md:p-16 rounded-[2.5rem] text-center border border-primary/20 relative overflow-hidden"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/20 blur-[100px] pointer-events-none rounded-full" />
          
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 relative z-10 leading-tight">
            Stop Trading Alone.<br/>
            Start <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Winning Together.</span>
          </h2>
          
          <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto relative z-10">
            Join thousands of serious traders capitalizing on market volatility every single day.
          </p>
          
          <a 
            href={serverInfo.inviteLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-16 items-center justify-center rounded-xl bg-primary px-10 text-lg font-bold text-black shadow-[0_0_40px_rgba(0,255,136,0.4)] hover:shadow-[0_0_60px_rgba(0,255,136,0.6)] hover:scale-105 transition-all duration-300 relative z-10"
          >
            Enter Trading Empire
          </a>
        </motion.div>
      </div>
    </section>
  );
}