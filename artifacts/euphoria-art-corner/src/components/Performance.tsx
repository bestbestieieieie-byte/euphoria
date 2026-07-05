import { motion } from "framer-motion";

export function Performance() {
  return (
    <section id="performance" className="py-32 relative bg-black/40 border-y border-white/5">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 space-y-8"
          >
            <div>
              <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-4">Track Record</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Data Doesn't Lie.</h3>
              <p className="text-lg text-muted-foreground">
                Our signals are meticulously tracked and verified. We trade live on voice every morning, transparently logging every win and loss.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="glass-card p-6 rounded-xl flex items-center justify-between border-l-2 border-l-primary">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Last 30 Days</div>
                  <div className="font-bold text-white text-xl">Options Flow</div>
                </div>
                <div className="text-right">
                  <div className="text-primary font-mono font-bold text-2xl">+428%</div>
                  <div className="text-sm text-white/50">Cumulative ROI</div>
                </div>
              </div>
              
              <div className="glass-card p-6 rounded-xl flex items-center justify-between border-l-2 border-l-accent">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Last 30 Days</div>
                  <div className="font-bold text-white text-xl">Crypto Scalps</div>
                </div>
                <div className="text-right">
                  <div className="text-accent font-mono font-bold text-2xl">+185%</div>
                  <div className="text-sm text-white/50">Cumulative ROI</div>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-1/2 w-full"
          >
            <div className="glass-card rounded-2xl p-4 relative overflow-hidden h-[400px]">
              {/* Mock Chart Area */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="flex-1 border-b border-l border-white/10 relative">
                  {/* Grid lines */}
                  <div className="absolute inset-0 flex flex-col justify-between">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-full h-[1px] bg-white/5" />
                    ))}
                  </div>
                  
                  {/* Chart Line */}
                  <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
                    <motion.path 
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 2, ease: "easeInOut" }}
                      d="M0,300 L50,280 L100,290 L150,200 L200,220 L250,150 L300,180 L350,100 L400,120 L450,50 L500,20" 
                      fill="none" 
                      stroke="var(--color-primary)" 
                      strokeWidth="3"
                      className="drop-shadow-[0_0_8px_rgba(0,255,136,0.8)]"
                      vectorEffect="non-scaling-stroke"
                    />
                    
                    {/* Area under curve */}
                    <motion.path 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 2, delay: 0.5 }}
                      d="M0,300 L50,280 L100,290 L150,200 L200,220 L250,150 L300,180 L350,100 L400,120 L450,50 L500,20 L500,300 L0,300 Z" 
                      fill="url(#chart-gradient)" 
                      vectorEffect="non-scaling-stroke"
                    />
                    <defs>
                      <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                
                <div className="flex justify-between mt-4 text-xs font-mono text-muted-foreground">
                  <span>WEEK 1</span>
                  <span>WEEK 2</span>
                  <span>WEEK 3</span>
                  <span>WEEK 4</span>
                </div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}