export interface BinaryResult {
  prediction: 'DR Detected' | 'No DR';
  probability: number; // 0-1 sigmoid output
  confidence: number;  // percentage 0-100
}

export interface SeverityResult {
  level: 'No DR' | 'Mild' | 'Moderate' | 'Severe' | 'Proliferative';
  rawScore: number;    // mapped 0-4 for the progress bar
  levelIndex: number;  // 0-4 integer
  probabilities: number[]; // per-class softmax probabilities (5 values)
}

export interface BinaryPrediction {
  mode: 'binary';
  binary: BinaryResult;
  inferenceTimeMs: number;
}

export interface SeverityPrediction {
  mode: 'severity';
  severity: SeverityResult;
  inferenceTimeMs: number;
}

export type PredictionResult = BinaryPrediction | SeverityPrediction;

// Disease classification result (for multi-class disease predictions)
export interface DiseaseClass {
  name: string;
  // percentage value 0-100 for UI display
  percentage: number;
  // optional probability 0-1 if available from model
  probability?: number;
}

export interface DiseaseResult {
  topPrediction: string;
  classes: DiseaseClass[];
}

export interface DiseasePrediction {
  mode: 'disease';
  disease: DiseaseResult;
  inferenceTimeMs: number;
}

export type ExtendedPredictionResult = PredictionResult | DiseasePrediction;

export interface ApiResponse {
  success: boolean;
  result?: PredictionResult;
  error?: string;
}
