export interface FacialProportions {
  foreheadHeightRatio: number;
  middleFaceHeightRatio: number;
  lowerFaceHeightRatio: number;
  eyeToFaceWidthRatio: number;
  symmetryRemarks: string;
}

export interface FeatureRating {
  featureName: string;
  rating: number;
  description: string;
}

export interface Coordinate2D {
  x: number;
  y: number;
}

export interface FacialLandmarks {
  leftEye: Coordinate2D;
  rightEye: Coordinate2D;
  noseTip: Coordinate2D;
  mouthLeft: Coordinate2D;
  mouthRight: Coordinate2D;
  leftCheek: Coordinate2D;
  rightCheek: Coordinate2D;
  chin: Coordinate2D;
}

export interface StylingTips {
  haircuts: string[];
  eyebrows: string;
  eyewear: string;
  general: string;
}

export interface AnalysisResult {
  symmetryScore: number;
  attractivenessScore: number;
  faceShape: string;
  facialProportions: FacialProportions;
  features: FeatureRating[];
  landmarks: FacialLandmarks;
  stylingTips: StylingTips;
  funAnalysis: string;
  isSimulated?: boolean;
}

export interface SampleFace {
  id: string;
  name: string;
  label: string;
  gender: string;
  avatarUrl: string; // Dynamic drawing or mock SVG path
  mockResult: AnalysisResult;
}
