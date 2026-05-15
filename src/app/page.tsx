"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { NewsPost, UserProfile } from "../types/news";
import { calcMaxBias, COMPOUND_RATE } from "../lib/utils";
import { supabase } from "../lib/supabase";
import Header from "../components/Header";
import NewsCard from "../components/NewsCard";
import ShareModal from "../components/ShareModal";
import BiasChart from "../components/BiasChart";

const DEFAULT_WEIGHTS = { politics: 1, economy: 1, tech: 1, culture: 1, society: 1 };

export default function Home() {
  const [posts, setPosts] = useState<NewsPost[]>([]);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [selectedRel, setSelectedRel] = useState(0); // 👈 이게 빠져서 웹사이트가 안 뜨는 겁니다!
  const [profile, setProfile] = useState<UserProfile>({ 
    weights: { ...DEFAULT_WEIGHTS }, 
    clickHistory: [] 
  });
  const [algoMode, setAlgoMode] = useState(true);
  const [mounted, setMounted] = useState(false);

  // 1. Supabase 데이터 가져오기
  const fetchPosts = async () => {
    const { data, error } = await supabase.from("posts").select("*");
    if (error) console.error("데이터 로딩 에러:", error);
    else setPosts(data || []);
  };

  useEffect(() => {
    fetchPosts();
    const raw = localStorage.getItem("asangp4_user_profile");
    if (raw) setProfile(JSON.parse(raw));
    setMounted(true);
  }, []);

  // 2. 뉴스 클릭 핸들러
  const handleClick = useCallback((post: NewsPost) => {
    if (!algoMode) return;

    // 1. 가중치와 히스토리를 먼저 계산
    const currentProfile = { ...profile };
    const newWeights = {
      ...currentProfile.weights,
      [post.category]: Number((currentProfile.weights[post.category] * COMPOUND_RATE).toFixed(4)),
    };
  
    const newHistory = [
      ...currentProfile.clickHistory,
      { id: String(post.id), category: post.category, ts: Date.now() },
    ];

    const updated = { weights: newWeights, clickHistory: newHistory };

    // 2. 상태 업데이트 (Profile)
    setProfile(updated as UserProfile);
    localStorage.setItem("asangp4_user_profile", JSON.stringify(updated));

    // 3. 상태 업데이트 (Posts 순서 재정렬 - 강제 갱신)
    setPosts((currentPosts) => {
      const clickedIds = newHistory.map((h) => String(h.id));
    
      return [...currentPosts].sort((a, b) => {
        const aRead = clickedIds.includes(String(a.id)) ? 1 : 0;
        const bRead = clickedIds.includes(String(b.id)) ? 1 : 0;
      
        // 읽은 게 뒤로(1), 안 읽은 게 앞으로(0)
        if (aRead !== bRead) return aRead - bRead;
        return 0; 
      });
    });
  }, [algoMode, profile, setProfile, setPosts]); // 의존성 배열 확인!

  // page.tsx 내의 getFilteredPosts 함수를 이 코드로 교체해 보세요.
  const getFilteredPosts = useCallback((allPosts: NewsPost[]) => {
    const clickedIds = profile.clickHistory.map(h => String(h.id));
  
    const unread = allPosts.filter(p => !clickedIds.includes(String(p.id)));
    const read = allPosts.filter(p => clickedIds.includes(String(p.id)));

    // [수정] 무조건 '안 본 뉴스'를 앞에, '본 뉴스'를 뒤에 합쳐서 리턴합니다.
    // 이렇게 하면 리스트가 비지 않으면서도 새로운 뉴스 위주로 편향이 유지됩니다.
    return [...unread, ...read];
}, [profile.clickHistory]);

  const displayPosts = useMemo(() => getFilteredPosts(posts), [posts, getFilteredPosts]);

  // 4. 피드 정렬 로직 (순환된 리스트 기준)
  // 1. [Mirror Feed] 안 본 것 우선 + 내 취향 카테고리 우선
  const mirrorPosts = useMemo(() => {
    const clickedIds = profile.clickHistory.map(h => String(h.id));
  
    return [...posts].sort((a, b) => {
      // [1순위] 카테고리 가중치 비교 (정치 점수가 높으면 무조건 위로)
      const weightDiff = profile.weights[b.category] - profile.weights[a.category];
      if (weightDiff !== 0) return weightDiff;

      // [2순위] 같은 카테고리 내에서만 '안 본 뉴스'가 위로
      const aRead = clickedIds.includes(String(a.id)) ? 1 : 0;
      const bRead = clickedIds.includes(String(b.id)) ? 1 : 0;
      return aRead - bRead; 
    });
  }, [posts, profile.weights, profile.clickHistory]);

  // 2. [Breaker Feed] 안 본 것 우선 + 내 취향 반대 카테고리 우선
  const breakerPosts = useMemo(() => {
    const clickedIds = profile.clickHistory.map(h => String(h.id));
  
    return [...posts].sort((a, b) => {
      // [1순위] 카테고리 가중치가 낮은 순 (반대 성향)
      const weightDiff = profile.weights[a.category] - profile.weights[b.category];
      if (weightDiff !== 0) return weightDiff;

      // [2순위] 같은 카테고리 내에서 '안 본 뉴스'가 위로
      const aRead = clickedIds.includes(String(a.id)) ? 1 : 0;
      const bRead = clickedIds.includes(String(b.id)) ? 1 : 0;
      return aRead - bRead;
    });
  }, [posts, profile.weights, profile.clickHistory]);

  const maxBias = calcMaxBias(profile.weights);
  const grayscaleValue = algoMode ? maxBias / 100 : 0;

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 font-mono text-zinc-900 dark:text-zinc-100">
      <Header 
        maxBias={maxBias} 
        algoMode={algoMode} 
        setAlgoMode={setAlgoMode} 
        handleReset={() => {
          const fresh = { weights: { ...DEFAULT_WEIGHTS }, clickHistory: [] };
          localStorage.setItem("asangp4_user_profile", JSON.stringify(fresh));
          setProfile(fresh);
        }} 
      />

      {maxBias >= 60 && algoMode && (
        <div className="bg-red-600 text-white text-[10px] font-bold text-center py-1 tracking-widest animate-pulse">
          WARNING: HIGH BIAS DETECTED — CHECK BREAKER FEED
        </div>
      )}

      <main className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2">
        <section className="border-r border-zinc-200 dark:border-zinc-800 p-6 transition-all duration-700" style={{ filter: `grayscale(${grayscaleValue})` }}>
          <h2 className="text-xs font-black tracking-[0.3em] uppercase mb-8">Mirror Feed</h2>
          <div className="flex flex-col gap-4">
            {mirrorPosts.map((post) => (
              <NewsCard 
                key={post.id} 
                post={post} 
                onClick={() => handleClick(post)} 
                onShareClick={() => {
                  setSelectedRel(post.reliability); // 해당 뉴스의 신뢰도 값을 저장!
                  setIsShareOpen(true);
                }}
              />
            ))}
          </div>
        </section>
        
        <BiasChart profile={profile} />
        <ShareModal 
          isOpen={isShareOpen} 
          onClose={() => setIsShareOpen(false)} 
          reliability={selectedRel} // 전달!
        />

        <section className="p-6 bg-zinc-100/50 dark:bg-zinc-900/30">
          <h2 className="text-xs font-black tracking-[0.3em] uppercase text-emerald-600 mb-8">Breaker Feed</h2>
          <div className="flex flex-col gap-4">
            {breakerPosts.map((post) => (
              <NewsCard key={post.id} post={post} onClick={() => handleClick(post)}
              onShareClick={() => setIsShareOpen(true)} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}