import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  icon: LucideIcon;
  delay?: number;
  isCurrency?: boolean;
}

export function StatsCard({ label, value, subValue, icon: Icon, delay = 0, isCurrency = false }: StatsCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bg-black/60 backdrop-blur-sm border border-primary/30 p-6 relative group overflow-hidden"
    >
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary opacity-50 group-hover:opacity-100 transition-opacity" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary opacity-50 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary opacity-50 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary opacity-50 group-hover:opacity-100 transition-opacity" />
      
      <div className="flex items-start justify-between">
        <div>
          <p className="text-primary/60 text-xs font-mono uppercase tracking-widest mb-1">{label}</p>
          <div className="flex items-baseline gap-2">
            {isCurrency && <span className="text-primary/50 text-xl font-light">$</span>}
            <h3 className="text-3xl font-display font-bold text-white group-hover:text-primary transition-colors text-glow">
              {value}
            </h3>
          </div>
          {subValue && (
            <p className="text-xs text-primary/40 mt-1 font-mono">{subValue}</p>
          )}
        </div>
        <div className="p-3 bg-primary/5 rounded-none border border-primary/20 group-hover:border-primary/50 group-hover:bg-primary/10 transition-all">
          <Icon className="w-6 h-6 text-primary opacity-70 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </motion.div>
  );
}
