"use client";

import { useState } from "react";
import { useLockScroll } from "./useLockScroll";

export function useModal() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useLockScroll(isOpen);

  return {
    isOpen,
    setIsOpen,
  };
}
