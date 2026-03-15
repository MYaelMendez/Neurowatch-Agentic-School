import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Cpu, Network, ChevronRight, X, Activity, BookOpen, Shield, Award, MessageSquare } from 'lucide-react';
import NeuralMesh from './components/NeuralMesh';
import NeuroWatch from './components/NeuroWatch';
import { MODULES } from './constants';
import { cn } from './lib/utils';
import Markdown from 'react-markdown';

type View = 'watch' | 'oracle';

export default function App() {
  const [view, setView] = useState<View>(() => {
    const saved = localStorage.getItem('oracle_view');
    return (saved as View) || 'watch';
  });

  const [oracleState, setOracleState] = useState({
    activeLayer: 0,
    orbActive: false
  });

  useEffect(() => {
    localStorage.setItem('oracle_view', view);
  }, [view]);

  const handleGlobalCommand = (base: string, args: string[]) => {
    if (base === 'home' || base === 'back' || base === 'exit' || base === 'watch') {
      setView('watch');
    } else if (base === 'oracle' || base === 'orb' || base === 'dashboard') {
      setView('oracle');
      setOracleState(prev => ({ ...prev, orbActive: true }));
    } else if (base === 'close') {
      setOracleState(prev => ({ ...prev, orbActive: false }));
    } else if (base === 'layer' || base === 'l') {
      const num = parseInt(args[0]);
      if (!isNaN(num) && num > 0 && num <= 10) {
        setView('oracle');
        setOracleState({ activeLayer: num - 1, orbActive: true });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#020202] text-white font-mono selection:bg-emerald-500/30 flex items-center justify-center">
      <NeuroWatch 
        onEnterDashboard={() => setView('oracle')}
        onCommand={handleGlobalCommand}
      >
        {view === 'oracle' && (
          <Oracle 
            key="oracle" 
            onBack={() => setView('watch')} 
            state={oracleState}
            setState={setOracleState}
          />
        )}
      </NeuroWatch>
    </div>
  );
}

interface OracleProps {
  onBack: () => void;
  state: { activeLayer: number; orbActive: boolean };
  setState: React.Dispatch<React.SetStateAction<{ activeLayer: number; orbActive: boolean }>>;
}

function Oracle({ onBack, state, setState }: OracleProps) {
  const [swarmLogs, setSwarmLogs] = useState<string[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const events = [
        "MCP Node 0x7F sync",
        "Swarm consensus 402",
        "Gaze intensity peak",
        "Neural mesh re-balance",
        "Layer 4 buffer clear",
        "Agentic loop 0x22",
        "Context window 200K",
        "Molt signal 98%",
        "Oracle dreaming...",
        "MCP Flattener active"
      ];
      const randomEvent = events[Math.floor(Math.random() * events.length)];
      setSwarmLogs(prev => [randomEvent, ...prev].slice(0, 10));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const layers = [
    { id: 'agentic_arch', name: "MCP CORE", icon: <Cpu size={12} /> },
    { id: 'tool_mcp', name: "RAG FLUX", icon: <Network size={12} /> },
    { id: 'claude_code', name: "SWARM SYNC", icon: <Zap size={12} /> },
    { id: 'prompt_eng', name: "NEURAL BRIDGE", icon: <MessageSquare size={12} /> },
    { id: 'context_rel', name: "GAZE SENSOR", icon: <Shield size={12} /> },
    { id: 'meta_6', name: "TEMPORAL", icon: <Activity size={12} /> },
    { id: 'meta_7', name: "LATENT", icon: <BookOpen size={12} /> },
    { id: 'meta_8', name: "FLATTENER", icon: <Award size={12} /> },
    { id: 'meta_9', name: "SEED", icon: <Zap size={12} /> },
    { id: 'meta_10', name: "VOID", icon: <Activity size={12} /> }
  ];

  const currentModule = MODULES.find(m => m.id === layers[state.activeLayer].id);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 overflow-hidden bg-[#020202] flex flex-col"
    >
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <NeuralMesh onClick={() => setState(prev => ({ ...prev, orbActive: true }))} />
      </div>

      {/* Compact Top Bar */}
      <div className="p-2 border-b border-emerald-500/20 flex justify-between items-center bg-black/60 backdrop-blur-md z-40">
        <button 
          onClick={onBack}
          className="w-6 h-6 rounded bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 hover:bg-emerald-500/20 transition-all"
        >
          <ChevronRight size={12} className="rotate-180" />
        </button>
        <div className="text-[7px] font-black text-emerald-400 tracking-widest uppercase">
          ORACLE v2.5
        </div>
        <div className="w-6" />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative overflow-hidden flex flex-col">
        {/* Swarm Feed (Compact) */}
        <div className="p-3 flex-1 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#020202] z-10 pointer-events-none" />
          <div className="space-y-1">
            {swarmLogs.map((log, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1 - i * 0.15, x: 0 }}
                className="text-[7px] font-mono text-emerald-500/60 flex items-center gap-1.5"
              >
                <span className="text-emerald-500/20">[{new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit' })}]</span>
                <span className="truncate">{log}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Info Bar (Replaces Command Bar) */}
        <div className="p-2 bg-black/90 border-t border-emerald-500/20 z-40 text-center">
          <div className="text-[6px] text-emerald-500/40 tracking-[0.3em] uppercase font-black">
            Use Watch Command Line for Neural Control
          </div>
        </div>
      </div>

      {/* Oracle Modal (Full Watch Face) */}
      <AnimatePresence>
        {state.orbActive && (
          <div className="absolute inset-0 flex items-center justify-center z-50">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setState(prev => ({ ...prev, orbActive: false }))}
              className="absolute inset-0 bg-black/95 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full h-full flex flex-col overflow-hidden relative z-10"
            >
              <div className="border-b border-emerald-500/20 p-3 flex justify-between items-center bg-emerald-950/10">
                <div className="flex items-center gap-2">
                  <Cpu size={10} className="text-emerald-400" />
                  <h3 className="text-emerald-400 font-black tracking-widest text-[8px] uppercase">
                    Layers
                  </h3>
                </div>
                <button 
                  onClick={() => setState(prev => ({ ...prev, orbActive: false }))}
                  className="w-6 h-6 rounded hover:bg-white/5 flex items-center justify-center text-emerald-500/50 hover:text-emerald-400 transition-all"
                >
                  <X size={14} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-2 space-y-1.5 custom-scrollbar">
                {layers.map((layer, i) => (
                  <div key={i} className="space-y-1.5">
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.02 }}
                      onClick={() => setState(prev => ({ ...prev, activeLayer: i }))}
                      className={cn(
                        "p-2 border rounded-lg cursor-pointer transition-all duration-300 relative overflow-hidden",
                        state.activeLayer === i 
                          ? "border-emerald-400 bg-emerald-500/10" 
                          : "border-emerald-900/20 bg-transparent opacity-40"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-4 h-4 rounded flex items-center justify-center",
                          state.activeLayer === i ? "text-emerald-400" : "text-emerald-700"
                        )}>
                          {layer.icon}
                        </div>
                        <div>
                          <div className="text-[6px] text-emerald-500/40 font-black tracking-widest uppercase">L{i + 1}</div>
                          <div className={cn(
                            "font-bold tracking-tight text-[9px] transition-colors uppercase",
                            state.activeLayer === i ? "text-emerald-300" : "text-emerald-600"
                          )}>
                            {layer.name}
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    {state.activeLayer === i && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-lg overflow-hidden"
                      >
                        <div className="prose prose-invert prose-emerald max-w-none text-[8px] leading-relaxed">
                          {currentModule ? (
                            <div className="markdown-body">
                              <Markdown>{currentModule.content}</Markdown>
                            </div>
                          ) : (
                            <p className="italic text-emerald-500/40">Processing meta-data...</p>
                          )}
                        </div>
                        
                        {currentModule && (
                          <div className="mt-3 pt-3 border-t border-emerald-500/10 space-y-3">
                            {currentModule.questions.map((q, qi) => (
                              <div key={qi} className="space-y-1.5">
                                <p className="font-bold text-emerald-300 text-[8px]">{q.text}</p>
                                <div className="grid gap-1">
                                  {q.options.map((opt, oi) => (
                                    <button key={oi} className="p-1.5 border border-emerald-500/10 rounded text-left text-[7px] text-emerald-500/60 hover:border-emerald-500/40 transition-all">
                                      {opt}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>

              <div className="p-2 border-t border-emerald-500/10 text-[6px] text-center text-emerald-600/40 tracking-[0.2em] bg-[#020202] uppercase font-black">
                Neural Swarm Active
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

