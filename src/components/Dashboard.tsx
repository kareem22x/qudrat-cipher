'use client';

import { useState, useEffect } from 'react';
import { Task, StudyState } from '@/types';
import { StudyScheduler } from '@/lib/scheduler';
import { loadState, saveState } from '@/lib/storage';
import { EXAM_DATE } from '@/lib/data';
import { TaskCard } from './TaskCard';
import { Countdown } from './Countdown';
import { Sidebar } from './Sidebar';
import { QuranicVerse } from './QuranicVerse';
import { NotesPanel } from './NotesPanel';
import { AddTaskPanel } from './AddTaskPanel';
import { translations, islamicMessages } from '@/lib/arabic';
import { Sparkles, Flame, Target, Award, Compass, MapPin, Navigation } from 'lucide-react';

export function Dashboard() {
  const [scheduler] = useState(() => new StudyScheduler());
  const [currentTasks, setCurrentTasks] = useState<Task[]>([]);
  const [progress, setProgress] = useState(scheduler.getProgress());
  const [currentDay, setCurrentDay] = useState(scheduler.getCurrentDay());
  const [motivationalMessage, setMotivationalMessage] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const [showNotes, setShowNotes] = useState(false);

  // Load saved state on mount
  useEffect(() => {
    const savedState = loadState();
    if (savedState) {
      // Restore completed tasks
      savedState.tasks.forEach(savedTask => {
        if (savedTask.completed) {
          scheduler.completeTask(savedTask.id);
        }
      });
      
      setCurrentTasks(scheduler.getCurrentDayTasks());
      setProgress(scheduler.getProgress());
      setCurrentDay(scheduler.getCurrentDay());
    } else {
      // Initialize with current day's tasks
      setCurrentTasks(scheduler.getCurrentDayTasks());
    }

    // Set random motivational message
    const randomMessage = islamicMessages[Math.floor(Math.random() * islamicMessages.length)];
    setMotivationalMessage(randomMessage);
    
    // Trigger animations
    setTimeout(() => setIsLoaded(true), 100);
  }, [scheduler]);

  // Save state whenever tasks change
  useEffect(() => {
    const state: StudyState = {
      tasks: scheduler.getTasks(),
      currentDay,
      progress,
      examDate: EXAM_DATE
    };
    saveState(state);
  }, [scheduler, currentDay, progress]);

  const handleCompleteTask = (taskId: string) => {
    scheduler.completeTask(taskId);
    setCurrentTasks(scheduler.getCurrentDayTasks());
    setProgress(scheduler.getProgress());
  };

  const handleUncompleteTask = (taskId: string) => {
    scheduler.uncompleteTask(taskId);
    setCurrentTasks(scheduler.getCurrentDayTasks());
    setProgress(scheduler.getProgress());
  };

  const handleAddCustomTask = (customTask: any) => {
    scheduler.addCustomTask(customTask);
    setCurrentTasks(scheduler.getCurrentDayTasks());
    setProgress(scheduler.getProgress());
  };

  const todaySchedule = scheduler.getTodaySchedule();
  const totalProgress = Math.round(((progress.quantCompleted + progress.verbalCompleted) / 
   (progress.quantTotal + progress.verbalTotal)) * 100);

  return (
    <div className="min-h-screen relative" dir="rtl">
      {/* Enhanced Background effects */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/30 via-purple-900/30 to-pink-900/30" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/4 right-1/3 w-64 h-64 bg-amber-500/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="relative z-10 flex h-screen">
        {/* Enhanced Sidebar */}
        <Sidebar 
          progress={progress} 
          currentDay={currentDay}
          className="hidden lg:block flex-shrink-0"
        />
        
        {/* Main Content - Auto Size Horizontal Layout */}
        <div className="flex-1 overflow-auto">
          <div className="h-full p-4 lg:p-6">
            {/* Auto Size Horizontal Container */}
            <div className="h-full grid grid-cols-1 xl:grid-cols-12 gap-4 lg:gap-6">
              {/* Tasks Section - Auto Size */}
              <div className="xl:col-span-8 flex flex-col">
                {/* Mobile Header */}
                <div className={`lg:hidden mb-4 ${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}>
                  <div className="glass rounded-2xl p-4 border border-white/10 shadow-2xl">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 gradient-primary rounded-xl flex items-center justify-center animate-glow">
                          <Compass className="w-4 h-4 text-white" />
                        </div>
                        <h1 className="text-lg font-bold text-white bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                          {translations.studyDashboard}
                        </h1>
                      </div>
                      <div className="flex items-center gap-2 text-white/60">
                        <MapPin className="w-3 h-3" />
                        <span className="text-xs">اليوم {currentDay + 1}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mt-3">
                      <div className="glass-hover rounded-lg p-3 text-center transition-all duration-300 border border-white/10">
                        <div className="text-lg font-bold text-white">اليوم {currentDay + 1}</div>
                        <div className="text-white/60 text-xs">{translations.of42Days}</div>
                      </div>
                      <div className="glass-hover rounded-lg p-3 text-center transition-all duration-300 border border-white/10">
                        <div className="text-lg font-bold text-white">{totalProgress}%</div>
                        <div className="text-white/60 text-xs">{translations.totalCompletion}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Main Tasks Container - Auto Size */}
                <div className="flex-1 glass rounded-2xl border border-white/10 relative overflow-hidden shadow-2xl">
                  <div className="p-4 lg:p-6 h-full flex flex-col">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg lg:text-xl font-bold text-white flex items-center gap-2">
                        <div className="w-6 h-6 lg:w-8 lg:h-8 gradient-primary rounded-lg flex items-center justify-center">
                          <Target className="w-3 h-3 lg:w-4 lg:h-4 text-white" />
                        </div>
                        مهام اليوم
                      </h3>
                      <div className="text-white/60 text-xs lg:text-sm">
                        {currentTasks.length} مهام متاحة
                      </div>
                    </div>

                    {/* Tasks Grid - Auto Size */}
                    <div className="flex-1 overflow-y-auto">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
                        {currentTasks.length > 0 ? (
                          currentTasks.map((task, index) => (
                            <div 
                              key={task.id}
                              className={`${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}
                              style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                            >
                              <TaskCard
                                task={task}
                                onComplete={handleCompleteTask}
                                onUncomplete={handleUncompleteTask}
                              />
                            </div>
                          ))
                        ) : (
                          <div className="col-span-full">
                            <div className="glass rounded-xl p-6 lg:p-8 border border-white/10 text-center shadow-2xl">
                              <div className="w-16 h-16 lg:w-20 lg:h-20 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 animate-glow">
                                <Award className="w-8 h-8 lg:w-10 lg:h-10 text-white" />
                              </div>
                              <h3 className="text-xl lg:text-2xl font-bold text-white mb-2">
                                {currentDay >= 41 ? '🎉' : '📚'} 
                                {currentDay >= 41 ? ' الاستعداد مكتمل!' : 'لا توجد مهام اليوم'}
                              </h3>
                              <p className="text-white/60 text-sm lg:text-base">
                                {currentDay >= 41 
                                  ? 'لقد أكملت جميع المهام المحددة. حظاً موفقاً في امتحانك!'
                                  : 'خذ استراحة أو راجع المواد السابرة.'
                                }
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Add Task Button - Compact */}
                    <div className="mt-4">
                      <AddTaskPanel onAddTask={handleAddCustomTask} />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Side Panel - Auto Size */}
              <div className="xl:col-span-4 flex flex-col gap-4 lg:gap-6">
                {/* Countdown - Auto Size */}
                <div className={`${isLoaded ? 'animate-slide-in' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
                  <Countdown targetDate={EXAM_DATE} />
                </div>
                
                {/* Quranic Verse - Auto Size */}
                <div className={`${isLoaded ? 'animate-slide-in' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
                  <QuranicVerse />
                </div>
                
                {/* Notes Panel - Auto Size */}
                <div className={`${isLoaded ? 'animate-slide-in' : 'opacity-0'} flex-1`} style={{ animationDelay: '0.8s' }}>
                  <NotesPanel />
                </div>
                
                {/* Progress Info - Compact */}
                <div className={`glass rounded-xl p-4 border border-white/10 ${isLoaded ? 'animate-slide-in' : 'opacity-0'}`} style={{ animationDelay: '1s' }}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 gradient-success rounded-lg flex items-center justify-center">
                      <Compass className="w-3 h-3 text-white" />
                    </div>
                    <h3 className="text-white font-bold text-sm">موقعك في الخطة</h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-white/60 text-xs">التقدم الإجمالي</span>
                      <span className="text-white font-bold text-sm">{totalProgress}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-1.5">
                      <div 
                        className="gradient-success h-1.5 rounded-full transition-all duration-500"
                        style={{ width: `${totalProgress}%` }}
                      />
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-white/60">المسافة المتبقية</span>
                      <span className="text-white font-bold">{42 - currentDay} يوم</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
