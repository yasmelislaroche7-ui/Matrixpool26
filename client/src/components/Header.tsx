import { useState, useEffect } from "react";
import { Terminal, Wallet, ShieldCheck } from "lucide-react";
import { Button } from "./ui/button";

interface HeaderProps {
  address: string | null;
  onConnect: () => void;
  onDisconnect: () => void;
}

export function Header({ address, onConnect, onDisconnect }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-primary/20 ${scrolled ? 'bg-black/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="p-2 border border-primary rounded-sm bg-primary/10 group-hover:bg-primary/20 transition-colors shadow-[0_0_10px_rgba(0,255,65,0.3)]">
            <Terminal className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-[0.2em] leading-none text-glow">MATRIX</h1>
            <span className="text-xs text-primary/60 tracking-widest uppercase">Stake v2.0.26</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 px-3 py-1 border border-primary/20 bg-primary/5 rounded text-xs font-mono text-primary/80">
            <ShieldCheck className="w-3 h-3" />
            <span>WORLD CHAIN MAINNET :: 480</span>
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse ml-2" />
          </div>

          <Button 
            onClick={address ? onDisconnect : onConnect}
            variant="outline"
            className="matrix-button h-10 px-6 font-mono text-sm border-primary/50"
          >
            <Wallet className="w-4 h-4 mr-2" />
            {address ? (
              <span className="flex items-center gap-2">
                {address.slice(0, 6)}...{address.slice(-4)}
              </span>
            ) : (
              "CONNECT WALLET"
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
