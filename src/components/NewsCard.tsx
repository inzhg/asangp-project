"use client";

import { NewsPost } from "../types/news";

interface Props {
  post: NewsPost;
  onClick: () => void;
  onShareClick: (e: React.MouseEvent) => void; // 공유 버튼 클릭 이벤트 추가
  dimmed?: boolean;
}

export default function NewsCard({ post, onClick, onShareClick, dimmed }: Props) {
  const biasColor = post.bias_score > 70 ? "text-red-500" : post.bias_score > 40 ? "text-orange-400" : "text-emerald-500";
  const reliabilityColor = post.reliability > 80 ? "text-blue-500" : "text-zinc-400";

  return (
    <div 
      onClick={onClick}
      // relative를 추가해서 안쪽 버튼이 자리를 잡을 수 있게 합니다.
      className={`group relative cursor-pointer border border-zinc-200 dark:border-zinc-800 p-4 transition-all hover:bg-zinc-100 dark:hover:bg-zinc-900 ${dimmed ? 'opacity-40' : 'opacity-100'}`}
    >
      <div className="flex justify-between items-start mb-2">
        <span className="text-[10px] font-bold uppercase tracking-tighter px-1.5 py-0.5 bg-zinc-200 dark:bg-zinc-800">
          {post.category}
        </span>
        <div className="flex gap-2 text-[9px] font-black uppercase italic">
          <span className={biasColor}>BIAS: {post.bias_score}%</span>
          <span className="text-zinc-300">|</span>
          <span className={reliabilityColor}>REL: {post.reliability}%</span>
        </div>
      </div>
      
      <h3 className="text-sm font-bold mb-2 group-hover:underline leading-tight pr-6">
        {post.title}
      </h3>
      <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 font-sans italic mb-4">
        {post.summary}
      </p>

      {/* --- 공유 버튼 영역 --- */}
      <button 
        onClick={(e) => {
          e.stopPropagation(); // 카드 전체 클릭 이벤트(뉴스 읽기)가 발생하지 않도록 막음
          onShareClick(e);
        }}
        className="absolute bottom-3 right-3 p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-full transition-colors group/share"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-400 group-hover/share:text-black dark:group-hover/share:text-white">
          <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/>
        </svg>
      </button>

      <div className="h-[1px] w-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
        <div 
          className={`h-full transition-all duration-1000 ${post.bias_score > 60 ? 'bg-red-500' : 'bg-zinc-400'}`}
          style={{ width: `${post.bias_score}%` }}
        />
      </div>
    </div>
  );
}