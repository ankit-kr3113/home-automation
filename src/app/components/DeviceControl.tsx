import React from 'react';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: string;
  unit?: string;
  trend?: string;
  color?: 'blue' | 'orange' | 'green' | 'red';
}

export const StatCard = ({ icon: Icon, label, value, unit, trend, color = 'blue' }: StatCardProps) => {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
    green: "bg-green-50 text-green-600",
    red: "bg-red-50 text-red-600"
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-3 md:p-5 rounded-2xl md:rounded-3xl border border-slate-100 flex items-center gap-3 md:gap-4 shadow-sm"
    >
      <div className={cn("w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center shrink-0", colors[color])}>
        <Icon className="w-5 h-5 md:w-6 md:h-6" />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] md:text-sm font-medium text-slate-500 truncate">{label}</p>
        <div className="flex items-baseline gap-0.5 md:gap-1">
          <span className="text-base md:text-2xl font-bold text-slate-900">{value}</span>
          {unit && <span className="text-slate-400 font-medium text-[10px] md:text-sm">{unit}</span>}
        </div>
      </div>
    </motion.div>
  );
};

interface DeviceCardProps {
  icon: React.ElementType;
  name: string;
  room: string;
  status: boolean;
  onToggle: () => void;
  value?: string;
}

export const DeviceCard = ({ icon: Icon, name, room, status, onToggle, value }: DeviceCardProps) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className={cn(
        "p-4 md:p-5 rounded-2xl md:rounded-3xl border transition-all duration-300 flex flex-col justify-between h-36 md:h-44 cursor-pointer",
        status 
          ? "bg-blue-600 border-blue-600 shadow-xl shadow-blue-100" 
          : "bg-white border-slate-100 hover:border-slate-200"
      )}
      onClick={onToggle}
    >
      <div className="flex justify-between items-start">
        <div className={cn(
          "w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center",
          status ? "bg-white/20 text-white" : "bg-slate-50 text-slate-600"
        )}>
          <Icon className="w-5 h-5 md:w-6 md:h-6" />
        </div>
        <div 
          className={cn(
            "w-9 h-5 md:w-10 md:h-6 rounded-full relative transition-colors duration-200",
            status ? "bg-white" : "bg-slate-200"
          )}
        >
          <div className={cn(
            "absolute top-0.5 left-0.5 md:top-1 md:left-1 w-4 h-4 rounded-full transition-transform duration-200",
            status ? "translate-x-4 bg-blue-600" : "bg-white shadow-sm"
          )} />
        </div>
      </div>
      
      <div className="min-w-0">
        <p className={cn("text-[10px] md:text-sm font-medium truncate", status ? "text-blue-100" : "text-slate-500")}>
          {room}
        </p>
        <div className="flex justify-between items-end gap-1">
          <h3 className={cn("text-sm md:text-lg font-bold truncate", status ? "text-white" : "text-slate-900")}>
            {name}
          </h3>
          {value && (
            <span className={cn("text-[10px] md:text-sm font-medium shrink-0", status ? "text-white/80" : "text-slate-400")}>
              {value}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};
