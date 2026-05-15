"use client";

import { useState, useEffect } from "react";

// Props에 reliability 추가
export default function ShareModal({ 
  isOpen, 
  onClose, 
  reliability 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  reliability: number; 
}) {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (isOpen) {
      setCountdown(5);
      const timer = setInterval(() => {
        setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-zinc-900 border border-red-500/50 p-8 max-w-sm w-full text-center">
        <h2 className="text-red-500 font-black text-xl mb-4 italic uppercase">⚠️ Low Reliability Warning</h2>
        
        <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
          이 뉴스의 신뢰도는 <span className="text-red-500 font-bold">{reliability}%</span>입니다. 
          {reliability < 50 ? " 검증되지 않은 정보일 확률이 매우 높습니다." : " 신뢰할 수 있는지 다시 한번 확인하세요."}
        </p>
        
        <div className="text-4xl font-black text-white mb-6 tabular-nums">
          0{countdown}
        </div>

        {countdown === 0 ? (
          <button 
            onClick={onClose}
            className="w-full py-3 bg-white text-black font-bold uppercase hover:bg-red-500 hover:text-white transition-colors"
          >
            I understand and share anyway
          </button>
        ) : (
          <div className="w-full py-3 border border-zinc-700 text-zinc-600 font-bold uppercase cursor-not-allowed">
            Analyzing Bias...
          </div>
        )}
      </div>
    </div>
  );
}