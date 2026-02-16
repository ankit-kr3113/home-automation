import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SceneCardProps {
  icon: LucideIcon;
  name: string;
  devices: number;
  active?: boolean;
  onClick?: () => void;
}

export const SceneCard = ({ icon: Icon, name, devices, active, onClick }: SceneCardProps) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "flex items-center gap-2 md:gap-3 p-2.5 md:p-3 rounded-xl md:rounded-2xl border transition-all duration-200 min-w-[140px] md:min-w-[180px]",
        active 
          ? "bg-slate-900 border-slate-900 text-white shadow-lg" 
          : "bg-white border-slate-100 text-slate-900 hover:border-slate-300"
      )}
    >
      <div className={cn(
        "w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl flex items-center justify-center shrink-0",
        active ? "bg-white/20" : "bg-slate-50"
      )}>
        <Icon className="w-4 h-4 md:w-5 md:h-5" />
      </div>
      <div className="text-left min-w-0">
        <p className="font-bold text-[11px] md:text-sm leading-tight truncate">{name}</p>
        <p className={cn("text-[9px] md:text-[10px] font-medium", active ? "text-slate-300" : "text-slate-500")}>
          {devices} Devices
        </p>
      </div>
    </motion.button>
  );
};
