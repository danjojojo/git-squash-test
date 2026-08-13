"use client";

import { useEffect, useState } from "react";
import { useLockScroll } from "./useLockScroll";

export function useLockSection({ delay = 1.5 }: { delay: number }) {
  const [isSectionLocked, setSectionLocked] = useState<boolean>(true);

  useEffect(() => {
    setTimeout(() => {
      setSectionLocked(false);
    }, delay * 1000);
  }, []);

  useLockScroll(isSectionLocked);
}
