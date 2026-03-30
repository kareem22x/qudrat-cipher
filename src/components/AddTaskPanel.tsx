'use client';

import { useState } from 'react';
import { Plus, X, BookOpen, Brain, FileText, Save, AlertCircle, Upload, File } from 'lucide-react';
import { translations } from '@/lib/arabic';

interface CustomTask {
  id: string;
  title: string;
  type: 'quant' | 'verbal';
  questions: number;
  pdfUrl: string;
  pdfFile?: File;
  custom: boolean;
  createdAt: Date;
}

interface AddTaskPanelProps {
  onAddTask: (task: CustomTask) => void;
  className?: string;
}

export function AddTaskPanel({ onAddTask, className }: AddTaskPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    type: 'quant' as 'quant' | 'verbal',
    questions: 48,
    pdfUrl: '',
    useFileUpload: false
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type (PDF only)
      if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
        setErrors({ ...errors, file: 'يرجى اختيار ملف PDF فقط' });
        return;
      }

      // Validate file size (max 2GB)
      if (file.size > 2 * 1024 * 1024 * 1024) {
        setErrors({ ...errors, file: 'حجم الملف يجب أن لا يتجاوز 2 قيقا' });
        return;
      }

      setSelectedFile(file);
      setFormData({ ...formData, title: file.name.replace('.pdf', ''), useFileUpload: true });
      setErrors({ ...errors, file: '' });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'العنوان مطلوب';
    }

    if (formData.questions < 1 || formData.questions > 200) {
      newErrors.questions = 'عدد الأسئلة يجب أن يكون بين 1 و 200';
    }

    if (formData.useFileUpload) {
      if (!selectedFile) {
        newErrors.file = 'يرجى اختيار ملف';
      }
    } else {
      if (!formData.pdfUrl.trim()) {
        newErrors.pdfUrl = 'رابط PDF مطلوب';
      } else if (!formData.pdfUrl.startsWith('http')) {
        newErrors.pdfUrl = 'الرابط يجب أن يبدأ بـ http أو https';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    let pdfUrl = formData.pdfUrl;

    // If file is selected, create object URL
    if (formData.useFileUpload && selectedFile) {
      pdfUrl = URL.createObjectURL(selectedFile);
    }

    const newTask: CustomTask = {
      id: `custom-${Date.now()}`,
      title: formData.title,
      type: formData.type,
      questions: formData.questions,
      pdfUrl,
      pdfFile: selectedFile || undefined,
      custom: true,
      createdAt: new Date()
    };

    onAddTask(newTask);
    
    // Reset form
    setFormData({
      title: '',
      type: 'quant',
      questions: 48,
      pdfUrl: '',
      useFileUpload: false
    });
    setSelectedFile(null);
    setErrors({});
    setIsOpen(false);
  };

  const handleCancel = () => {
    setFormData({
      title: '',
      type: 'quant',
      questions: 48,
      pdfUrl: '',
      useFileUpload: false
    });
    setSelectedFile(null);
    setErrors({});
    setIsOpen(false);
  };

  const toggleInputMethod = () => {
    setFormData({ 
      ...formData, 
      useFileUpload: !formData.useFileUpload,
      pdfUrl: ''
    });
    setSelectedFile(null);
    setErrors({ ...errors, file: '', pdfUrl: '' });
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className={`w-full gradient-primary text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-xl relative overflow-hidden group ${className}`}
      >
        <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
        <span className="relative z-10 flex items-center justify-center gap-3">
          <Plus className="w-5 h-5" />
          <span>إضافة بنك أو قسم مخصص</span>
        </span>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="glass rounded-3xl border border-white/20 w-full max-w-md animate-fade-in">
        <div className="p-6" dir="rtl">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 gradient-accent rounded-xl flex items-center justify-center animate-glow">
                <Plus className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-white font-bold text-xl">إضافة مهمة مخصصة</h3>
            </div>
            <button
              onClick={handleCancel}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Form */}
          <div className="space-y-4">
            {/* Title */}
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                العنوان *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="مثال: بنك القواعد المتقدم"
                className={`w-full px-4 py-3 rounded-xl border bg-white/10 text-white placeholder-white/50 focus:outline-none transition-all duration-300 ${
                  errors.title ? 'border-red-500/50' : 'border-white/20 focus:border-white/40'
                }`}
              />
              {errors.title && (
                <div className="flex items-center gap-2 mt-2 text-red-400 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>{errors.title}</span>
                </div>
              )}
            </div>

            {/* Type */}
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                النوع *
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'quant' })}
                  className={`py-3 px-4 rounded-xl border transition-all duration-300 ${
                    formData.type === 'quant'
                      ? 'gradient-primary text-white border-transparent'
                      : 'border-white/20 text-white/70 hover:border-white/40'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <Brain className="w-4 h-4" />
                    <span>كمي</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'verbal' })}
                  className={`py-3 px-4 rounded-xl border transition-all duration-300 ${
                    formData.type === 'verbal'
                      ? 'gradient-primary text-white border-transparent'
                      : 'border-white/20 text-white/70 hover:border-white/40'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    <span>لفظي</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Questions */}
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                عدد الأسئلة *
              </label>
              <input
                type="number"
                value={formData.questions}
                onChange={(e) => setFormData({ ...formData, questions: parseInt(e.target.value) || 0 })}
                min="1"
                max="200"
                className={`w-full px-4 py-3 rounded-xl border bg-white/10 text-white placeholder-white/50 focus:outline-none transition-all duration-300 ${
                  errors.questions ? 'border-red-500/50' : 'border-white/20 focus:border-white/40'
                }`}
              />
              {errors.questions && (
                <div className="flex items-center gap-2 mt-2 text-red-400 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>{errors.questions}</span>
                </div>
              )}
            </div>

            {/* Input Method Toggle */}
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                طريقة إضافة الملف
              </label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={toggleInputMethod}
                  className={`flex-1 py-2 px-3 rounded-lg border transition-all duration-300 ${
                    !formData.useFileUpload
                      ? 'gradient-primary text-white border-transparent'
                      : 'border-white/20 text-white/70 hover:border-white/40'
                  }`}
                >
                  رابط
                </button>
                <button
                  type="button"
                  onClick={toggleInputMethod}
                  className={`flex-1 py-2 px-3 rounded-lg border transition-all duration-300 ${
                    formData.useFileUpload
                      ? 'gradient-primary text-white border-transparent'
                      : 'border-white/20 text-white/70 hover:border-white/40'
                  }`}
                >
                  <Upload className="w-4 h-4 inline ml-2" />
                  ملف
                </button>
              </div>
            </div>

            {/* PDF URL or File Upload */}
            {!formData.useFileUpload ? (
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  رابط PDF *
                </label>
                <input
                  type="url"
                  value={formData.pdfUrl}
                  onChange={(e) => setFormData({ ...formData, pdfUrl: e.target.value })}
                  placeholder="https://example.com/file.pdf"
                  className={`w-full px-4 py-3 rounded-xl border bg-white/10 text-white placeholder-white/50 focus:outline-none transition-all duration-300 ${
                    errors.pdfUrl ? 'border-red-500/50' : 'border-white/20 focus:border-white/40'
                  }`}
                />
                {errors.pdfUrl && (
                  <div className="flex items-center gap-2 mt-2 text-red-400 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.pdfUrl}</span>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  اختيار ملف PDF *
                </label>
                <div className="relative">
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className={`w-full px-4 py-6 rounded-xl border-2 border-dashed transition-all duration-300 cursor-pointer flex flex-col items-center justify-center gap-3 ${
                      errors.file 
                        ? 'border-red-500/50 bg-red-500/10' 
                        : 'border-white/30 bg-white/5 hover:border-white/50 hover:bg-white/10'
                    }`}
                  >
                    <Upload className="w-8 h-8 text-white/60" />
                    <div className="text-center">
                      <p className="text-white font-medium">
                        {selectedFile ? selectedFile.name : 'اضغط لاختيار ملف PDF'}
                      </p>
                      <p className="text-white/60 text-sm">
                        {selectedFile 
                          ? `حجم: ${(selectedFile.size / 1024 / 1024 / 1024).toFixed(2)} GB`
                          : 'PDF فقط، الحد الأقصى 2 قيقا'
                        }
                      </p>
                    </div>
                  </label>
                </div>
                {errors.file && (
                  <div className="flex items-center gap-2 mt-2 text-red-400 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.file}</span>
                  </div>
                )}
              </div>
            )}

            {/* Quick Templates */}
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                قوالب سريعة
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFormData({
                    ...formData,
                    title: `بنك كمي مخصص ${Date.now() % 1000}`,
                    type: 'quant',
                    questions: 48,
                    pdfUrl: 'https://example.com/quant.pdf',
                    useFileUpload: false
                  })}
                  className="py-2 px-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-sm hover:bg-emerald-500/20 transition-all duration-300"
                >
                  بنك كمي نموذجي
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({
                    ...formData,
                    title: `قسم لفظي مخصص ${Date.now() % 1000}`,
                    type: 'verbal',
                    questions: 13,
                    pdfUrl: 'https://example.com/verbal.pdf',
                    useFileUpload: false
                  })}
                  className="py-2 px-3 rounded-lg border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm hover:bg-blue-500/20 transition-all duration-300"
                >
                  قسم لفظي نموذجي
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <button
                onClick={handleSubmit}
                className="flex-1 gradient-primary text-white font-bold py-3 px-4 rounded-xl hover:scale-105 transition-all duration-300"
              >
                <Save className="w-4 h-4 inline ml-2" />
                حفظ المهمة
              </button>
              <button
                onClick={handleCancel}
                className="flex-1 glass-hover text-white/80 font-bold py-3 px-4 rounded-xl hover:scale-105 transition-all duration-300"
              >
                <X className="w-4 h-4 inline ml-2" />
                إلغاء
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
