"use client";

import { useEffect, useRef } from "react";

export function useFacebookSDK(onLoadEnd: () => void, url: string) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Ensure fb-root exists
    let fbRoot = document.getElementById("fb-root");
    if (!fbRoot) {
      fbRoot = document.createElement("div");
      fbRoot.id = "fb-root";
      document.body.appendChild(fbRoot);
    }

    // Load Facebook SDK if not already loaded
    if (!window.FB) {
      const script = document.createElement("script");
      script.async = true;
      script.defer = true;
      script.crossOrigin = "anonymous";
      script.src =
        "https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v26.0";
      script.onload = () => {
        if (window.FB?.XFBML?.parse && containerRef.current) {
          window.FB.XFBML.parse(containerRef.current);
          setTimeout(onLoadEnd, 500);
        }
      };
      document.body.appendChild(script);
    } else if (window.FB?.XFBML?.parse && containerRef.current) {
      // SDK already loaded, parse immediately
      window.FB.XFBML.parse(containerRef.current);
      setTimeout(onLoadEnd, 500);
    }
  }, [url, onLoadEnd]);

  return containerRef;
}
