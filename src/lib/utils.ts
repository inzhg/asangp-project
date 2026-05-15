// src/lib/utils.ts
import { CategoryWeights, Category } from "../types/news";

export const COMPOUND_RATE = 1.4;

/** 최대 편향도 계산 공식 */
export function calcMaxBias(weights: CategoryWeights): number {
  const vals = Object.values(weights);
  const total = vals.reduce((a, b) => a + b, 0);
  const max = Math.max(...vals);
  
  const evenShare = total / vals.length;
  const excess = Math.max(0, max - evenShare);
  const maxExcess = total - evenShare;
  
  if (maxExcess <= 0.001) return 0;
  return Math.min(100, Math.round((excess / maxExcess) * 100));
}

/** 카테고리별 점수 비율 계산 */
export function calcCategoryRatios(weights: CategoryWeights): Record<Category, number> {
  const total = Object.values(weights).reduce((a, b) => a + b, 0);
  return Object.fromEntries(
    Object.entries(weights).map(([k, v]) => [k, Math.round((v / total) * 100)])
  ) as Record<Category, number>;
}