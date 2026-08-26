"use client";

import { useEffect, useCallback } from "react";
import { RecaptchaV3Context } from "@/contexts/recaptcha-v3.context";
import type {
  RecaptchaProviderProps,
  VerifyRecaptchaResponse,
} from "@/types/recaptcha/recaptcha.types";
import { RECAPTCHA_SITE_KEY } from "@/lib/constants/recaptcha.constants";

export function RecaptchaV3Provider({ children }: RecaptchaProviderProps) {
  const siteKey = RECAPTCHA_SITE_KEY;

  const executeRecaptcha = useCallback(
    async (action: string): Promise<string> => {
      if (!siteKey) {
        console.warn("reCAPTCHA site key is not configured");
        return "";
      }

      if (!window.grecaptcha) {
        console.warn("reCAPTCHA is not loaded");
        return "";
      }

      try {
        return await new Promise<string>((resolve, reject) => {
          window.grecaptcha!.ready(async () => {
            try {
              const token = await window.grecaptcha!.execute(siteKey, {
                action,
              });
              resolve(token);
            } catch (error) {
              reject(error);
            }
          });
        });
      } catch (error) {
        console.error("Failed to execute reCAPTCHA:", error);
        return "";
      }
    },
    [siteKey]
  );

  const verifyRecaptcha = useCallback(
    async (token: string, action: string): Promise<VerifyRecaptchaResponse> => {
      if (!token) {
        return { success: false, error: "Token is required" };
      }

      try {
        const response = await fetch("/api/recaptcha/v3/verify", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ token, action }),
        });

        if (!response.ok) {
          const error = await response.text();
          console.error("reCAPTCHA verification failed:", error);
          return { success: false, error: "Verification failed" };
        }

        const result: VerifyRecaptchaResponse = await response.json();
        return result;
      } catch (error) {
        console.error("Error verifying reCAPTCHA:", error);
        return { success: false, error: "Internal error" };
      }
    },
    []
  );

  useEffect(() => {
    if (!siteKey) {
      console.warn("reCAPTCHA site key is not configured");
      return;
    }

    // Check if script is already loaded
    if (window.grecaptcha) {
      return;
    }

    // Check if script is already injected in DOM
    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[data-recaptcha="v3"]'
    );
    if (existingScript) {
      return;
    }

    const script = document.createElement("script");
    script.dataset.recaptcha = "v3";
    script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
    script.async = true;
    script.defer = true;

    document.head.appendChild(script);
  }, [siteKey]);

  return (
    <RecaptchaV3Context.Provider value={{ executeRecaptcha, verifyRecaptcha }}>
      {children}
    </RecaptchaV3Context.Provider>
  );
}
