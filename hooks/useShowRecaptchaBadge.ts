"use client";

import { useEffect } from "react";

let showRecaptchaBadgeUsers = 0;

function syncRecaptchaBadgeClass() {
  document.body.classList.toggle(
    "show-recaptcha-badge",
    showRecaptchaBadgeUsers > 0
  );
}

export function useShowRecaptchaBadge(show: boolean) {
  useEffect(() => {
    if (!show) return;
    showRecaptchaBadgeUsers += 1;
    syncRecaptchaBadgeClass();

    return () => {
      showRecaptchaBadgeUsers = Math.max(0, showRecaptchaBadgeUsers - 1);
      syncRecaptchaBadgeClass();
    };
  }, [show]);
}
