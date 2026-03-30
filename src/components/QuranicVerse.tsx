'use client';

import { useState, useEffect } from 'react';
import { quranicVerses } from '@/lib/arabic';
import { BookOpen, Star, Sparkles, Heart } from 'lucide-react';

export function QuranicVerse() {
  const [currentVerse, setCurrentVerse] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentVerse((prev) => (prev + 1) % quranicVerses.length);
        setIsVisible(true);
      }, 500);
    }, 12000); // Change verse every 12 seconds

    return () => clearInterval(interval);
  }, []);

  const verse = quranicVerses[currentVerse];

  return (
    <div className="glass rounded-2xl border border-amber-500/30 overflow-hidden animate-fade-in relative">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-yellow-500/5 to-transparent" />
      <div className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-br from-amber-400/20 to-transparent rounded-full blur-xl" />
      <div className="absolute bottom-4 left-4 w-12 h-12 bg-gradient-to-tl from-yellow-400/20 to-transparent rounded-full blur-lg" />
      
      <div className="p-6 relative z-10" dir="rtl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 gradient-accent rounded-xl flex items-center justify-center animate-glow">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-white font-bold text-lg">آية motivating</h3>
          </div>
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-red-400 animate-pulse" />
            <Star className="w-4 h-4 text-yellow-400 animate-pulse" />
          </div>
        </div>
        
        {/* Verse Display */}
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="relative">
            <div className="absolute top-0 right-0 text-6xl text-amber-400/20 font-bold leading-none">"</div>
            <div className="absolute bottom-0 left-0 text-6xl text-amber-400/20 font-bold leading-none rotate-180">"</div>
            
            <p className="text-2xl font-bold text-white mb-4 text-center leading-relaxed px-8 py-4 bg-gradient-to-r from-amber-100/10 to-yellow-100/5 rounded-xl border border-amber-500/20">
              {verse.text}
            </p>
          </div>
          
          <div className="flex items-center justify-center gap-2 mt-4">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <p className="text-amber-300 text-center text-lg font-medium bg-gradient-to-r from-amber-400 to-yellow-400 bg-clip-text text-transparent">
              {verse.reference}
            </p>
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          </div>
        </div>
        
        {/* Progress Indicators */}
        <div className="flex justify-center mt-6 gap-1.5">
          {quranicVerses.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-500 ${
                index === currentVerse 
                  ? 'w-8 gradient-accent shadow-lg shadow-amber-500/30' 
                  : 'w-2 bg-white/20 hover:bg-white/30 cursor-pointer'
              }`}
              onClick={() => {
                setIsVisible(false);
                setTimeout(() => {
                  setCurrentVerse(index);
                  setIsVisible(true);
                }, 300);
              }}
            />
          ))}
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-2 left-2 w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
        <div className="absolute top-2 right-2 w-2 h-2 bg-yellow-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-2 left-2 w-2 h-2 bg-amber-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-2 right-2 w-2 h-2 bg-yellow-400 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>
    </div>
  );
}
