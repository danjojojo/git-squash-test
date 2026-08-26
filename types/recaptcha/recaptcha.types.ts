import type { ReactNode } from "react";

export interface RecaptchaProviderProps {
  children: ReactNode;
}

export interface VerifyRecaptchaResponse {
  success: boolean;
  score?: number;
  reasons?: string[];
  error?: string;
}

export interface SiteverifyResponse {
  success: boolean;
  score: number;
  action: string;
  challenge_ts: string;
  hostname: string;
  error_codes?: string[];
}

export interface VerifyRecaptchaRequestBody {
  token: string;
  action: string;
}
