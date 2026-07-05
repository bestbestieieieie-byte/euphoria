import { motion } from "framer-motion";
import { pricingData, serverInfo } from "../lib/data";
import { CheckCircle2 } from "lucide-react";

export function Pricing() {
  return (
    <section id="pricing" className="py-32 relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-4">Membership</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Invest In Your Edge.</h3>
          <p className="text-lg text-muted-foreground">
            Stop trading blind. Get the tools, data, and community you need to win consistently.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {pricingData.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`glass-card relative p-8 rounded-3xl overflow-hidden border-2 ${plan.isPopular ? 'border-primary' : 'border-white/5'}`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-bl-xl uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h4 className="text-2xl font-bold text-white mb-2">{plan.tier}</h4>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-mono font-bold text-white">{plan.price}</span>
                </div>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <a 
                href={serverInfo.inviteLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full text-center py-4 rounded-xl font-bold transition-all duration-300 ${
                  plan.isPopular 
                    ? 'bg-primary text-primary-foreground hover:shadow-[0_0_20px_rgba(0,255,136,0.3)] hover:scale-[1.02]' 
                    : 'bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                {plan.isPopular ? 'Claim Your Edge' : 'Join For Free'}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}