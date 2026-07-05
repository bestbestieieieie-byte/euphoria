import { motion } from "framer-motion";
import { testimonialsData } from "../lib/data";
import { MessageSquareQuote } from "lucide-react";

export function Testimonials() {
  return (
    <section className="py-32 relative bg-black/40 border-y border-white/5">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-4">Community</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Built By Traders, For Traders.</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonialsData.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 rounded-2xl relative"
            >
              <MessageSquareQuote className="absolute top-6 right-6 w-8 h-8 text-white/5" />
              
              <div className="mb-6 relative z-10">
                <p className="text-lg text-white/90 italic leading-relaxed">
                  "{testimonial.content}"
                </p>
              </div>
              
              <div className="flex items-center gap-4 relative z-10 border-t border-white/5 pt-6 mt-auto">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-black font-bold font-mono">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-white">{testimonial.name}</div>
                  <div className="text-sm text-primary">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}