import React, { useState } from 'react';
import { Persona, StickyNote } from '../types';
import { Plus, Trash2 } from 'lucide-react';

interface PersonaDetailCardProps {
  persona: Persona;
  notes: StickyNote[];
  onAddNote: (text: string, color: StickyNote['color'], author: string) => void;
  onDeleteNote: (noteId: string) => void;
}

const noteColors: Record<StickyNote['color'], string> = {
  yellow: 'bg-yellow-50 border-yellow-200 dark:bg-yellow-950/30 dark:border-yellow-900/50',
  blue: 'bg-blue-50 border-blue-200 dark:bg-blue-950/30 dark:border-blue-900/50',
  pink: 'bg-pink-50 border-pink-200 dark:bg-pink-950/30 dark:border-pink-900/50',
  purple: 'bg-purple-50 border-purple-200 dark:bg-purple-950/30 dark:border-purple-900/50',
  green: 'bg-green-50 border-green-200 dark:bg-green-950/30 dark:border-green-900/50'
};

export default function PersonaDetailCard({
  persona,
  notes,
  onAddNote,
  onDeleteNote
}: PersonaDetailCardProps) {
  const [newNoteText, setNewNoteText] = useState('');
  const [noteAuthor, setNoteAuthor] = useState('');
  const [selectedColor, setSelectedColor] = useState<StickyNote['color']>('yellow');

  const handleAddNote = () => {
    if (newNoteText.trim() && noteAuthor.trim()) {
      onAddNote(newNoteText, selectedColor, noteAuthor);
      setNewNoteText('');
      setNoteAuthor('');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="space-y-6">
        <div>
          <h3 className="text-3xl font-display font-black text-slate-900 dark:text-white mb-2">
            {persona.name}
          </h3>
          <p className="text-lg text-slate-600 dark:text-slate-300 italic">
            {persona.quoteAbove}
          </p>
        </div>

        <div className="bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-200/60 dark:border-indigo-900/30 rounded-2xl p-6">
          <p className="text-lg font-display font-semibold text-indigo-900 dark:text-indigo-200">
            {persona.quote}
          </p>
        </div>
      </div>

      {/* Bio */}
      <div>
        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">O osobě</h4>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
          {persona.bio}
        </p>
      </div>

      {/* Main Need */}
      <div className="bg-slate-50 dark:bg-slate-950/40 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-6">
        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Hlavní potřeba</h4>
        <p className="text-base font-semibold text-slate-900 dark:text-white mb-4 italic">
          {persona.mainNeed.quote}
        </p>
        <ul className="space-y-2 mb-4">
          {persona.mainNeed.bullets.map((bullet, i) => (
            <li key={i} className="flex gap-3">
              <span className="text-indigo-600 dark:text-indigo-400 mt-1">✓</span>
              <span className="text-slate-700 dark:text-slate-300">{bullet}</span>
            </li>
          ))}
        </ul>
        <p className="text-sm bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200/40 dark:border-slate-800 text-slate-700 dark:text-slate-300">
          {persona.mainNeed.extraNote}
        </p>
      </div>

      {/* Demographics */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-slate-50 dark:bg-slate-950/40 p-4 rounded-xl border border-slate-200/60 dark:border-slate-800/60">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Věk</p>
          <p className="text-lg font-bold text-slate-900 dark:text-white">{persona.demographics.age} let</p>
        </div>
        <div className="bg-slate-50 dark:bg-slate-950/40 p-4 rounded-xl border border-slate-200/60 dark:border-slate-800/60">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Místo</p>
          <p className="text-lg font-bold text-slate-900 dark:text-white">{persona.demographics.location}</p>
        </div>
        <div className="bg-slate-50 dark:bg-slate-950/40 p-4 rounded-xl border border-slate-200/60 dark:border-slate-800/60">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Profese</p>
          <p className="text-lg font-bold text-slate-900 dark:text-white">{persona.demographics.occupation}</p>
        </div>
        <div className="bg-slate-50 dark:bg-slate-950/40 p-4 rounded-xl border border-slate-200/60 dark:border-slate-800/60">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Vzdělání</p>
          <p className="text-sm font-bold text-slate-900 dark:text-white">{persona.demographics.education}</p>
        </div>
        <div className="bg-slate-50 dark:bg-slate-950/40 p-4 rounded-xl border border-slate-200/60 dark:border-slate-800/60 col-span-2">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Stav</p>
          <p className="text-sm font-bold text-slate-900 dark:text-white">{persona.demographics.status}</p>
        </div>
      </div>

      {/* Behavior & Mindset */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Chování</h4>
          <div className="space-y-3">
            {persona.behavior.bullets.map((bullet, i) => (
              <div key={i} className="flex gap-3 text-sm">
                <span className="text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0">→</span>
                <span className="text-slate-700 dark:text-slate-300">{bullet}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Myšlení</h4>
          <div className="space-y-3">
            {persona.mindset.bullets.map((bullet, i) => (
              <div key={i} className="flex gap-3 text-sm">
                <span className="text-purple-600 dark:text-purple-400 mt-0.5 shrink-0">•</span>
                <span className="text-slate-700 dark:text-slate-300">{bullet}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Micro Moments */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/20 border border-indigo-200/40 dark:border-indigo-900/30 rounded-2xl p-6">
        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Klíčové momenty</h4>
        <ul className="space-y-3">
          {persona.microMoments.map((moment, i) => (
            <li key={i} className="text-sm text-slate-700 dark:text-slate-300">
              {moment}
            </li>
          ))}
        </ul>
      </div>

      {/* Implications - Do's & Don'ts */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-green-50 dark:bg-green-950/20 border border-green-200/60 dark:border-green-900/30 rounded-2xl p-6">
          <h4 className="text-sm font-bold text-green-900 dark:text-green-300 uppercase tracking-widest mb-4">✓ Dělej</h4>
          <ul className="space-y-2">
            {persona.implications.doBullets.map((bullet, i) => (
              <li key={i} className="text-sm text-green-900 dark:text-green-200 flex gap-2">
                <span className="shrink-0">✓</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/30 rounded-2xl p-6">
          <h4 className="text-sm font-bold text-rose-900 dark:text-rose-300 uppercase tracking-widest mb-4">✗ Nedělej</h4>
          <ul className="space-y-2">
            {persona.implications.dontBullets.map((bullet, i) => (
              <li key={i} className="text-sm text-rose-900 dark:text-rose-200 flex gap-2">
                <span className="shrink-0">✗</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Timing */}
      <div>
        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Časové momenty</h4>
        <div className="grid md:grid-cols-2 gap-4">
          {persona.timing.map((timing, i) => (
            <div key={i} className="bg-slate-50 dark:bg-slate-950/40 border border-slate-200/60 dark:border-slate-800/60 rounded-xl p-4">
              <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-2">{timing.moment}</p>
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">{timing.target}</p>
              <p className="text-sm text-slate-700 dark:text-slate-300">{timing.goal}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Notes Section */}
      <div className="border-t border-slate-200/60 dark:border-slate-800/60 pt-8">
        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Poznámky týmu</h4>
        
        {/* Add Note Form */}
        <div className="bg-slate-50 dark:bg-slate-950/40 border border-slate-200/60 dark:border-slate-800/60 rounded-xl p-4 mb-4">
          <div className="space-y-3">
            <textarea
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              placeholder="Přidat poznámku..."
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              rows={3}
            />
            <div className="flex gap-3">
              <input
                type="text"
                value={noteAuthor}
                onChange={(e) => setNoteAuthor(e.target.value)}
                placeholder="Autor"
                className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <select
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value as StickyNote['color'])}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {Object.keys(noteColors).map(color => (
                  <option key={color} value={color}>{color}</option>
                ))}
              </select>
              <button
                onClick={handleAddNote}
                className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 py-2 text-sm font-semibold flex items-center gap-2 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Přidat
              </button>
            </div>
          </div>
        </div>

        {/* Notes List */}
        <div className="space-y-3">
          {notes.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 italic">Žádné poznámky zatím...</p>
          ) : (
            notes.map(note => (
              <div
                key={note.id}
                className={`${noteColors[note.color]} border rounded-xl p-4 relative group`}
              >
                <div className="flex justify-between items-start gap-3">
                  <div className="flex-1">
                    <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">
                      {note.author}
                    </p>
                    <p className="text-sm text-slate-700 dark:text-slate-300">{note.text}</p>
                  </div>
                  <button
                    onClick={() => onDeleteNote(note.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
