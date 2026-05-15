// src/components/Header.tsx
import BiasGauge from "./BiasGauge";

interface HeaderProps {
  maxBias: number;
  algoMode: boolean;
  setAlgoMode: (mode: boolean) => void;
  handleReset: () => void;
}

export default function Header({ 
  maxBias, 
  algoMode, 
  setAlgoMode, 
  handleReset 
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-xl font-black tracking-tighter italic">ASANGP 4</span>
          <span className="text-[10px] border border-zinc-900 dark:border-white px-1 font-bold">PROTOTYPE</span>
        </div>
        
        <div className="flex-1 max-w-xs">
          <BiasGauge value={maxBias} />
        </div>

        <div className="ml-auto flex items-center gap-6">
          <button 
            onClick={handleReset} 
            className="text-[10px] font-bold border-b border-zinc-400 hover:border-zinc-900"
          >
            RESET
          </button>
          
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-zinc-400">ALGO MODE</span>
            <button 
              onClick={() => setAlgoMode(!algoMode)} 
              className={`w-10 h-5 rounded-full relative transition-colors ${algoMode ? "bg-zinc-900 dark:bg-zinc-100" : "bg-zinc-300"}`}
            >
              <div className={`absolute top-1 w-3 h-3 rounded-full transition-all ${algoMode ? "left-6 bg-white dark:bg-zinc-900" : "left-1 bg-white"}`} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}