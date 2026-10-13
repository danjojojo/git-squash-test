"use client";

import Clarity from "@microsoft/clarity";
import {
  COOKIE_CONSENT_KEY,
  COOKIE_CONSENT_TIMESTAMP,
} from "@/lib/constants/cookie.constants";
import { sendGAEvent } from "@next/third-parties/google";
import { useCallback, useEffect, useState } from "react";

export type CookieConsent = "accepted" | "rejected" | null;

interface CookieConsentState {
  hasAccepted: CookieConsent;
  isPending: boolean;
  isVisible: boolean;
}

export function useCookieConsent() {
  const [state, setState] = useState<CookieConsentState>({
    hasAccepted: null,
    isPending: true,
    isVisible: false,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const storedRaw = localStorage.getItem(
        COOKIE_CONSENT_KEY
      ) as CookieConsent;
      const stored: CookieConsent =
        storedRaw === "accepted" || storedRaw === "rejected" ? storedRaw : null;

      if (stored) {
        setState({
          hasAccepted: stored,
          isPending: false,
          isVisible: false,
        });
        sendGAEvent("consent", "update", {
          analytics_storage: stored === "accepted" ? "granted" : "denied",
          ad_storage: stored === "accepted" ? "granted" : "denied",
          ad_user_data: stored === "accepted" ? "granted" : "denied",
          ad_personalization: stored === "accepted" ? "granted" : "denied",
        });
        Clarity.consentV2({
          ad_Storage: stored === "accepted" ? "granted" : "denied",
          analytics_Storage: stored === "accepted" ? "granted" : "denied",
        });
      } else {
        if (storedRaw) localStorage.removeItem(COOKIE_CONSENT_KEY);
        setState({
          hasAccepted: null,
          isPending: false,
          isVisible: true,
        });
      }
    } catch (error) {
      console.error("Failed to read cookie consent from localStorage:", error);

      setState({
        hasAccepted: null,
        isPending: false,
        isVisible: true,
      });
    }
  }, []);

  const acceptAll = useCallback(async () => {
    setState((prev) => ({ ...prev, isPending: true }));

    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, "accepted");
      localStorage.setItem(COOKIE_CONSENT_TIMESTAMP, new Date().toISOString());

      setState({
        hasAccepted: "accepted",
        isPending: false,
        isVisible: false,
      });
      sendGAEvent("consent", "update", {
        analytics_storage: "granted",
        ad_storage: "granted",
        ad_user_data: "granted",
        ad_personalization: "granted",
      });
      Clarity.consentV2({
        ad_Storage: "granted",
        analytics_Storage: "granted",
      });
    } catch (error) {
      console.error("Failed to save cookie consent:", error);
      setState((prev) => ({ ...prev, isPending: false }));
    }
  }, []);

  const rejectAll = useCallback(async () => {
    setState((prev) => ({ ...prev, isPending: true }));

    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, "rejected");
      localStorage.setItem(COOKIE_CONSENT_TIMESTAMP, new Date().toISOString());

      setState({
        hasAccepted: "rejected",
        isPending: false,
        isVisible: false,
      });
      sendGAEvent("consent", "update", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      Clarity.consentV2({
        ad_Storage: "denied",
        analytics_Storage: "denied",
      });
    } catch (error) {
      console.error("Failed to save cookie consent:", error);
      setState((prev) => ({ ...prev, isPending: false }));
    }
  }, []);

  return {
    hasAccepted: state.hasAccepted,
    isPending: state.isPending,
    isVisible: state.isVisible,
    acceptAll,
    rejectAll,
  };
}
