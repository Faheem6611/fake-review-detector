export interface PredictionResponse {
  review_text: string;
  processed_text: string;
  is_ai_generated: boolean;
  ai_generated_probability: number;
  is_fake_review: boolean;
  fake_review_probability: number;
}

export interface AnalysisState {
  loading: boolean;
  result: PredictionResponse | null;
  error: string | null;
}

export enum ConnectionMode {
  REAL = 'REAL',
  MOCK = 'MOCK'
}