export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  token?: string;
}

export interface AuthResponse {
  id: number;
  name: string;
  email: string;
  role: string;
  token: string;
  message: string;
}

export interface Application {
  id: number;
  name: string;
  type: string;
  description: string;
  active: boolean;
}

export interface Document {
  id: number;
  applicationId?: number;
  name: string;
  documentType: string;
  description: string;
  source: string;
  createdAt: string;
}

export interface DocumentChunk {
  id: number;
  documentId: number;
  chunkIndex: number;
  content: string;
}

export interface DecisionPassport {
  id: number;
  riskAssessmentId: number;
  decision: string;
  finalResponse: string;
  reason: string;
  humanReviewRequired: boolean;
  createdAt: string;
}

export interface HumanReview {
  id: number;
  riskAssessmentId: number;
  reviewerId: number;
  decision: string;
  modifiedResponse: string;
  comments: string;
  status: string; // 'PENDING', 'APPROVED', 'REJECTED', 'MODIFIED'
  createdAt: string;
}

export interface AnalyzeRequest {
  applicationId: number;
  userRequest: string;
  aiResponse: string;
}

export interface AnalyzeResponse {
  applicationType: string;
  riskTolerance: string;
  hallucinationScore: number;
  privacyScore: number;
  biasScore: number;
  confidenceScore: number;
  contextRiskScore: number;
  overallRiskScore: number;
  decision: string;
  finalResponse: string;
  reason: string;
}
