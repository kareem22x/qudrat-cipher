'use client';

import { useState, useEffect } from 'react';
import { Plus, X, Edit3, Trash2, Save, FileText, StickyNote, Clock, Star } from 'lucide-react';
import { translations } from '@/lib/arabic';

interface Note {
  id: string;
  title: string;
  content: string;
  type: 'quant' | 'verbal' | 'general';
  createdAt: Date;
  updatedAt: Date;
  isPinned: boolean;
}

export function NotesPanel({ className }: { className?: string }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [editingNote, setEditingNote] = useState<string | null>(null);
  const [newNote, setNewNote] = useState({ title: '', content: '', type: 'general' as const });
  const [searchTerm, setSearchTerm] = useState('');

  // Load notes from localStorage
  useEffect(() => {
    const savedNotes = localStorage.getItem('study-notes');
    if (savedNotes) {
      const parsedNotes = JSON.parse(savedNotes);
      setNotes(parsedNotes.map((note: any) => ({
        ...note,
        createdAt: new Date(note.createdAt),
        updatedAt: new Date(note.updatedAt)
      })));
    }
  }, []);

  // Save notes to localStorage
  useEffect(() => {
    if (notes.length > 0) {
      localStorage.setItem('study-notes', JSON.stringify(notes));
    }
  }, [notes]);

  const addNote = () => {
    if (!newNote.title.trim() && !newNote.content.trim()) return;

    const note: Note = {
      id: Date.now().toString(),
      title: newNote.title || 'ملاحظة جديدة',
      content: newNote.content,
      type: newNote.type,
      createdAt: new Date(),
      updatedAt: new Date(),
      isPinned: false
    };

    setNotes([note, ...notes]);
    setNewNote({ title: '', content: '', type: 'general' });
    setIsAddingNote(false);
  };

  const updateNote = (id: string, updates: Partial<Note>) => {
    setNotes(notes.map(note => 
      note.id === id 
        ? { ...note, ...updates, updatedAt: new Date() }
        : note
    ));
    setEditingNote(null);
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const togglePin = (id: string) => {
    setNotes(notes.map(note => 
      note.id === id 
        ? { ...note, isPinned: !note.isPinned }
        : note
    ));
  };

  const filteredNotes = notes
    .filter(note => 
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return b.updatedAt.getTime() - a.updatedAt.getTime();
    });

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'quant': return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
      case 'verbal': return 'text-blue-400 border-blue-500/30 bg-blue-500/10';
      default: return 'text-purple-400 border-purple-500/30 bg-purple-500/10';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'quant': return 'كمي';
      case 'verbal': return 'لفظي';
      default: return 'عام';
    }
  };

  return (
    <div className={`glass rounded-2xl border border-white/10 ${className}`}>
      <div className="p-6" dir="rtl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 gradient-accent rounded-xl flex items-center justify-center animate-glow">
              <StickyNote className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-white font-bold text-lg">الملاحظات</h3>
          </div>
          <button
            onClick={() => setIsAddingNote(true)}
            className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center hover:scale-105 transition-all duration-300"
          >
            <Plus className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Search */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="بحث في الملاحظات..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 rounded-xl border border-white/20 bg-white/10 text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-all duration-300"
          />
        </div>

        {/* Add Note Form */}
        {isAddingNote && (
          <div className="glass rounded-xl p-4 mb-4 border border-white/20 animate-fade-in">
            <div className="space-y-3">
              <input
                type="text"
                placeholder="عنوان الملاحظة..."
                value={newNote.title}
                onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-white/20 bg-white/10 text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-all duration-300"
              />
              <select
                value={newNote.type}
                onChange={(e) => setNewNote({ ...newNote, type: e.target.value as 'quant' | 'verbal' | 'general' })}
                className="w-full px-3 py-2 rounded-lg border border-white/20 bg-white/10 text-white focus:outline-none focus:border-white/40 transition-all duration-300"
              >
                <option value="general">عام</option>
                <option value="quant">كمي</option>
                <option value="verbal">لفظي</option>
              </select>
              <textarea
                placeholder="المحتوى..."
                value={newNote.content}
                onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 rounded-lg border border-white/20 bg-white/10 text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-all duration-300 resize-none"
              />
              <div className="flex gap-2">
                <button
                  onClick={addNote}
                  className="flex-1 gradient-primary text-white font-medium py-2 px-4 rounded-lg hover:scale-105 transition-all duration-300"
                >
                  <Save className="w-4 h-4 inline ml-2" />
                  حفظ
                </button>
                <button
                  onClick={() => {
                    setIsAddingNote(false);
                    setNewNote({ title: '', content: '', type: 'general' });
                  }}
                  className="flex-1 glass-hover text-white/80 font-medium py-2 px-4 rounded-lg hover:scale-105 transition-all duration-300"
                >
                  <X className="w-4 h-4 inline ml-2" />
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Notes List */}
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredNotes.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="w-12 h-12 text-white/30 mx-auto mb-3" />
              <p className="text-white/60">لا توجد ملاحظات بعد</p>
              <p className="text-white/40 text-sm">اضغط على زر الإضافة لإنشاء ملاحظة جديدة</p>
            </div>
          ) : (
            filteredNotes.map((note) => (
              <div
                key={note.id}
                className="glass-hover rounded-xl p-4 border border-white/10 transition-all duration-300 hover:scale-102"
              >
                {editingNote === note.id ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={note.title}
                      onChange={(e) => updateNote(note.id, { title: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-white/20 bg-white/10 text-white focus:outline-none focus:border-white/40 transition-all duration-300"
                    />
                    <textarea
                      value={note.content}
                      onChange={(e) => updateNote(note.id, { content: e.target.value })}
                      rows={3}
                      className="w-full px-3 py-2 rounded-lg border border-white/20 bg-white/10 text-white focus:outline-none focus:border-white/40 transition-all duration-300 resize-none"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingNote(null)}
                        className="flex-1 gradient-success text-white font-medium py-2 px-4 rounded-lg hover:scale-105 transition-all duration-300"
                      >
                        <Save className="w-4 h-4 inline ml-2" />
                        حفظ
                      </button>
                      <button
                        onClick={() => setEditingNote(null)}
                        className="flex-1 glass-hover text-white/80 font-medium py-2 px-4 rounded-lg hover:scale-105 transition-all duration-300"
                      >
                        <X className="w-4 h-4 inline ml-2" />
                        إلغاء
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-xs font-medium px-2 py-1 rounded-full border ${getTypeColor(note.type)}`}>
                            {getTypeLabel(note.type)}
                          </span>
                          {note.isPinned && <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />}
                        </div>
                        <h4 className="text-white font-semibold mb-1">{note.title}</h4>
                        <p className="text-white/70 text-sm line-clamp-2">{note.content}</p>
                      </div>
                      <div className="flex gap-1 mr-3">
                        <button
                          onClick={() => togglePin(note.id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:text-yellow-400 hover:bg-white/10 transition-all duration-300"
                        >
                          <Star className={`w-4 h-4 ${note.isPinned ? 'fill-yellow-400 text-yellow-400' : ''}`} />
                        </button>
                        <button
                          onClick={() => setEditingNote(note.id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:text-blue-400 hover:bg-white/10 transition-all duration-300"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteNote(note.id)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-white/60 hover:text-red-400 hover:bg-white/10 transition-all duration-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-white/40 text-xs">
                      <Clock className="w-3 h-3" />
                      <span>{note.updatedAt.toLocaleDateString('ar-SA')}</span>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Stats */}
        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="flex justify-between text-sm text-white/60">
            <span>إجمالي الملاحظات: {notes.length}</span>
            <span>المثبتة: {notes.filter(n => n.isPinned).length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
