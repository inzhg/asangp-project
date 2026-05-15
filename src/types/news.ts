export type Category = "politics" | "economy" | "tech" | "culture" | "society";

export interface NewsPost {
  id: string;
  title: string;
  summary: string;
  category: Category;
  bias_score: number;
  reliability: number;
  // 여기에 나중에 stance(관점)나 reliability(신뢰도)를 추가할 예정입니다!
}

export interface CategoryWeights {
  politics: number;
  economy: number;
  tech: number;
  culture: number;
  society: number;
}

export interface UserProfile {
  weights: CategoryWeights;
  clickHistory: { Id: string; id?: string; category: Category; ts: number }[];
}