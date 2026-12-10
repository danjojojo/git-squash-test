"use client";

import { createContext, useContext } from "react";
import type { VerifyRecaptchaResponse } from "@/types/recaptcha/recaptcha.types";

interface RecaptchaV3ContextType {
  executeRecaptcha: (action: string) => Promise<string>;
  verifyRecaptcha: (
    token: string,
    action: string
  ) => Promise<VerifyRecaptchaResponse>;
}

export const RecaptchaV3Context = createContext<RecaptchaV3ContextType | null>(null);

export function useRecaptchaV3() {
  const context = useContext(RecaptchaV3Context);
  if (context === null) {
    console.warn("useRecaptchaV3 must be used within a RecaptchaV3Provider");
    return {
      executeRecaptcha: async () => "",
      verifyRecaptcha: async () => ({ success: false }),
    };
  }
  return context;
}
