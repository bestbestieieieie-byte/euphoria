import { serverInfo } from "../lib/data";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background relative z-10">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-3">
            <img 
              src="/assets/trading-logo-optimized.gif" 
              alt="Trading Empire Logo" 
              className="w-8 h-8 rounded-lg object-cover ring-1 ring-primary/20"
            />
            <span className="font-bold text-white">{serverInfo.name}</span>
          </div>
          
          <div className="text-sm text-muted-foreground text-center md:text-left">
            <p>Disclaimer: Trading involves significant risk of loss and is not suitable for every investor. Information provided is for educational purposes only.</p>
          </div>
          
          <div className="text-sm text-white/50">
            &copy; {new Date().getFullYear()} {serverInfo.name}. All rights reserved.
          </div>
          
        </div>
      </div>
    </footer>
  );
}