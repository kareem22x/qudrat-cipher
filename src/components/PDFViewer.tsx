'use client';

import { useState, useRef, useEffect } from 'react';
import { X, Download, Edit3, Highlighter, Pen, Eraser, Save, ZoomIn, ZoomOut, RotateCw, Palette, Type, Square, Circle, ArrowUp, Check, Settings } from 'lucide-react';

interface PDFViewerProps {
  fileUrl: string;
  fileName: string;
  file?: File;
  onClose: () => void;
  onComplete?: (completedSections: number) => void;
}

interface Annotation {
  id: string;
  type: 'pen' | 'highlight' | 'text' | 'shape';
  x: number;
  y: number;
  width?: number;
  height?: number;
  content?: string;
  color: string;
  strokeWidth?: number;
  points?: { x: number; y: number }[];
}

export function PDFViewer({ fileUrl, fileName, file, onClose, onComplete }: PDFViewerProps) {
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [tool, setTool] = useState<'pen' | 'highlight' | 'text' | 'eraser'>('pen');
  const [color, setColor] = useState('#FF0000');
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [isDrawing, setIsDrawing] = useState(false);
  const [annotations, setAnnotations] = useState<Annotation[]>([]);
  const [currentPath, setCurrentPath] = useState<{ x: number; y: number }[]>([]);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [totalSections, setTotalSections] = useState(13);
  const [completedSections, setCompletedSections] = useState(0);
  const [pdfUrl, setPdfUrl] = useState<string>('');
  const [showTools, setShowTools] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle file URL creation
  useEffect(() => {
    if (file) {
      // Create object URL for local file
      const url = URL.createObjectURL(file);
      setPdfUrl(url);
      
      // Cleanup on unmount
      return () => {
        URL.revokeObjectURL(url);
      };
    } else {
      setPdfUrl(fileUrl);
    }
  }, [file, fileUrl]);

  const colors = [
    '#FF0000', '#00FF00', '#0000FF', '#FFFF00', 
    '#FF00FF', '#00FFFF', '#000000', '#FFFFFF',
    '#FFA500', '#800080', '#FFC0CB', '#A52A2A'
  ];

  useEffect(() => {
    // Load annotations from localStorage
    const savedAnnotations = localStorage.getItem(`pdf-annotations-${fileName}`);
    if (savedAnnotations) {
      setAnnotations(JSON.parse(savedAnnotations));
    }
  }, [fileName]);

  useEffect(() => {
    // Save annotations to localStorage
    if (annotations.length > 0) {
      localStorage.setItem(`pdf-annotations-${fileName}`, JSON.stringify(annotations));
    }
  }, [annotations, fileName]);

  useEffect(() => {
    // Redraw canvas when annotations change
    redrawCanvas();
  }, [annotations, scale, rotation]);

  const redrawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();

    // Apply transformations
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(scale, scale);
    ctx.translate(-canvas.width / 2, -canvas.height / 2);

    // Draw annotations
    annotations.forEach(annotation => {
      ctx.strokeStyle = annotation.color;
      ctx.lineWidth = annotation.strokeWidth || 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (annotation.type === 'pen' && annotation.points) {
        ctx.beginPath();
        annotation.points.forEach((point, index) => {
          if (index === 0) {
            ctx.moveTo(point.x, point.y);
          } else {
            ctx.lineTo(point.x, point.y);
          }
        });
        ctx.stroke();
      } else if (annotation.type === 'highlight' && annotation.points) {
        ctx.globalAlpha = 0.3;
        ctx.fillStyle = annotation.color;
        ctx.beginPath();
        annotation.points.forEach((point, index) => {
          if (index === 0) {
            ctx.moveTo(point.x, point.y);
          } else {
            ctx.lineTo(point.x, point.y);
          }
        });
        ctx.lineTo(annotation.points[annotation.points.length - 1].x, annotation.points[annotation.points.length - 1].y + 20);
        ctx.lineTo(annotation.points[0].x, annotation.points[0].y + 20);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 1;
      } else if (annotation.type === 'text' && annotation.content) {
        ctx.fillStyle = annotation.color;
        ctx.font = '16px Arial';
        ctx.fillText(annotation.content, annotation.x, annotation.y);
      }
    });

    ctx.restore();
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (tool === 'eraser') {
      // Erase annotations at click position
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      setAnnotations(prev => prev.filter(annotation => {
        if (annotation.type === 'pen' || annotation.type === 'highlight') {
          return !annotation.points?.some(point => 
            Math.abs(point.x - x) < 20 && Math.abs(point.y - y) < 20
          );
        }
        return Math.abs(annotation.x - x) > 30 || Math.abs(annotation.y - y) > 30;
      }));
      return;
    }

    setIsDrawing(true);
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = (e.clientX - rect.left) / scale;
    const y = (e.clientY - rect.top) / scale;

    if (tool === 'text') {
      const text = prompt('أدخل النص:');
      if (text) {
        const newAnnotation: Annotation = {
          id: Date.now().toString(),
          type: 'text',
          x,
          y,
          content: text,
          color
        };
        setAnnotations(prev => [...prev, newAnnotation]);
      }
      setIsDrawing(false);
    } else {
      setCurrentPath([{ x, y }]);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || tool === 'text' || tool === 'eraser') return;

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = (e.clientX - rect.left) / scale;
    const y = (e.clientY - rect.top) / scale;

    setCurrentPath(prev => [...prev, { x, y }]);

    // Draw current path
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(scale, scale);
    ctx.translate(-canvas.width / 2, -canvas.height / 2);

    ctx.strokeStyle = color;
    ctx.lineWidth = strokeWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (tool === 'highlight') {
      ctx.globalAlpha = 0.3;
      ctx.fillStyle = color;
    }

    ctx.beginPath();
    currentPath.forEach((point, index) => {
      if (index === 0) {
        ctx.moveTo(point.x, point.y);
      } else {
        ctx.lineTo(point.x, point.y);
      }
    });

    if (tool === 'highlight') {
      ctx.lineTo(currentPath[currentPath.length - 1].x, currentPath[currentPath.length - 1].y + 20);
      ctx.lineTo(currentPath[0].x, currentPath[0].y + 20);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    } else {
      ctx.stroke();
    }

    ctx.restore();
  };

  const handleMouseUp = () => {
    if (!isDrawing || currentPath.length === 0) return;

    const newAnnotation: Annotation = {
      id: Date.now().toString(),
      type: tool === 'highlight' ? 'highlight' : 'pen',
      x: currentPath[0].x,
      y: currentPath[0].y,
      color,
      strokeWidth,
      points: currentPath
    };

    setAnnotations(prev => [...prev, newAnnotation]);
    setCurrentPath([]);
    setIsDrawing(false);
  };

  const handleZoom = (delta: number) => {
    setScale(prev => Math.max(0.5, Math.min(3, prev + delta)));
  };

  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  const clearAnnotations = () => {
    if (confirm('هل أنت متأكد من مسح جميع الملاحظات؟')) {
      setAnnotations([]);
      localStorage.removeItem(`pdf-annotations-${fileName}`);
    }
  };

  const downloadPDF = () => {
    if (file) {
      // Download local file
      const link = document.createElement('a');
      link.href = pdfUrl;
      link.download = fileName;
      link.click();
    } else {
      // Download from URL
      const link = document.createElement('a');
      link.href = fileUrl;
      link.download = fileName;
      link.click();
    }
  };

  const handleComplete = () => {
    if (onComplete) {
      onComplete(completedSections);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex">
      {/* Top Toolbar */}
      <div className="glass border-b border-white/10 p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
            >
              <X className="w-4 h-4" />
            </button>
            <h2 className="text-white font-bold">{fileName}</h2>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowTools(!showTools)}
              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
                showTools ? 'bg-white/20 text-white' : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              <Settings className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleZoom(-0.1)}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-white text-xs px-2">{Math.round(scale * 100)}%</span>
            <button
              onClick={() => handleZoom(0.1)}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={handleRotate}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
            >
              <RotateCw className="w-4 h-4" />
            </button>
            <button
              onClick={downloadPDF}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Side Tools Panel */}
        {showTools && (
          <div className="w-20 glass border-l border-white/10 p-4 flex flex-col gap-4">
            {/* Drawing Tools */}
            <div className="flex flex-col gap-2">
              <button
                onClick={() => setTool('pen')}
                className={`w-12 h-12 rounded-lg flex flex-col items-center justify-center transition-all duration-300 ${
                  tool === 'pen' ? 'bg-white/20 text-white' : 'text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                <Pen className="w-5 h-5" />
                <span className="text-xs">قلم</span>
              </button>
              <button
                onClick={() => setTool('highlight')}
                className={`w-12 h-12 rounded-lg flex flex-col items-center justify-center transition-all duration-300 ${
                  tool === 'highlight' ? 'bg-white/20 text-white' : 'text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                <Highlighter className="w-5 h-5" />
                <span className="text-xs">تظليل</span>
              </button>
              <button
                onClick={() => setTool('text')}
                className={`w-12 h-12 rounded-lg flex flex-col items-center justify-center transition-all duration-300 ${
                  tool === 'text' ? 'bg-white/20 text-white' : 'text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                <Type className="w-5 h-5" />
                <span className="text-xs">نص</span>
              </button>
              <button
                onClick={() => setTool('eraser')}
                className={`w-12 h-12 rounded-lg flex flex-col items-center justify-center transition-all duration-300 ${
                  tool === 'eraser' ? 'bg-white/20 text-white' : 'text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                <Eraser className="w-5 h-5" />
                <span className="text-xs">مسح</span>
              </button>
            </div>

            {/* Color Picker */}
            <div className="flex flex-col gap-2">
              <button
                onClick={() => setShowColorPicker(!showColorPicker)}
                className="w-12 h-12 rounded-lg flex flex-col items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
              >
                <Palette className="w-5 h-5" />
                <span className="text-xs">لون</span>
              </button>
              {showColorPicker && (
                <div className="flex flex-col gap-1">
                  {colors.map(c => (
                    <button
                      key={c}
                      onClick={() => {
                        setColor(c);
                        setShowColorPicker(false);
                      }}
                      className="w-8 h-8 rounded border-2 border-white/30 hover:border-white transition-all duration-300"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Stroke Width */}
            <div className="flex flex-col gap-2">
              <span className="text-white/60 text-xs text-center">سماكة</span>
              <input
                type="range"
                min="1"
                max="10"
                value={strokeWidth}
                onChange={(e) => setStrokeWidth(parseInt(e.target.value))}
                className="w-12 transform -rotate-90"
                style={{ marginTop: '20px', marginBottom: '20px' }}
              />
              <span className="text-white text-xs text-center">{strokeWidth}</span>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2">
              <button
                onClick={clearAnnotations}
                className="w-12 h-12 rounded-lg flex flex-col items-center justify-center text-white/60 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300"
              >
                <Eraser className="w-5 h-5" />
                <span className="text-xs">مسح الكل</span>
              </button>
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="w-12 h-12 rounded-lg flex flex-col items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
              >
                <Settings className="w-5 h-5" />
                <span className="text-xs">إعدادات</span>
              </button>
            </div>
          </div>
        )}

        {/* Main PDF Content */}
        <div className="flex-1 flex flex-col">
          {/* PDF Display */}
          <div className="flex-1 flex items-center justify-center p-8 relative">
            <div className="relative">
              {isLoading ? (
                <div className="flex items-center justify-center" style={{ width: '90vw', height: '85vh', maxWidth: '1200px', maxHeight: '800px' }}>
                  <div className="text-center">
                    <div className="text-white/60 mb-4">جاري تحميل الملف...</div>
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto"></div>
                  </div>
                </div>
              ) : (
                <div className="pdf-container" style={{ width: '90vw', height: '85vh', maxWidth: '1200px', maxHeight: '800px' }}>
                  {/* Method 1: Try iframe first */}
                  <iframe
                    src={pdfUrl}
                    className="border border-white/20 rounded-lg shadow-2xl w-full h-full"
                    onLoad={() => setIsLoading(false)}
                    onError={() => {
                      // Method 2: Fallback to embed
                      const container = document.querySelector('.pdf-container');
                      if (container) {
                        container.innerHTML = `
                          <embed src="${pdfUrl}" type="application/pdf" class="border border-white/20 rounded-lg shadow-2xl w-full h-full" />
                        `;
                      }
                    }}
                  />
                </div>
              )}
              
              {/* Drawing Canvas */}
              <canvas
                ref={canvasRef}
                width={1200}
                height={800}
                className="absolute top-0 left-0 cursor-crosshair"
                style={{
                  width: '90vw',
                  height: '85vh',
                  maxWidth: '1200px',
                  maxHeight: '800px',
                  pointerEvents: 'auto'
                }}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
              />
            </div>
          </div>

          {/* Bottom Status Bar */}
          <div className="glass border-t border-white/10 p-3">
            <div className="flex items-center justify-between text-white/60 text-sm">
              <div>الملاحظات: {annotations.length}</div>
              <div>الأداة: {tool === 'pen' ? 'قلم' : tool === 'highlight' ? 'مؤشر' : tool === 'text' ? 'نص' : 'ممحاة'}</div>
              <div>التكبير: {Math.round(scale * 100)}%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-60 p-4">
          <div className="glass rounded-2xl border border-white/20 w-full max-w-md p-6">
            <h3 className="text-white font-bold text-lg mb-4">إعدادات الملف</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  إجمالي عدد الأقسام
                </label>
                <input
                  type="number"
                  value={totalSections}
                  onChange={(e) => setTotalSections(parseInt(e.target.value) || 1)}
                  min="1"
                  max="200"
                  className="w-full px-4 py-2 rounded-lg border bg-white/10 text-white border-white/20 focus:outline-none focus:border-white/40"
                />
              </div>
              
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  الأقسام المكتملة
                </label>
                <input
                  type="number"
                  value={completedSections}
                  onChange={(e) => setCompletedSections(parseInt(e.target.value) || 0)}
                  min="0"
                  max={totalSections}
                  className="w-full px-4 py-2 rounded-lg border bg-white/10 text-white border-white/20 focus:outline-none focus:border-white/40"
                />
              </div>

              <div className="flex items-center justify-between text-white/60 text-sm">
                <span>التقدم</span>
                <span>{Math.round((completedSections / totalSections) * 100)}%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div 
                  className="gradient-success h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(completedSections / totalSections) * 100}%` }}
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowSettings(false)}
                className="flex-1 glass-hover text-white/80 font-medium py-2 px-4 rounded-lg hover:scale-105 transition-all duration-300"
              >
                إلغاء
              </button>
              <button
                onClick={handleComplete}
                className="flex-1 gradient-primary text-white font-bold py-2 px-4 rounded-lg hover:scale-105 transition-all duration-300"
              >
                <Check className="w-4 h-4 inline ml-2" />
                إنجاز
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
