'use client';

import { useState } from 'react';
import { Task } from '@/types';
import { Play, Pause, FileText, ExternalLink, Eye, Check, X } from 'lucide-react';
import { translations, arabicTaskNames } from '@/lib/arabic';
import { PDFViewer } from './PDFViewer';

interface TaskCardProps {
  task: Task;
  onComplete: (taskId: string) => void;
  onUncomplete: (taskId: string) => void;
}

export function TaskCard({ task, onComplete, onUncomplete }: TaskCardProps) {
  const [showPDF, setShowPDF] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleComplete = () => {
    if (task.completed) {
      onUncomplete(task.id);
    } else {
      onComplete(task.id);
    }
  };

  const getTaskTypeColor = (type: string) => {
    return type === 'quant' 
      ? 'from-emerald-500/20 to-emerald-600/20 border-emerald-500/30' 
      : 'from-blue-500/20 to-blue-600/20 border-blue-500/30';
  };

  const getTaskTypeAccent = (type: string) => {
    return type === 'quant' ? 'gradient-success' : 'gradient-primary';
  };

  const getTaskTypeLabel = (type: string) => {
    return type === 'quant' ? arabicTaskNames.quant : arabicTaskNames.verbal;
  };

  const getTaskTypeIcon = (type: string) => {
    return type === 'quant' ? '📊' : '📖';
  };

  return (
    <>
      <div 
        className={`glass rounded-2xl border border-white/10 overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl relative ${
          task.completed ? 'opacity-75' : ''
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Background Effects */}
        <div className={`absolute inset-0 bg-gradient-to-br ${getTaskTypeColor(task.type)} opacity-50`} />
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/10 to-transparent rounded-full blur-2xl -mr-16 -mt-16" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tl from-white/5 to-transparent rounded-full blur-xl -ml-12 -mb-12" />
        
        {/* Decorative Elements */}
        <div className="absolute top-2 right-2 w-2 h-2 bg-white/40 rounded-full animate-pulse" />
        <div className="absolute bottom-2 left-2 w-2 h-2 bg-white/40 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
        
        <div className="relative z-10 p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{getTaskTypeIcon(task.type)}</span>
                <span className={`text-xs font-bold px-3 py-1 rounded-full border ${getTaskTypeColor(task.type)}`}>
                  {getTaskTypeLabel(task.type)}
                </span>
                {task.custom && (
                  <span className="text-xs font-bold px-2 py-1 rounded-full bg-purple-500/20 border-purple-500/30 text-purple-300">
                    مخصص
                  </span>
                )}
              </div>
              <h3 className="text-white font-bold text-lg mb-2 leading-tight">
                {task.title}
              </h3>
              <div className="flex items-center gap-4 text-white/70 text-sm">
                <span className="flex items-center gap-1">
                  <FileText className="w-4 h-4" />
                  {task.questions} سؤال
                </span>
                {task.pdfFile && (
                  <span className="flex items-center gap-1 text-emerald-400">
                    <FileText className="w-4 h-4" />
                    ملف محلي
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            {/* View/Open PDF Button */}
            <button
              onClick={() => setShowPDF(true)}
              className={`flex-1 ${getTaskTypeAccent(task.type)} text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg relative overflow-hidden group`}
            >
              <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                <Eye className="w-4 h-4" />
                فتح الملف
              </span>
            </button>

            {/* Complete/Uncomplete Button */}
            <button
              onClick={handleComplete}
              className={`flex-1 glass-hover font-bold py-3 px-4 rounded-xl transition-all duration-300 hover:scale-105 border ${
                task.completed 
                  ? 'border-orange-500/30 text-orange-400 hover:bg-orange-500/10' 
                  : 'border-white/20 text-white/80 hover:text-white'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                {task.completed ? (
                  <>
                    <X className="w-4 h-4" />
                    إلغاء
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" />
                    أنجزت
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Hover Effect */}
          {isHovered && (
            <div className="absolute inset-0 pointer-events-none">
              <div className={`absolute inset-0 bg-gradient-to-r ${getTaskTypeAccent(task.type)} opacity-10 animate-pulse`} />
            </div>
          )}

          {/* Completed Overlay */}
          {task.completed && (
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 gradient-success rounded-full flex items-center justify-center mx-auto mb-2 animate-pulse">
                  <Check className="w-8 h-8 text-white" />
                </div>
                <p className="text-white font-bold text-lg">مكتمل</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* PDF Viewer Modal */}
      {showPDF && (
        <PDFViewer
          fileUrl={task.pdfUrl || ''}
          fileName={task.title}
          file={task.pdfFile}
          onClose={() => setShowPDF(false)}
        />
      )}
    </>
  );
}
