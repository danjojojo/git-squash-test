import { useLenis } from "@/contexts/lenis.context";

interface UseAnchorScrollOptions {
  offset?: number;
}

export function useAnchorScroll(options: UseAnchorScrollOptions = {}) {
  const { offset = 0 } = options;
  const { lenis } = useLenis();

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (!section) return;

    if (lenis) {
      lenis.scrollTo(section, { offset });
    } else {
      const y = section.getBoundingClientRect().top + window.pageYOffset + offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return {
    scrollToSection,
  };
}
