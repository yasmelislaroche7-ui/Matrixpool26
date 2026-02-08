import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { MatrixRain } from "@/components/MatrixRain";
import { StatsCard } from "@/components/StatsCard";
import { StakingPanel } from "@/components/StakingPanel";
import { useUserStats } from "@/hooks/use-staking";
import { Activity, Wallet, Lock, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [address, setAddress] = useState<string | null>(null);
  
  // Try to load persisted address
  useEffect(() => {
    const saved = localStorage.getItem("matrix_wallet_address");
    if (saved) setAddress(saved);
  }, []);

  const { data: stats, isLoading } = useUserStats(address);

  const connectWallet = () => {
    // Mock connection
    const mockAddress = "0x71C7656EC7ab88b098defB751B7401B5f6d8976F";
    setAddress(mockAddress);
    localStorage.setItem("matrix_wallet_address", mockAddress);
  };

  const disconnectWallet = () => {
    setAddress(null);
    localStorage.removeItem("matrix_wallet_address");
  };

  // Mock global stats if user not connected or loading
  const displayStats = stats || {
    balance: "0.00",
    staked: "0.00",
    rewards: "0.00",
    apy: 500,
    tvl: "1,240,500.00"
  };

  return (
    <div className="min-h-screen bg-black text-primary font-mono selection:bg-primary selection:text-black relative overflow-hidden scanline">
      <MatrixRain />
      
      <Header 
        address={address} 
        onConnect={connectWallet} 
        onDisconnect={disconnectWallet}
      />

      <main className="container mx-auto px-4 pt-32 pb-20 relative z-10">
        
        {/* Hero Section */}
        <div className="text-center mb-16 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold font-display mb-4 text-white text-glow">
              <span className="text-primary">NEO</span> STAKING
            </h1>
            <p className="text-primary/70 max-w-xl mx-auto font-mono text-sm md:text-base tracking-wider uppercase">
              Secure your assets in the World Chain Mainnet node.
              <br />
              <span className="text-white bg-primary/20 px-2 py-0.5 rounded mt-2 inline-block animate-pulse">
                High Yield Protocol Activated
              </span>
            </p>
          </motion.div>
        </div>

        {/* APY & TVL Big Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="border border-primary/30 bg-black/80 backdrop-blur p-8 flex flex-col items-center justify-center relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors"></div>
            <p className="text-primary/60 font-mono uppercase tracking-[0.2em] mb-2 text-sm">Protocol APY</p>
            <h2 className="text-6xl md:text-7xl font-bold font-display text-white group-hover:text-primary transition-colors text-glow animate-pulse">
              {displayStats.apy}%
            </h2>
            <div className="absolute bottom-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
          </motion.div>

          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="border border-primary/30 bg-black/80 backdrop-blur p-8 flex flex-col items-center justify-center relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors"></div>
            <p className="text-primary/60 font-mono uppercase tracking-[0.2em] mb-2 text-sm">Total Value Locked</p>
            <h2 className="text-4xl md:text-5xl font-bold font-display text-white group-hover:text-primary transition-colors text-glow">
              ${displayStats.tvl}
            </h2>
            <div className="absolute bottom-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
          {/* Left Column: Staking Interface */}
          <div className="lg:col-span-7">
             <StakingPanel 
                address={address}
                balance={displayStats.balance}
                staked={displayStats.staked}
                rewards={displayStats.rewards}
             />
             
             <div className="mt-8 text-xs font-mono text-primary/40 text-center uppercase tracking-widest">
                <p>Security Audit: Passed <span className="text-primary">100%</span></p>
                <p className="mt-1">Contract: 0x...8f92</p>
             </div>
          </div>

          {/* Right Column: Personal Stats */}
          <div className="lg:col-span-5 space-y-4">
            <StatsCard 
              label="My Staked Balance" 
              value={displayStats.staked} 
              subValue="TKN"
              icon={Lock} 
              delay={0.6}
            />
            
            <StatsCard 
              label="Accumulated Rewards" 
              value={displayStats.rewards}
              subValue="TKN" 
              icon={TrendingUp} 
              delay={0.7}
            />
            
            <StatsCard 
              label="Wallet Balance" 
              value={displayStats.balance}
              subValue="TKN" 
              icon={Wallet} 
              delay={0.8}
            />

            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 1 }}
               className="p-4 border border-dashed border-primary/30 rounded bg-primary/5 mt-4"
            >
              <div className="flex items-center gap-3 mb-2">
                <Activity className="w-4 h-4 text-primary animate-pulse" />
                <h4 className="text-sm font-bold uppercase tracking-wider text-primary">Network Status</h4>
              </div>
              <div className="space-y-2 text-xs text-primary/70 font-mono">
                <div className="flex justify-between">
                  <span>Block Height</span>
                  <span>#18,294,022</span>
                </div>
                <div className="flex justify-between">
                  <span>Gas Price</span>
                  <span>12 Gwei</span>
                </div>
                <div className="flex justify-between">
                  <span>Uptime</span>
                  <span className="text-primary">99.99%</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <footer className="border-t border-primary/20 bg-black py-8 mt-20 relative z-10">
        <div className="container mx-auto text-center">
          <p className="text-primary/40 text-xs font-mono uppercase tracking-widest">
            &copy; 2026 MATRIX STAKE PROTOCOL. ALL RIGHTS RESERVED.
          </p>
          <div className="flex justify-center gap-6 mt-4 opacity-50">
            <a href="#" className="hover:text-primary transition-colors hover:underline decoration-primary">Docs</a>
            <a href="#" className="hover:text-primary transition-colors hover:underline decoration-primary">Audit</a>
            <a href="#" className="hover:text-primary transition-colors hover:underline decoration-primary">Github</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
