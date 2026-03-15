import ReactMarkdown from 'react-markdown';
import { CheckCircle2, BookOpen, ChevronRight, Play } from 'lucide-react';
import { Module } from '../types';
import { cn } from '../lib/utils';

interface ModuleContentProps {
  module: Module;
  onComplete: () => void;
  isCompleted: boolean;
}

export default function ModuleContent({ module, onComplete, isCompleted }: ModuleContentProps) {
  return (
    <div className="space-y-4 pb-10">
      <header className="space-y-1 text-center">
        <div className="flex items-center justify-center gap-2 text-[#00ff41] text-[8px] font-mono">
          <BookOpen size={10} />
          <span>SYNCING: {module.id.toUpperCase()}</span>
        </div>
        <h2 className="text-lg font-bold tracking-tighter leading-tight">{module.title}</h2>
        <p className="text-gray-500 text-[10px] leading-tight">{module.description}</p>
      </header>

      <div className="glass-panel rounded-xl p-3 border border-[#333] bg-black/40 prose prose-invert max-w-none">
        <div className="markdown-body text-[11px] leading-relaxed text-gray-300">
          <ReactMarkdown>{module.content}</ReactMarkdown>
        </div>
      </div>

      <button
        onClick={onComplete}
        disabled={isCompleted}
        className={cn(
          "w-full py-2.5 rounded-lg font-bold text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2",
          isCompleted
            ? "bg-gray-900 text-gray-600 cursor-not-allowed border border-[#222]"
            : "bg-[#00ff41] text-black shadow-[0_0_15px_rgba(0,255,65,0.3)]"
        )}
      >
        {isCompleted ? (
          <>
            <CheckCircle2 size={12} />
            SYNCED
          </>
        ) : (
          "COMPLETE & SYNC"
        )}
      </button>

      <div className="glass-panel rounded-xl p-3 border border-[#333] bg-black/20">
        <h3 className="text-[8px] font-bold uppercase tracking-widest text-gray-500 mb-2">Objectives</h3>
        <ul className="space-y-1.5">
          {['Architecture Patterns', 'Implementation Logic', 'Security Protocols'].map((obj, i) => (
            <li key={i} className="flex items-center gap-2 text-[9px] text-gray-400">
              <div className="w-1 h-1 rounded-full bg-[#00ff41]" />
              {obj}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
