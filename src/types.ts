export type RiskLevel = 'high' | 'caution' | 'low_signal' | 'unassessable';

export type InputMode = 'screenshot' | 'text';

export type EmergencyTabId = 'apk' | 'link_data' | 'transfer';

export interface RedFlag {
  quotedText: string;
  explanation: string;
}

export interface AnalysisResult {
  riskLevel: RiskLevel;
  riskLabel: string;
  verdict: string;
  redFlags: RedFlag[];
  actions: string[];
  shareSummary: string;
  recommendedEmergencyTab: EmergencyTabId;
}

export interface ImageInput {
  mimeType: 'image/png' | 'image/jpeg' | 'image/webp';
  dataUrl: string;
  base64Data: string;
  fileName: string;
  sizeBytes: number;
}

export interface SampleMessage {
  id: string;
  category: string;
  title: string;
  preview: string;
  message: string;
}

export interface SpeakSummaryPayload {
  riskLevel: RiskLevel;
  riskLabel: string;
  verdict: string;
  redFlagReasons: string[];
}
