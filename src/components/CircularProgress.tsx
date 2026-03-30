'use client';

import { Progress } from '@/types';
import { cn } from '@/lib/utils';
import { translations, arabicTaskNames } from '@/lib/arabic';

interface CircularProgressProps {
  progress: Progress;
  type: 'quant' | 'verbal';
  className?: string;
}

export function CircularProgress({ progress, type, className }: CircularProgressProps) {
  const completed = type === 'quant' ? progress.quantCompleted : progress.verbalCompleted;
  const total = type === 'quant' ? progress.quantTotal : progress.verbalTotal;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  const colors = {
    quant: {
      stroke: '#10b981', // emerald-500
      text: arabicTaskNames.quant,
      bg: 'from-emerald-500/20 to-emerald-600/20'
    },
    verbal: {
      stroke: '#3b82f6', // blue-500
      text: arabicTaskNames.verbal,
      bg: 'from-blue-500/20 to-blue-600/20'
    }
  };
  
  const color = colors[type];
  
  return (
    <div className={cn('relative w-32 h-32', className)}>
      <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${color.bg} backdrop-blur-sm border border-white/10`} />
      
      <svg className="absolute inset-0 w-full h-full -rotate-90">
        <circle
          cx="64"
          cy="64"
          r="45"
          stroke="currentColor"
          strokeWidth="8"
          fill="none"
          className="text-white/10"
        />
        <circle
          cx="64"
          cy="64"
          r="45"
          stroke={color.stroke}
          strokeWidth="8"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-500 ease-out"
        />
      </svg>
      
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-white">{percentage}%</span>
        <span className="text-xs text-white/70">{color.text}</span>
        <span className="text-xs text-white/50">{completed}/{total}</span>
      </div>
    </div>
  );
}
