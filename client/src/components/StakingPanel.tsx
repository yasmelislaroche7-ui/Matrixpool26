import { useState } from "react";
import { useStake, useUnstake, useClaim } from "@/hooks/use-staking";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, ArrowRightLeft, Coins, TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

interface StakingPanelProps {
  address: string | null;
  balance: string;
  staked: string;
  rewards: string;
}

export function StakingPanel({ address, balance, staked, rewards }: StakingPanelProps) {
  const [amount, setAmount] = useState("");
  const { toast } = useToast();
  
  const stakeMutation = useStake();
  const unstakeMutation = useUnstake();
  const claimMutation = useClaim();

  const handleMax = () => {
    // For simplicity, just use current balance. In real app, consider gas.
    setAmount(balance);
  };

  const handleMaxUnstake = () => {
    setAmount(staked);
  };

  const onStake = async () => {
    if (!address) {
      toast({ title: "Error", description: "Please connect wallet first", variant: "destructive" });
      return;
    }
    try {
      await stakeMutation.mutateAsync({ address, amount });
      toast({ 
        title: "System Update", 
        description: `Successfully staked ${amount} tokens`,
        className: "border-primary text-primary bg-black font-mono"
      });
      setAmount("");
    } catch (error: any) {
      toast({ 
        title: "Protocol Error", 
        description: error.message, 
        variant: "destructive",
        className: "bg-black border-red-500 font-mono"
      });
    }
  };

  const onUnstake = async () => {
    if (!address) {
      toast({ title: "Error", description: "Please connect wallet first", variant: "destructive" });
      return;
    }
    try {
      await unstakeMutation.mutateAsync({ address, amount });
      toast({ 
        title: "System Update", 
        description: `Successfully unstaked ${amount} tokens`,
        className: "border-primary text-primary bg-black font-mono"
      });
      setAmount("");
    } catch (error: any) {
      toast({ 
        title: "Protocol Error", 
        description: error.message, 
        variant: "destructive",
        className: "bg-black border-red-500 font-mono"
      });
    }
  };

  const onClaim = async () => {
    if (!address) return;
    try {
      await claimMutation.mutateAsync({ address });
      toast({ 
        title: "Rewards Claimed", 
        description: `Rewards transferred to wallet`,
        className: "border-primary text-primary bg-black font-mono"
      });
    } catch (error: any) {
      toast({ 
        title: "Protocol Error", 
        description: error.message, 
        variant: "destructive",
        className: "bg-black border-red-500 font-mono"
      });
    }
  };

  const isPending = stakeMutation.isPending || unstakeMutation.isPending || claimMutation.isPending;

  return (
    <div className="relative group">
      {/* Glowing background effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-primary/5 to-primary/20 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
      
      <div className="relative bg-black/80 backdrop-blur-xl border border-primary/40 p-6 md:p-8 rounded-sm overflow-hidden">
        {/* Decorative lines */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

        <Tabs defaultValue="stake" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-primary/5 border border-primary/20 p-1 mb-8 rounded-none">
            <TabsTrigger 
              value="stake" 
              className="data-[state=active]:bg-primary data-[state=active]:text-black font-mono uppercase tracking-widest text-xs py-2 rounded-none transition-all duration-300"
            >
              Stake
            </TabsTrigger>
            <TabsTrigger 
              value="unstake" 
              className="data-[state=active]:bg-primary data-[state=active]:text-black font-mono uppercase tracking-widest text-xs py-2 rounded-none transition-all duration-300"
            >
              Unstake
            </TabsTrigger>
            <TabsTrigger 
              value="claim" 
              className="data-[state=active]:bg-primary data-[state=active]:text-black font-mono uppercase tracking-widest text-xs py-2 rounded-none transition-all duration-300"
            >
              Claim
            </TabsTrigger>
          </TabsList>

          <AnimatePresence mode="wait">
            <TabsContent value="stake" className="space-y-6 mt-0">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex justify-between text-xs font-mono text-primary/70 mb-2 uppercase tracking-wider">
                  <span>Input Amount</span>
                  <span>Wallet: {balance} TKN</span>
                </div>
                
                <div className="relative">
                  <Input 
                    type="number" 
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="matrix-input h-14 pl-4 pr-24 text-lg font-mono tracking-wider bg-black/50"
                    disabled={isPending}
                  />
                  <Button 
                    onClick={handleMax}
                    variant="ghost" 
                    className="absolute right-2 top-2 h-10 text-primary hover:bg-primary/20 hover:text-primary font-mono text-xs border border-primary/30"
                  >
                    MAX
                  </Button>
                </div>

                <div className="mt-8">
                  <Button 
                    onClick={onStake}
                    disabled={isPending || !amount || parseFloat(amount) <= 0}
                    className="w-full h-14 text-lg matrix-button group/btn"
                  >
                    {isPending ? (
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    ) : (
                      <TrendingUp className="w-5 h-5 mr-2 group-hover/btn:translate-x-1 transition-transform" />
                    )}
                    {isPending ? "PROCESSING..." : "CONFIRM STAKE"}
                  </Button>
                </div>
              </motion.div>
            </TabsContent>

            <TabsContent value="unstake" className="space-y-6 mt-0">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex justify-between text-xs font-mono text-primary/70 mb-2 uppercase tracking-wider">
                  <span>Input Amount</span>
                  <span>Staked: {staked} TKN</span>
                </div>
                
                <div className="relative">
                  <Input 
                    type="number" 
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="matrix-input h-14 pl-4 pr-24 text-lg font-mono tracking-wider bg-black/50"
                    disabled={isPending}
                  />
                  <Button 
                    onClick={handleMaxUnstake}
                    variant="ghost" 
                    className="absolute right-2 top-2 h-10 text-primary hover:bg-primary/20 hover:text-primary font-mono text-xs border border-primary/30"
                  >
                    MAX
                  </Button>
                </div>

                <div className="mt-8">
                  <Button 
                    onClick={onUnstake}
                    disabled={isPending || !amount || parseFloat(amount) <= 0}
                    className="w-full h-14 text-lg matrix-button group/btn border-red-500/50 text-red-400 hover:bg-red-500 hover:text-black hover:border-red-500 hover:shadow-[0_0_20px_rgba(255,0,0,0.4)]"
                  >
                    {isPending ? (
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    ) : (
                      <ArrowRightLeft className="w-5 h-5 mr-2 group-hover/btn:translate-x-1 transition-transform" />
                    )}
                    {isPending ? "PROCESSING..." : "WITHDRAW STAKE"}
                  </Button>
                </div>
              </motion.div>
            </TabsContent>

            <TabsContent value="claim" className="space-y-6 mt-0">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
              >
                <div className="bg-primary/5 border border-primary/20 p-6 rounded-sm text-center mb-6 relative overflow-hidden">
                   <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                   <p className="text-primary/60 font-mono text-sm uppercase tracking-widest mb-2">Pending Rewards</p>
                   <h2 className="text-4xl font-bold text-primary font-display text-glow">{rewards}</h2>
                   <p className="text-primary/40 font-mono text-xs mt-2">TKN</p>
                </div>

                <div className="mt-8">
                  <Button 
                    onClick={onClaim}
                    disabled={isPending || parseFloat(rewards) <= 0}
                    className="w-full h-14 text-lg matrix-button group/btn"
                  >
                    {isPending ? (
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    ) : (
                      <Coins className="w-5 h-5 mr-2 group-hover/btn:rotate-12 transition-transform" />
                    )}
                    {isPending ? "PROCESSING..." : "CLAIM REWARDS"}
                  </Button>
                </div>
              </motion.div>
            </TabsContent>
          </AnimatePresence>
        </Tabs>
      </div>
    </div>
  );
}
