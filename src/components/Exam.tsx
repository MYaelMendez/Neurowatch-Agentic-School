import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  AlertCircle, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  RotateCcw,
  ChevronLeft
} from 'lucide-react';
import { Module } from '../types';
import { cn } from '../lib/utils';

interface ExamProps {
  modules: Module[];
  onComplete: (score: number) => void;
  onBack: () => void;
}

export default function Exam({ modules, onComplete, onBack }: ExamProps) {
  const allQuestions = modules.flatMap(m => m.questions);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isFinished, setIsFinished] = useState(false);

  const handleSelect = (optionIdx: number) => {
    setAnswers(prev => ({ ...prev, [currentIdx]: optionIdx }));
  };

  const handleNext = () => {
    if (currentIdx < allQuestions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setIsFinished(true);
      const correctCount = allQuestions.reduce((acc, q, idx) => {
        return acc + (answers[idx] === q.correctAnswer ? 1 : 0);
      }, 0);
      const finalScore = Math.round((correctCount / allQuestions.length) * 100);
      onComplete(finalScore);
    }
  };

  const score = allQuestions.reduce((acc, q, idx) => {
    return acc + (answers[idx] === q.correctAnswer ? 1 : 0);
  }, 0);
  const percentage = Math.round((score / allQuestions.length) * 100);

  if (isFinished) {
    return (
      <div className="text-center space-y-6 py-4">
        <div className="relative inline-block">
          <div className={cn(
            "w-20 h-20 rounded-full flex items-center justify-center border-2",
            percentage >= 70 ? "border-[#00ff41] text-[#00ff41]" : "border-red-500 text-red-500"
          )}>
            <span className="text-2xl font-bold">{percentage}%</span>
          </div>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-bold tracking-tighter uppercase">
            {percentage >= 70 ? 'Authorized' : 'Denied'}
          </h2>
          <p className="text-[10px] text-gray-500 leading-tight">
            {percentage >= 70 
              ? 'Mastery confirmed. Architect status granted.' 
              : 'Knowledge base insufficient. Re-sync required.'}
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <button
            onClick={() => {
              setIsFinished(false);
              setCurrentIdx(0);
              setAnswers({});
            }}
            className="w-full py-2 rounded-lg border border-[#333] text-[10px] uppercase font-bold"
          >
            Retry Exam
          </button>
          <button
            onClick={onBack}
            className="w-full py-2 rounded-lg bg-[#00ff41] text-black text-[10px] font-bold uppercase"
          >
            Dashboard
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = allQuestions[currentIdx];

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between">
        <button onClick={onBack} className="text-gray-500 hover:text-white flex items-center gap-1 text-[9px] uppercase font-bold">
          <ChevronLeft size={10} />
          Abort
        </button>
        <div className="text-[8px] font-mono text-[#00ff41] bg-[#00ff41]/10 px-2 py-0.5 rounded-full border border-[#00ff41]/20">
          Q {currentIdx + 1} / {allQuestions.length}
        </div>
      </header>

      <div className="glass-panel rounded-xl border border-[#333] overflow-hidden bg-black/40">
        <div className="h-0.5 bg-gray-800">
          <motion.div 
            className="h-full bg-[#00ff41]" 
            initial={{ width: 0 }}
            animate={{ width: `${((currentIdx + 1) / allQuestions.length) * 100}%` }}
          />
        </div>
        
        <div className="p-4 space-y-4">
          <h3 className="text-sm font-bold leading-tight">{currentQuestion.text}</h3>

          <div className="space-y-2">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                className={cn(
                  "w-full p-2.5 rounded-lg border text-left transition-all flex items-center justify-between group",
                  answers[currentIdx] === idx 
                    ? "bg-[#00ff41]/10 border-[#00ff41] text-[#00ff41]" 
                    : "bg-black/20 border-[#222] hover:border-gray-600"
                )}
              >
                <span className="text-[10px] leading-tight pr-2">{option}</span>
                <div className={cn(
                  "w-3 h-3 rounded-full border flex items-center justify-center shrink-0",
                  answers[currentIdx] === idx ? "border-[#00ff41] bg-[#00ff41]" : "border-[#333]"
                )}>
                  {answers[currentIdx] === idx && <CheckCircle2 size={8} className="text-black" />}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={handleNext}
        disabled={answers[currentIdx] === undefined}
        className={cn(
          "w-full py-3 rounded-lg font-bold text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2",
          answers[currentIdx] !== undefined
            ? "bg-[#00ff41] text-black shadow-[0_0_15px_rgba(0,255,65,0.3)]"
            : "bg-gray-900 text-gray-600 cursor-not-allowed"
        )}
      >
        {currentIdx === allQuestions.length - 1 ? 'Finalize' : 'Next'}
        <ArrowRight size={12} />
      </button>
    </div>
  );
}
