import { useIsMobile } from "@/hooks/useIsMobile";
import { useLenis } from "@/contexts/lenis.context";

interface UseAnchorScrollOptions {
  offset?: number;
}

export function useAnchorScroll(options: UseAnchorScrollOptions = {}) {
  const { offset = 0 } = options;
  const { lenis } = useLenis();
  const { isMobile } = useIsMobile();
  
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const offsetValue = offset ? offset : isMobile ? 64 : 95;

    if (lenis) {
      lenis.scrollTo(section, { offset: -offsetValue });
    } else {
      const y = section.getBoundingClientRect().top + window.scrollY - offsetValue;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return {
    scrollToSection,
  };
}
