
export interface Review {
  id: string;
  author: string;
  text: string;
  date: string;
  rating: number;
}

export interface AnalysisResult {
  id: string;
  authenticityScore: number; // 0-100
  biasScore: number; // 0-100
  patterns: string[];
  explanation: string;
  sentiment: 'positive' | 'negative' | 'neutral';
}

export interface BurstData {
  date: string;
  count: number;
}

export interface GlobalAnalysis {
  overallTrustScore: number;
  summary: string;
  anomalies: string[];
  reviews: AnalysisResult[];
  burstTimeline: BurstData[];
}
