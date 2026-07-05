import { Link } from "wouter";
import { serverInfo } from "../lib/data";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-xl overflow-hidden ring-1 ring-primary/20 group-hover:ring-primary/50 transition-all duration-300">
            <img 
              src="/assets/trading-logo-optimized.gif" 
              alt="Trading Empire Logo" 
              className="w-full h-full object-cover scale-110"
            />
          </div>
          <span className="font-sans font-bold text-xl tracking-tight text-white group-hover:text-primary transition-colors">
            {serverInfo.name}
          </span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Features</a>
          <a href="#performance" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Performance</a>
          <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Pricing</a>
        </div>

        <a 
          href={serverInfo.inviteLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-bold text-primary-foreground shadow-[0_0_20px_rgba(0,255,136,0.3)] hover:shadow-[0_0_30px_rgba(0,255,136,0.5)] hover:scale-105 transition-all duration-300"
        >
          Join Server
        </a>
      </div>
    </nav>
  );
}