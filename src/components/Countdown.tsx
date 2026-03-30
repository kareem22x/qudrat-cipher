'use client';

import { useState, useEffect } from 'react';
import { Calendar, Clock, AlertCircle, Trophy } from 'lucide-react';
import { translations } from '@/lib/arabic';

interface CountdownProps {
  targetDate: Date;
  className?: string;
}

export function Countdown({ targetDate, className }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const target = targetDate.getTime();
      const difference = target - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('ar-SA', { 
      year: 'numeric',
      month: 'long', 
      day: 'numeric'
    });
  };

  const isUrgent = timeLeft.days <= 7 && timeLeft.days > 0;
  const isExamDay = timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0;

  return (
    <div className={`glass rounded-2xl border border-white/10 overflow-hidden animate-fade-in ${className}`}>
      <div className="p-6" dir="rtl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 gradient-accent rounded-xl flex items-center justify-center animate-glow">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg">{translations.examDate}</h3>
              <p className="text-white/60 text-sm font-medium">{formatDate(targetDate)}</p>
            </div>
          </div>
          {isUrgent && (
            <div className="flex items-center gap-2 text-orange-400 animate-pulse">
              <AlertCircle className="w-5 h-5" />
              <span className="text-sm font-bold">عاجل</span>
            </div>
          )}
          {isExamDay && (
            <div className="flex items-center gap-2 text-green-400 animate-pulse">
              <Trophy className="w-5 h-5" />
              <span className="text-sm font-bold">يوم الامتحان</span>
            </div>
          )}
        </div>
        
        {/* Countdown Display */}
        <div className="grid grid-cols-4 gap-3">
          <div className="text-center group">
            <div className="glass-hover rounded-xl p-4 transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="text-3xl font-bold text-white mb-1 bg-gradient-to-br from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {timeLeft.days}
                </div>
                <div className="text-xs text-white/60 font-medium">{translations.days}</div>
              </div>
            </div>
          </div>
          <div className="text-center group">
            <div className="glass-hover rounded-xl p-4 transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="text-3xl font-bold text-white mb-1 bg-gradient-to-br from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  {timeLeft.hours}
                </div>
                <div className="text-xs text-white/60 font-medium">{translations.hours}</div>
              </div>
            </div>
          </div>
          <div className="text-center group">
            <div className="glass-hover rounded-xl p-4 transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="text-3xl font-bold text-white mb-1 bg-gradient-to-br from-emerald-400 to-green-400 bg-clip-text text-transparent">
                  {timeLeft.minutes}
                </div>
                <div className="text-xs text-white/60 font-medium">{translations.minutes}</div>
              </div>
            </div>
          </div>
          <div className="text-center group">
            <div className="glass-hover rounded-xl p-4 transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="text-3xl font-bold text-white mb-1 bg-gradient-to-br from-amber-400 to-orange-400 bg-clip-text text-transparent">
                  {timeLeft.seconds}
                </div>
                <div className="text-xs text-white/60 font-medium">{translations.seconds}</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-6">
          <div className="flex justify-between text-xs text-white/50 mb-2">
            <span>الوقت المتبقي</span>
            <span>{Math.max(0, 42 - timeLeft.days)}/42 يوم</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
            <div 
              className="gradient-accent h-2 rounded-full transition-all duration-1000 ease-out relative"
              style={{ width: `${Math.max(0, (42 - timeLeft.days) / 42 * 100)}%` }}
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse" />
            </div>
          </div>
        </div>
        
        {/* Alert Messages */}
        {isUrgent && (
          <div className="mt-4 flex items-center gap-2 text-orange-400 text-sm font-medium justify-end glass rounded-lg p-3 border border-orange-500/30 animate-pulse">
            <Clock className="w-4 h-4" />
            <span>{translations.finalWeek}</span>
          </div>
        )}
        
        {isExamDay && (
          <div className="mt-4 flex items-center gap-2 text-green-400 text-sm font-bold justify-end glass rounded-lg p-3 border border-green-500/30 gradient-success animate-glow">
            <Trophy className="w-4 h-4" />
            <span>{translations.examDay}</span>
          </div>
        )}
      </div>
    </div>
  );
}
