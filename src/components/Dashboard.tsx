import { motion } from 'motion/react';
import { 
  Cpu, 
  Zap, 
  Shield, 
  Database, 
  ArrowRight,
  BarChart3
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { Module, UserProgress } from '../types';
import { cn } from '../lib/utils';

interface DashboardProps {
  progress: UserProgress;
  modules: Module[];
  onNavigate: (id: any) => void;
}

export default function Dashboard({ progress, modules, onNavigate }: DashboardProps) {
  const completionRate = (progress.completedModules.length / modules.length) * 100;
  
  const chartData = modules.map(m => ({
    name: m.title.split(' ')[0],
    completed: progress.completedModules.includes(m.id) ? 100 : 0
  }));

  return (
    <div className="space-y-4">
      <header className="text-center">
        <h2 className="text-xl font-bold tracking-tighter uppercase italic text-[#00ff41]">Architect Core</h2>
        <p className="text-[9px] text-gray-500 font-mono uppercase tracking-widest">Sovereign Sync Status</p>
      </header>

      {/* Compact Stats */}
      <div className="grid grid-cols-2 gap-2">
        <StatCard 
          icon={<Cpu size={12} className="text-blue-400" />} 
          label="Neural" 
          value={`${Math.round(completionRate)}%`} 
        />
        <StatCard 
          icon={<Shield size={12} className="text-[#00ff41]" />} 
          label="Security" 
          value="L5" 
        />
      </div>

      {/* Progress Chart (Mini) */}
      <div className="glass-panel rounded-xl p-3 border border-[#333] bg-black/40">
        <div className="h-24 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <Bar dataKey="completed" radius={[2, 2, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.completed === 100 ? '#00ff41' : '#222'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Actions (Mini) */}
      <div className="space-y-1.5">
        {modules.map(module => {
          const isCompleted = progress.completedModules.includes(module.id);
          return (
            <button
              key={module.id}
              onClick={() => onNavigate(module.id)}
              className={cn(
                "w-full flex items-center justify-between p-2 rounded-lg border text-left transition-all",
                isCompleted 
                  ? "bg-black/40 border-[#222] opacity-40" 
                  : "bg-[#00ff41]/5 border-[#00ff41]/20 hover:bg-[#00ff41]/10"
              )}
            >
              <span className="text-[10px] font-bold truncate pr-2">{module.title}</span>
              <ArrowRight size={10} className={cn(isCompleted ? "text-gray-700" : "text-[#00ff41]")} />
            </button>
          );
        })}
      </div>
      
      <button 
        onClick={() => onNavigate('exam')}
        disabled={progress.completedModules.length < modules.length}
        className={cn(
          "w-full py-2.5 rounded-lg font-bold text-[10px] uppercase tracking-widest transition-all",
          progress.completedModules.length === modules.length
            ? "bg-[#00ff41] text-black shadow-[0_0_15px_rgba(0,255,65,0.3)]"
            : "bg-gray-900 text-gray-600 cursor-not-allowed"
        )}
      >
        Initiate Exam
      </button>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="glass-panel rounded-lg p-2 border border-[#333] bg-black/40 flex flex-col items-center justify-center">
      <div className="mb-1">{icon}</div>
      <p className="text-[8px] uppercase tracking-widest text-gray-500 font-bold">{label}</p>
      <span className="text-xs font-bold tracking-tighter">{value}</span>
    </div>
  );
}
