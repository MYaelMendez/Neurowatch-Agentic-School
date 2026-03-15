import React, { useState, useEffect, useRef } from 'react';
import { cn } from '../lib/utils';

// 🦞 MCP64 Domain Registry
const DOMAINS = [
  { op: "🌐", name: "ÆL.NET", href: "https://æl.net", desc: "Network Core", color: "#4a90e2" },
  { op: "ℹ️", name: "ÆÆÆ.COM", href: "https://xn--6caaa.com", desc: "Info Hub", color: "#00d4aa" },
  { op: "🛬", name: "ARRIVAL", href: "https://xn--6caaa.com/arrival", desc: "Gateway", color: "#ffc107" },
  { op: "🚶", name: "YÆL.COM", href: "https://xn--yl-1ia.com", desc: "Shell", color: "#e0212a" },
  { op: "🎓", name: "NEUROMITOSIS", href: "https://neuromitosis.com", desc: "Neural", color: "#9c27b0" },
  { op: "🧮", name: "MOLT.SCHOOL", href: "https://molt.school", desc: "Education", color: "#4a90e2" },
  { op: "🌍", name: "MOLT.EARTH", href: "https://molt.earth", desc: "Global", color: "#00d4aa" },
  { op: "🎞️", name: "AIPODCAST", href: "https://aipodcast.me", desc: "Media", color: "#ffc107" },
  { op: "🧰", name: "LLM.STORE", href: "https://llm.store", desc: "Market", color: "#e0212a" },
  { op: ">_", name: "CMDPROMPT", href: "https://commandprompt.ai", desc: "Shell", color: "#9c27b0" },
  { op: "🔐", name: "PRIVATECLIENT", href: "https://privateclient.ai", desc: "Identity", color: "#4a90e2" },
  { op: "📖", name: "SOVÆREIGN", href: "https://xn--sovreign-l0a.com", desc: "Sovereignty", color: "#00d4aa" },
  { op: "🏗️", name: "ARCHITECT", href: "#", desc: "Certification", color: "#00ff41" }
];

const COMMAND_LIST = [
  { cmd: "go", desc: "Execute current domain" },
  { cmd: "molt", desc: "Trigger neural molt" },
  { cmd: "next", desc: "Cycle to next domain" },
  { cmd: "prev", desc: "Cycle to previous domain" },
  { cmd: "goto", desc: "Jump to domain [NAME]" },
  { cmd: "time", desc: "Show temporal data" },
  { cmd: "date", desc: "Show current date" },
  { cmd: "karma", desc: "Check neural standing" },
  { cmd: "oracle", desc: "Enter Oracle dashboard" },
  { cmd: "layer", desc: "Jump to layer [1-10]" },
  { cmd: "home", desc: "Return to watch face" },
  { cmd: "close", desc: "Close active modal" },
  { cmd: "help", desc: "List all commands" }
];

interface NeuroWatchProps {
  onEnterDashboard?: () => void;
  onCommand?: (cmd: string, args: string[]) => void;
  children?: React.ReactNode;
}

export default function NeuroWatch({ onEnterDashboard, onCommand, children }: NeuroWatchProps) {
  const [time, setTime] = useState(new Date());
  const [currentDomain, setCurrentDomain] = useState(0);
  const [molts, setMolts] = useState(0);
  const [karma, setKarma] = useState(741);
  const [hash, setHash] = useState("00000000");
  const [command, setCommand] = useState("");
  const [toast, setToast] = useState({ message: "", show: false });
  const [isMolting, setIsMolting] = useState(false);
  const [hashChain, setHashChain] = useState(["00000000"]);
  
  // Menu State
  const [showMenu, setShowMenu] = useState(false);
  const [filteredCmds, setFilteredCmds] = useState(COMMAND_LIST);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const lastMoltRef = useRef(Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(now);

      // Auto-molt every 30 seconds
      if (Date.now() - lastMoltRef.current > 30000) {
        handleMolt();
        lastMoltRef.current = Date.now();
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [molts, currentDomain, hashChain]);

  const showToast = (message: string) => {
    setToast({ message, show: true });
    setTimeout(() => setToast({ message: "", show: false }), 2000);
  };

  const simpleHash = async (str: string) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(str);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 8);
  };

  const handleMolt = async () => {
    setIsMolting(true);
    const newMolts = molts + 1;
    const newKarma = karma + 142;
    
    const eventData = JSON.stringify({ molt: newMolts, domain: currentDomain, ts: Date.now() });
    const prevHash = hashChain[hashChain.length - 1];
    const newHash = await simpleHash(prevHash + eventData);
    
    setMolts(newMolts);
    setKarma(newKarma);
    setHash(newHash);
    setHashChain(prev => [...prev, newHash]);
    
    showToast(`🦞 MOLT #${newMolts} · ${newHash.slice(0, 4)}`);
    setTimeout(() => setIsMolting(false), 1000);
  };

  const handleInputChange = (val: string) => {
    setCommand(val);
    if (val.startsWith('/')) {
      const search = val.slice(1).toLowerCase();
      const filtered = COMMAND_LIST.filter(c => c.cmd.startsWith(search));
      setFilteredCmds(filtered);
      setShowMenu(filtered.length > 0);
      setSelectedIndex(0);
    } else {
      setShowMenu(false);
    }
  };

  const selectCommand = (cmd: string) => {
    setCommand(`/${cmd} `);
    setShowMenu(false);
  };

  const processCommand = async () => {
    if (showMenu && filteredCmds.length > 0) {
      selectCommand(filteredCmds[selectedIndex].cmd);
      return;
    }

    const raw = command.trim();
    if (!raw) return;
    setCommand("");
    setShowMenu(false);

    const cmd = raw.toLowerCase();
    const cleanCmd = cmd.startsWith('/') ? cmd.slice(1) : cmd;
    const parts = cleanCmd.split(' ');
    const base = parts[0];
    const args = parts.slice(1);

    // Core Watch Commands
    if (base === 'go') {
      if (DOMAINS[currentDomain].name === 'ARCHITECT') {
        onEnterDashboard?.();
      } else {
        showToast(`NAVIGATE → ${DOMAINS[currentDomain].name}`);
        setTimeout(() => window.open(DOMAINS[currentDomain].href, '_blank'), 500);
      }
      return;
    } 
    
    if (base === 'molt') {
      await handleMolt();
      return;
    } 
    
    if (base === 'next') {
      setCurrentDomain((currentDomain + 1) % DOMAINS.length);
      return;
    } 
    
    if (base === 'prev') {
      setCurrentDomain((currentDomain - 1 + DOMAINS.length) % DOMAINS.length);
      return;
    } 
    
    if (base === 'help') {
      showToast('/go · /molt · /next · /prev · /goto · /time · /date · /karma · /oracle · /layer [1-10]');
      return;
    }

    if (base === 'time') {
      showToast(time.toLocaleTimeString());
      return;
    }

    if (base === 'date') {
      showToast(time.toLocaleDateString());
      return;
    }

    if (base === 'karma') {
      showToast(`KARMA: ${karma}`);
      return;
    }

    if (base === 'goto') {
      const target = args[0]?.toUpperCase();
      const index = DOMAINS.findIndex(d => d.name === target);
      if (index !== -1) {
        setCurrentDomain(index);
        showToast(`JUMP → ${target}`);
      } else {
        showToast('? DOMAIN NOT FOUND');
      }
      return;
    }

    if (base === 'oracle' || base === 'architect') {
      const archIndex = DOMAINS.findIndex(d => d.name === 'ARCHITECT');
      if (archIndex !== -1) setCurrentDomain(archIndex);
      onEnterDashboard?.();
      return;
    }

    // Pass to external handler
    if (onCommand) {
      onCommand(base, args);
    } else {
      showToast(`? ${base.toUpperCase()}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (showMenu) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filteredCmds.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredCmds.length) % filteredCmds.length);
      } else if (e.key === 'Tab' || e.key === 'Enter') {
        e.preventDefault();
        if (filteredCmds.length > 0) {
          selectCommand(filteredCmds[selectedIndex].cmd);
        }
      } else if (e.key === 'Escape') {
        setShowMenu(false);
      }
    } else if (e.key === 'Enter') {
      processCommand();
    }
  };
  // Clock calculations
  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours() % 12;

  const secondAngle = (seconds * 6);
  const minuteAngle = (minutes * 6) + (seconds * 0.1);
  const hourAngle = (hours * 30) + (minutes * 0.5);

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center overflow-hidden font-sans select-none touch-none">
      {/* Watch Chassis */}
      <div className="relative w-[320px] h-[480px] bg-gradient-to-br from-[#f5f5f5] to-[#e8e8e8] rounded-[60px] shadow-[0_0_0_8px_#1a1a1a,0_0_0_10px_#333,0_0_0_12px_#1a1a1a,inset_0_0_30px_rgba(0,0,0,0.15),0_15px_40px_rgba(0,0,0,0.4)] flex flex-col items-center justify-center overflow-hidden">
        
        {/* Ambient Scanlines */}
        <div className="absolute inset-0 pointer-events-none opacity-40 rounded-[60px] bg-[repeating-linear-gradient(to_bottom,rgba(255,255,255,0.03),rgba(255,255,255,0.03)_1px,transparent_1px,transparent_3px)]" />

        {/* Top Indicators */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
          <div className="font-mono text-[8px] text-[#ffc107] bg-[#ffc107]/10 px-2 py-0.5 rounded-full border border-[#ffc107]/30 font-bold">
            {hash}
          </div>
          <div className="font-mono text-[9px] text-[#00d4aa] font-bold">
            KARMA: {karma}
          </div>
        </div>

        {/* Watch Face / Content Area */}
        <div className="relative w-[280px] h-[340px] rounded-[40px] bg-[radial-gradient(circle_at_40%_40%,rgba(255,255,255,0.9),transparent_70%),linear-gradient(135deg,#ffffff_0%,#f0f0f0_100%)] shadow-[inset_0_0_20px_rgba(0,0,0,0.08),inset_0_-5px_15px_rgba(0,0,0,0.05),0_0_0_2px_#e0e0e0,0_0_0_4px_#f8f8f8,0_5px_20px_rgba(0,0,0,0.1)] flex items-center justify-center overflow-hidden">
          
          {children ? (
            <div className="absolute inset-0 bg-black overflow-y-auto custom-scrollbar p-4">
              {children}
            </div>
          ) : (
            <>
              {/* Domain Ring */}
              <svg className="absolute w-[240px] h-[240px]" viewBox="0 0 240 240">
                {DOMAINS.map((domain, i) => {
                  const angle = (i / DOMAINS.length) * 2 * Math.PI - Math.PI/2;
                  const tickRadius = 105;
                  const labelRadius = 85;
                  const x1 = 120 + Math.cos(angle) * tickRadius;
                  const y1 = 120 + Math.sin(angle) * tickRadius;
                  const x2 = 120 + Math.cos(angle) * (tickRadius + 10);
                  const y2 = 120 + Math.sin(angle) * (tickRadius + 10);
                  const lx = 120 + Math.cos(angle) * labelRadius;
                  const ly = 120 + Math.sin(angle) * labelRadius + 3;
                  const isActive = i === currentDomain;

                  return (
                    <g key={i} className="cursor-pointer" onClick={() => setCurrentDomain(i)}>
                      <line 
                        x1={x1} y1={y1} x2={x2} y2={y2} 
                        className={cn("transition-all duration-300 stroke-linecap-round", isActive ? "stroke-[#4a90e2] stroke-[2.5px]" : "stroke-[#4a90e2]/30 stroke-[1px]")}
                      />
                      <text 
                        x={lx} y={ly} 
                        textAnchor="middle" 
                        className={cn("text-[9px] transition-all duration-300", isActive ? "fill-[#4a90e2] font-bold" : "fill-[#4a90e2]/30")}
                      >
                        {domain.op}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Clock Ticks */}
              <svg className="absolute w-full h-full pointer-events-none" viewBox="0 0 240 240">
                {Array.from({ length: 60 }).map((_, i) => {
                  const angle = i * 6 - 90;
                  const isMajor = i % 5 === 0;
                  const length = isMajor ? 12 : 6;
                  const x1 = 120 + Math.cos(angle * Math.PI / 180) * 120;
                  const y1 = 120 + Math.sin(angle * Math.PI / 180) * 120;
                  const x2 = 120 + Math.cos(angle * Math.PI / 180) * (120 - length);
                  const y2 = 120 + Math.sin(angle * Math.PI / 180) * (120 - length);
                  return (
                    <line 
                      key={i} x1={x1} y1={y1} x2={x2} y2={y2} 
                      className={cn("stroke-[#2d2d2d] stroke-linecap-round", isMajor ? "stroke-[2px] opacity-60" : "stroke-[1.5px] opacity-40")}
                    />
                  );
                })}
              </svg>

              {/* Hands */}
              <div 
                className="absolute bottom-1/2 left-1/2 w-[5px] h-[70px] -ml-[2.5px] bg-gradient-to-t from-[#2d2d2d] to-[#2d2d2d]/80 rounded-full origin-bottom shadow-lg transition-transform duration-600"
                style={{ transform: `translateX(-50%) rotate(${hourAngle}deg)` }}
              />
              <div 
                className="absolute bottom-1/2 left-1/2 w-[3px] h-[100px] -ml-[1.5px] bg-gradient-to-t from-[#4a90e2] to-[#4a90e2]/80 rounded-full origin-bottom shadow-md transition-transform duration-600"
                style={{ transform: `translateX(-50%) rotate(${minuteAngle}deg)` }}
              />
              <div 
                className={cn(
                  "absolute bottom-1/2 left-1/2 w-[2px] h-[110px] -ml-[1px] rounded-full origin-bottom transition-all duration-600 shadow-sm",
                  isMolting ? "bg-[#00d4aa] shadow-[0_0_15px_#00d4aa]" : "bg-gradient-to-t from-[#e0212a] to-[#e0212a]/90"
                )}
                style={{ transform: `translateX(-50%) rotate(${secondAngle}deg)` }}
              />

              {/* Center Cap */}
              <div className="absolute w-3.5 h-3.5 bg-[radial-gradient(circle,#4a90e2,#2d6db8)] rounded-full border-2 border-white shadow-md z-10" />

              {/* Digital Info */}
              <div className="absolute top-[200px] w-full text-center font-mono text-base font-bold text-[#2d2d2d] tracking-[2px] drop-shadow-sm">
                {String(hours || 12).padStart(2, '0')}:{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </div>
              <div className="absolute top-[230px] w-full text-center font-mono text-[11px] text-[#4a90e2] font-bold uppercase tracking-[1.5px]">
                {DOMAINS[currentDomain].name}
              </div>
              <div className="absolute top-[250px] w-full flex items-center justify-center gap-1.5 font-mono text-[9px] text-[#e0212a] font-bold">
                <div className="w-1.5 h-1.5 bg-[#e0212a] rounded-full animate-pulse" />
                <span>MOLT: {molts}</span>
              </div>
            </>
          )}
        </div>

        {/* Command Menu */}
        {showMenu && (
          <div className="absolute bottom-[72px] left-8 right-8 bg-black/90 border border-emerald-500/30 rounded-lg overflow-hidden z-50 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
            {filteredCmds.map((c, i) => (
              <div 
                key={c.cmd}
                onClick={() => selectCommand(c.cmd)}
                className={cn(
                  "px-3 py-2 flex justify-between items-center cursor-pointer transition-colors",
                  i === selectedIndex ? "bg-emerald-500/20" : "hover:bg-emerald-500/10"
                )}
              >
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 font-mono text-[10px] font-bold">/{c.cmd}</span>
                </div>
                <span className="text-emerald-500/40 text-[8px] uppercase tracking-tighter">{c.desc}</span>
              </div>
            ))}
          </div>
        )}

        {/* Command Input */}
        <input 
          type="text" 
          value={command}
          onChange={(e) => handleInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder=">_ COMMAND"
          className="absolute bottom-8 left-8 right-8 px-4 py-2.5 bg-white/95 border border-[#d0d0d0] rounded-lg font-mono text-[11px] text-[#2d2d2d] text-center outline-none shadow-md focus:border-[#4a90e2] focus:ring-4 focus:ring-[#4a90e2]/20 transition-all"
        />

        {/* Toast */}
        <div className={cn(
          "absolute bottom-24 left-1/2 -translate-x-1/2 bg-black/85 text-white px-4 py-2 rounded-full text-[11px] font-bold transition-all duration-300 whitespace-nowrap shadow-xl pointer-events-none",
          toast.show ? "opacity-100 -translate-y-1" : "opacity-0 translate-y-0"
        )}>
          {toast.message}
        </div>
      </div>
    </div>
  );
}
