'use client';

import { Progress } from '@/types';
import { CircularProgress } from './CircularProgress';
import { BookOpen, Target, TrendingUp, Calendar, Award, Zap, Star, MapPin, Compass, Navigation } from 'lucide-react';
import { translations, arabicTaskNames } from '@/lib/arabic';

interface SidebarProps {
  progress: Progress;
  currentDay: number;
  className?: string;
}

export function Sidebar({ progress, currentDay, className }: SidebarProps) {
  const totalProgress = Math.round(
    ((progress.quantCompleted + progress.verbalCompleted) / 
     (progress.quantTotal + progress.verbalTotal)) * 100
  );

  return (
    <div className={`w-80 glass border-l border-white/10 ${className}`}>
      <div className="p-6 space-y-6" dir="rtl">
        {/* Enhanced Header */}
        <div className="text-center animate-fade-in">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center animate-glow shadow-lg">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <h1 className="text-2xl font-bold text-white bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                {translations.studyDashboard}
              </h1>
              <div className="flex items-center gap-1 text-white/60 text-sm">
                <MapPin className="w-3 h-3" />
                <span>موقعك في الخطة</span>
              </div>
            </div>
          </div>
          <p className="text-white/60 text-sm font-medium">{translations.preparation42Days}</p>
        </div>

        {/* Enhanced Progress Section */}
        <div className="space-y-4 animate-slide-in">
          <div className="flex items-center gap-2 text-white/80 justify-end">
            <span className="font-semibold text-lg">{translations.overallProgress}</span>
            <TrendingUp className="w-5 h-5 text-purple-400" />
          </div>
          
          <div className="flex justify-center gap-8">
            <div className="relative group">
              <CircularProgress progress={progress} type="quant" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Star className="w-8 h-8 text-emerald-400 animate-pulse" />
              </div>
            </div>
            <div className="relative group">
              <CircularProgress progress={progress} type="verbal" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Star className="w-8 h-8 text-blue-400 animate-pulse" />
              </div>
            </div>
          </div>
          
          <div className="glass-hover rounded-xl p-4 transition-all duration-300">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                  <Award className="w-4 h-4 text-white" />
                </div>
                <span className="text-white font-bold text-xl">{totalProgress}%</span>
              </div>
              <span className="text-white/60 text-sm font-medium">{translations.totalCompletion}</span>
            </div>
            <div className="relative">
              <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                <div 
                  className="gradient-primary h-3 rounded-full transition-all duration-1000 ease-out relative"
                  style={{ width: `${totalProgress}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse" />
                </div>
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-xs text-white/50">0%</span>
                <span className="text-xs text-white/50">100%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Current Day Info */}
        <div className="space-y-4 animate-slide-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-2 text-white/80 justify-end">
            <span className="font-semibold text-lg">{translations.currentDay}</span>
            <Calendar className="w-5 h-5 text-amber-400" />
          </div>
          
          <div className="glass-hover rounded-xl p-6 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 gradient-accent opacity-10 rounded-full -mr-16 -mt-16" />
            <div className="absolute bottom-0 left-0 w-24 h-24 gradient-primary opacity-10 rounded-full -ml-12 -mb-12" />
            
            <div className="relative z-10 text-center">
              <div className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                اليوم {currentDay + 1}
              </div>
              <div className="text-white/60 text-sm font-medium mb-3">{translations.of42Days}</div>
              
              {/* Enhanced Progress Bar */}
              <div className="mb-3">
                <div className="flex justify-between text-xs text-white/50 mb-1">
                  <span>التقدم</span>
                  <span>{Math.round(((currentDay + 1) / 42) * 100)}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                  <div 
                    className="gradient-accent h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${((currentDay + 1) / 42) * 100}%` }}
                  />
                </div>
              </div>
              
              {/* Day Indicators */}
              <div className="flex justify-center gap-1">
                {Array.from({ length: 42 }, (_, i) => (
                  <div
                    key={i}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      i <= currentDay 
                        ? 'gradient-primary shadow-sm' 
                        : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Stats Section */}
        <div className="space-y-4 animate-slide-in" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center gap-2 text-white/80 justify-end">
            <span className="font-semibold text-lg">{translations.statistics}</span>
            <Target className="w-5 h-5 text-cyan-400" />
          </div>
          
          <div className="glass-hover rounded-xl p-4 space-y-3 transition-all duration-300">
            <div className="flex justify-between items-center py-3 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                  <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
                </div>
                <div>
                  <span className="text-emerald-400 font-bold text-lg block">
                    {progress.quantCompleted}/{progress.quantTotal}
                  </span>
                  <span className="text-emerald-400/60 text-xs">{arabicTaskNames.quant}</span>
                </div>
              </div>
              <div className="text-left">
                <div className="text-white/60 text-xs mb-1">التقدم</div>
                <div className="text-emerald-400 font-bold text-sm">
                  {progress.quantTotal > 0 ? Math.round((progress.quantCompleted / progress.quantTotal) * 100) : 0}%
                </div>
              </div>
            </div>
            
            <div className="flex justify-between items-center py-3 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
                </div>
                <div>
                  <span className="text-blue-400 font-bold text-lg block">
                    {progress.verbalCompleted}/{progress.verbalTotal}
                  </span>
                  <span className="text-blue-400/60 text-xs">{arabicTaskNames.verbal}</span>
                </div>
              </div>
              <div className="text-left">
                <div className="text-white/60 text-xs mb-1">التقدم</div>
                <div className="text-blue-400 font-bold text-sm">
                  {progress.verbalTotal > 0 ? Math.round((progress.verbalCompleted / progress.verbalTotal) * 100) : 0}%
                </div>
              </div>
            </div>
            
            <div className="flex justify-between items-center py-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" />
                </div>
                <div>
                  <span className="text-purple-400 font-bold text-lg block">
                    {progress.quantCompleted + progress.verbalCompleted}/
                    {progress.quantTotal + progress.verbalTotal}
                  </span>
                  <span className="text-purple-400/60 text-xs">{translations.totalTasks}</span>
                </div>
              </div>
              <div className="text-left">
                <div className="text-white/60 text-xs mb-1">التقدم</div>
                <div className="text-purple-400 font-bold text-sm">{totalProgress}%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Quick Actions */}
        <div className="space-y-4 animate-slide-in" style={{ animationDelay: '0.6s' }}>
          <div className="flex items-center gap-2 text-white/80 justify-end">
            <span className="font-semibold text-lg">{translations.quickActions}</span>
            <BookOpen className="w-5 h-5 text-pink-400" />
          </div>
          
          <div className="space-y-3">
            <button className="w-full gradient-primary text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                <Navigation className="w-4 h-4" />
                {translations.viewAllTasks}
              </span>
            </button>
            
            <button className="w-full glass-hover text-white/80 font-medium py-3 px-4 rounded-xl transition-all duration-300 hover:scale-105 hover:text-white border border-white/20 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                <Compass className="w-4 h-4" />
                عرض الخطة الكاملة
              </span>
            </button>
          </div>
        </div>

        {/* Location Indicator */}
        <div className="glass rounded-xl p-4 border border-white/10 animate-slide-in" style={{ animationDelay: '0.8s' }}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 gradient-success rounded-lg flex items-center justify-center animate-pulse">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <div className="text-white font-bold text-sm">موقعك الحالي</div>
              <div className="text-white/60 text-xs">يوم {currentDay + 1} من 42</div>
            </div>
            <div className="text-white/60 text-xs">
              {Math.round(((currentDay + 1) / 42) * 100)}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
