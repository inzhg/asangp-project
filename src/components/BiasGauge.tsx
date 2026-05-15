// src/components/BiasGauge.tsx
export default function BiasGauge({ value }: { value: number }) {
  const color = value < 30 ? "#10b981" : value < 60 ? "#f59e0b" : "#ef4444";
  
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
        <span>에코챔버 편향도</span>
        <span style={{ color }} className="font-bold">{value}%</span>
      </div>
      <div className="h-1.5 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
        <div 
          className="h-full transition-all duration-700" 
          style={{ width: `${value}%`, backgroundColor: color }} 
        />
      </div>
    </div>
  );
}