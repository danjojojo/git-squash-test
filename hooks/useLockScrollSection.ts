"use client";

import { useEffect, useState } from "react";
import { useLockScroll } from "./useLockScroll";

export function useLockScrollSection({ delay = 1.5 }: { delay: number }) {
  const [isSectionLocked, setSectionLocked] = useState<boolean>(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setSectionLocked(false);
    }, delay * 1000);

    return () => clearTimeout(timeout);
  }, [delay]);

  useLockScroll(isSectionLocked);
}
