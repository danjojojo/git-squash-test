"use client";

import { useEffect } from "react";

export function useShowRecaptchaBadge(show: boolean) {
  useEffect(() => {
    if (show) {
      document.body.classList.add("show-recaptcha-badge");
    } else {
      document.body.classList.remove("show-recaptcha-badge");
    }
    return () => {
      document.body.classList.remove("show-recaptcha-badge");
    };
  }, [show]);
}
