"use client";

import { UserProfile } from "../types/news";

export default function BiasChart({ profile }: { profile: UserProfile }) {
  // 가중치 데이터 가져오기
  const categories = Object.entries(profile.weights);
  // 가장 높은 점수를 기준으로 비율 계산
  const maxWeight = Math.max(...categories.map(([_, v]) => v), 1.0);

  return (
    <div className="fixed bottom-8 right-8 w-64 bg-black/90 border border-zinc-800 p-6 z-[50] hidden md:block shadow-2xl">
      <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] mb-4">Live Bias Analysis</h4>
      <div className="space-y-3">
        {categories.map(([cat, weight]) => (
          <div key={cat}>
            <div className="flex justify-between text-[9px] uppercase mb-1">
              <span className="text-zinc-400">{cat}</span>
              <span className="text-white font-mono">{((weight / maxWeight) * 100).toFixed(0)}%</span>
            </div>
            <div className="h-[2px] bg-zinc-800 w-full overflow-hidden">
              <div 
                className="h-full bg-red-500 transition-all duration-700" 
                style={{ width: `${(weight / maxWeight) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[8px] text-red-500/70 italic leading-tight">
        *Your echo chamber is expanding based on current interactions.
      </p>
    </div>
  );
}