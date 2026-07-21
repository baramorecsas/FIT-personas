import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw } from 'lucide-react';
import { personas as initialPersonas } from './data/personas';
import { Persona, StickyNote } from './types';
import PersonaDetailCard from './components/PersonaDetailCard';
import PersonaAvatar from './components/PersonaAvatar';

const defaultNotes: StickyNote[] = [
  {
    id: 'note-1',
    personaId: 'petr',
    text: 'Pro Petra navrhnout zjednodušené nastavení trvalého příkazu přímo ve FIT doporučení hned po výplatě.',
    author: 'Andrej (UX Lead)',
    createdAt: '2026-07-14T10:30:00.000Z',
    color: 'yellow'
  }
];

export default function App() {
  const personas = initialPersonas;

  const [notes, setNotes] = useState<StickyNote[]>(() => {
    const saved = localStorage.getItem('user_persona_notes');
    return saved ? JSON.parse(saved) : defaultNotes;
  });

  const [selectedPersonaId, setSelectedPersonaId] = useState<string>('petr');
  const [isResetting, setIsResetting] = useState(false);

  useEffect(() => {
    localStorage.setItem('user_persona_notes', JSON.stringify(notes));
  }, [notes]);

  const activePersona = personas.find(p => p.id === selectedPersonaId) || personas[0];

  const handleAddNote = (text: string, color: StickyNote['color'], author: string) => {
    const newNote: StickyNote = {
      id: `note-${Date.now()}`,
      personaId: selectedPersonaId,
      text,
      author,
      createdAt: new Date().toISOString(),
      color
    };
    setNotes(prev => [newNote, ...prev]);
  };

  const handleDeleteNote = (noteId: string) => {
    setNotes(prev => prev.filter(n => n.id !== noteId));
  };

  const handleResetWorkspace = () => {
    if (window.confirm('Naozaj chcete obnoviť predvolené nastavenia? Všetky vaše pridané poznámky budú vymazané.')) {
      setIsResetting(true);
      setTimeout(() => {
        setNotes(defaultNotes);
        setSelectedPersonaId('petr');
        setIsResetting(false);
      }, 500);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-300">
      
      {/* Ambient Grid Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-60" />
      <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-indigo-50/40 via-transparent to-transparent dark:from-indigo-950/5 pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 flex flex-col relative z-10">
        
        {/* PREMIUM BENTO NAVIGATION BAR */}
        <nav className="h-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between px-6 mb-6 shadow-xs shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-sm shadow-indigo-200 dark:shadow-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5.5 w-5.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-extrabold tracking-tight text-slate-800 dark:text-white uppercase">
                FIT Personas
              </h1>
              <p className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider hidden sm:block">
                Interaktivní UX výzkumný dokument
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">PROJEKT: FINTECH HUB 2026</span>
              <div className="h-4 w-px bg-slate-200 dark:bg-slate-800"></div>
            </div>
            <span className="text-[10px] font-extrabold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 px-3 py-1.5 rounded-full border border-indigo-100/30">
              {personas.length} OSÔB
            </span>
          </div>
        </nav>

        {/* DESCRIPTIVE HEADER & UTILITIES */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 bg-white/40 dark:bg-slate-900/20 p-5 rounded-3xl border border-slate-200/40 dark:border-slate-800/40">
          <div>
            <h2 className="font-display font-extrabold text-xl text-slate-900 dark:text-white tracking-tight">
              Přehled cílových skupin
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-3xl">
              Tento repozitář spojuje zjištění z UX výzkumu do interaktivních karet person, srovnávací matice a Figma exportů. Pomáhá vývojářům a designérům držet focus na potřeby reálných lidí.
            </p>
          </div>

          <div className="flex items-center gap-3 self-end md:self-center shrink-0">
            <button
              onClick={handleResetWorkspace}
              disabled={isResetting}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-950 flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer disabled:opacity-50"
              title="Obnovit výchozí data a smazat poznámky"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isResetting ? 'animate-spin' : ''}`} />
              <span>Reset workspace</span>
            </button>
          </div>
        </header>

        {/* MAIN WORKSPACE */}
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key="cards-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Bento Selector Grid */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {personas.map((p) => {
                  const isSelected = p.id === selectedPersonaId;
                  const colors = p.colors;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPersonaId(p.id)}
                      className={`p-4 rounded-3xl text-left border relative transition-all duration-300 flex flex-col justify-between h-24 cursor-pointer group overflow-hidden ${
                        isSelected 
                          ? `bg-white dark:bg-slate-900 ${colors.border} shadow-sm ring-2 ring-indigo-500/20` 
                          : 'bg-white dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/60 hover:bg-white dark:hover:bg-slate-900 hover:shadow-2xs'
                      }`}
                    >
                      <div className={`absolute top-0 right-0 w-12 h-12 bg-gradient-to-br ${colors.gradient} opacity-5 group-hover:opacity-15 rounded-bl-[40px] pointer-events-none transition-opacity duration-300`} />
                      
                      <div className="flex items-center gap-3 relative z-10">
                        <PersonaAvatar id={p.avatarId} size={36} className="shrink-0 group-hover:scale-105 transition-transform duration-300" />
                        <div className="min-w-0">
                          <p className="font-display font-black text-xs text-slate-800 dark:text-white truncate">
                            {p.name.split(' ')[0]}
                          </p>
                          <span className="text-[8px] font-mono font-bold text-slate-400 uppercase tracking-widest truncate block mt-0.5">
                            {p.archetype.split(' ')[0]}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100/40 dark:border-slate-800/40 relative z-10 w-full">
                        <span className="text-[9px] font-mono text-slate-400 font-semibold truncate max-w-[80%]">
                          {p.role.split(' ')[0]} {p.role.split(' ')[1] || ''}
                        </span>
                        {isSelected ? (
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
                        ) : (
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 group-hover:bg-indigo-300 transition-colors" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Single Selected Persona Detailed Viewer Workspace */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-xs relative">
                
                {/* Top Bar for Detailed View */}
                <div className="flex justify-between items-center pb-5 mb-6 border-b border-slate-100 dark:border-slate-800/80">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">
                      Aktivní pohled: {activePersona.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                    <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                      Ověřený profil
                    </span>
                  </div>
                </div>

                <PersonaDetailCard
                  persona={activePersona}
                  notes={notes.filter(n => n.personaId === selectedPersonaId)}
                  onAddNote={handleAddNote}
                  onDeleteNote={handleDeleteNote}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </main>

        {/* FOOTER */}
        <footer className="mt-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 h-14 flex flex-col sm:flex-row items-center px-6 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest justify-between shrink-0 gap-2 sm:gap-0 py-3 sm:py-0">
          <div>INTERNAL UX DESIGN DOCUMENT / DO NOT REDISTRIBUTE</div>
          <div className="flex items-center gap-6">
            <span>VERZE 1.0.0</span>
            <span className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div> 
              LIVE EDIT
            </span>
          </div>
        </footer>

      </div>
    </div>
  );
}
