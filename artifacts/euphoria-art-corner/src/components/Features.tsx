import { motion } from "framer-motion";
import { featuresData } from "../lib/data";

export function Features() {
  return (
    <section id="features" className="py-32 relative overflow-hidden">
      <div className="absolute left-0 top-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute right-0 bottom-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-4">The Arsenal</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Tools For The 1%</h3>
          <p className="text-lg text-muted-foreground">
            We don't just call trades. We provide the infrastructure, data, and education you need to become an independent, profitable trader.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {featuresData.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card group relative p-8 rounded-2xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-background border border-white/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:text-accent transition-all duration-300">
                    <Icon className="w-7 h-7" />
                  </div>
                  
                  <h4 className="text-xl font-bold text-white mb-3 font-sans">{feature.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}