"use client";

import Clarity from "@microsoft/clarity";
import {
  COOKIE_CONSENT_KEY,
  COOKIE_CONSENT_TIMESTAMP,
} from "@/lib/constants/cookie.constants";
import { sendGAEvent } from "@next/third-parties/google";
import { useCallback, useEffect, useSyncExternalStore } from "react";

const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;
let isClarityStarted = false;

function syncClarityConsent(status: "granted" | "denied") {
  if (!clarityId) return;
  if (!isClarityStarted) {
    if (status === "denied") return;
    Clarity.init(clarityId);
    isClarityStarted = true;
  }
  Clarity.consentV2({ ad_Storage: status, analytics_Storage: status });
}

export type CookieConsent = "accepted" | "rejected" | null;

type CookieConsentSnapshot = CookieConsent | "pending";

const COOKIE_CONSENT_CHANGE_EVENT = "cookie-consent-change";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(COOKIE_CONSENT_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(COOKIE_CONSENT_CHANGE_EVENT, onStoreChange);
  };
}

function getSnapshot(): CookieConsentSnapshot {
  try {
    const stored = localStorage.getItem(COOKIE_CONSENT_KEY);
    return stored === "accepted" || stored === "rejected" ? stored : null;
  } catch {
    return null;
  }
}

function getServerSnapshot(): CookieConsentSnapshot {
  return "pending";
}

function saveConsent(value: "accepted" | "rejected") {
  try {
    localStorage.setItem(COOKIE_CONSENT_KEY, value);
    localStorage.setItem(COOKIE_CONSENT_TIMESTAMP, new Date().toISOString());
    window.dispatchEvent(new Event(COOKIE_CONSENT_CHANGE_EVENT));
  } catch (error) {
    console.error("Failed to save cookie consent:", error);
  }
}

export function useCookieConsent() {
  const consent = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    if (consent === "pending") return;

    if (consent === null) {
      try {
        // Drop unrecognized stored values so the banner starts from a clean state
        if (localStorage.getItem(COOKIE_CONSENT_KEY)) {
          localStorage.removeItem(COOKIE_CONSENT_KEY);
        }
      } catch (error) {
        console.error("Failed to clear invalid cookie consent:", error);
      }
    }

    const status = consent === "accepted" ? "granted" : "denied";
    sendGAEvent("consent", "update", {
      analytics_storage: status,
      ad_storage: status,
      ad_user_data: status,
      ad_personalization: status,
    });
    syncClarityConsent(status);
  }, [consent]);

  const acceptAll = useCallback(() => saveConsent("accepted"), []);
  const rejectAll = useCallback(() => saveConsent("rejected"), []);

  return {
    hasAccepted: consent === "pending" ? null : consent,
    isPending: consent === "pending",
    isVisible: consent === null,
    acceptAll,
    rejectAll,
  };
}
