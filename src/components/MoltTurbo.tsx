import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Cpu, 
  Database, 
  Network, 
  Terminal as TerminalIcon, 
  Play, 
  RotateCcw, 
  FileJson,
  Eye,
  Activity,
  Box
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function MoltTurbo() {
  const [command, setCommand] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [thinkingSteps, setThinkingSteps] = useState<string[]>([]);
  const [jsonOutput, setJsonOutput] = useState<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [thinkingSteps]);

  const simulateThinking = async (input: string) => {
    setIsThinking(true);
    setThinkingSteps([]);
    setJsonOutput(null);

    const steps = [
      "Initializing GLM-5-Turbo...",
      "Parsing: " + input,
      "Loading swarm context...",
      "Calling: molt-ledger",
      "Calling: zebrafishtwin",
      "Thinking: Risk threshold OK.",
      "Drafting rebalance proposal...",
      "Finalizing software card...",
      "Emitting ÆL.net lesson..."
    ];

    for (const step of steps) {
      await new Promise(r => setTimeout(r, 600 + Math.random() * 400));
      setThinkingSteps(prev => [...prev, step]);
    }

    setJsonOutput({
      status: "success",
      model: "glm-5-turbo-v1",
      action: "rebalance_draft",
      confidence: 0.94
    });
    
    setIsThinking(false);
  };

  const handleExecute = () => {
    if (!command.trim()) return;
    simulateThinking(command);
  };

  return (
    <div className="space-y-4 pb-10">
      <header className="flex items-center gap-3">
        <div className="w-8 h-8 bg-orange-500/20 border border-orange-500/40 rounded-lg flex items-center justify-center">
          <Zap className="text-orange-500 w-4 h-4" />
        </div>
        <div>
          <h2 className="text-sm font-bold tracking-tighter uppercase italic">Molt.Turbo</h2>
          <p className="text-[7px] text-orange-500/80 font-mono tracking-widest uppercase">Agentic Core Live</p>
        </div>
      </header>

      <div className="glass-panel p-3 border border-[#333] rounded-xl bg-black/40 space-y-3">
        <div className="space-y-1">
          <label className="text-[8px] uppercase tracking-widest text-gray-500 font-bold">Command</label>
          <div className="relative">
            <span className="absolute left-2 top-2 text-orange-500 font-mono text-[10px]">🦬_&gt;</span>
            <input
              type="text"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleExecute()}
              placeholder="instruction..."
              className="w-full bg-black/60 border border-[#444] rounded-lg p-2 pl-8 text-[10px] font-mono focus:border-orange-500/50 outline-none transition-all"
            />
          </div>
        </div>

        <button
          onClick={handleExecute}
          disabled={isThinking || !command}
          className="w-full py-2 bg-orange-500 disabled:opacity-50 text-black font-bold rounded-lg flex items-center justify-center gap-2 uppercase text-[9px] tracking-widest"
        >
          <Play size={10} fill="currentColor" />
          Execute
        </button>
      </div>

      <div className="glass-panel border border-[#333] rounded-xl flex flex-col h-48 relative overflow-hidden bg-black/40">
        <div className="p-2 border-b border-[#333] bg-black/40 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Eye size={10} className="text-orange-500" />
            <span className="text-[8px] font-bold uppercase tracking-widest">Thinking Stream</span>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-3 font-mono text-[9px] space-y-2"
        >
          {thinkingSteps.length === 0 && !isThinking && (
            <div className="h-full flex flex-col items-center justify-center text-gray-700 space-y-2">
              <Box size={24} strokeWidth={1} />
              <p className="text-[7px] uppercase tracking-[0.2em]">Awaiting</p>
            </div>
          )}
          
          <AnimatePresence>
            {thinkingSteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                className={cn(
                  "p-1.5 rounded border",
                  step.includes("Calling") 
                    ? "bg-blue-500/5 border-blue-500/20 text-blue-400" 
                    : "bg-white/5 border-white/10 text-gray-400"
                )}
              >
                {step}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {jsonOutput && (
          <div className="p-2 border-t border-[#333] bg-black/60">
            <div className="flex items-center gap-1.5 mb-1">
              <FileJson size={8} className="text-emerald-500" />
              <span className="text-[7px] font-bold uppercase tracking-widest text-emerald-500">Output</span>
            </div>
            <pre className="text-[8px] text-emerald-500/80 font-mono truncate">
              {JSON.stringify(jsonOutput)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

function StatusItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[10px] text-gray-500 font-mono">{label}</span>
      <span className="text-[10px] text-white font-mono font-bold">{value}</span>
    </div>
  );
}

function MyceliumLines() {
  return (
    <svg className="w-full h-full opacity-30" viewBox="0 0 800 500">
      <path
        d="M100,100 Q200,50 300,150 T500,100 T700,200"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        className="text-orange-500/20"
      />
      <path
        d="M50,400 Q150,350 250,450 T450,400 T650,480"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        className="text-orange-500/20"
      />
      <circle cx="300" cy="150" r="2" className="fill-orange-500/40 animate-pulse" />
      <circle cx="500" cy="100" r="2" className="fill-orange-500/40 animate-pulse" />
      <circle cx="250" cy="450" r="2" className="fill-orange-500/40 animate-pulse" />
    </svg>
  );
}
