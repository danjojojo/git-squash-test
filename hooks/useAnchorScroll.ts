import { useIsMobile } from "@/hooks/useIsMobile";
import { useLenis } from "@/contexts/lenis.context";

export function useAnchorScroll() {
  const { lenis } = useLenis();
  const { isMobile } = useIsMobile();
  
  const scrollToSection = (sectionId: string, offset?: number) => {
    const section = document.getElementById(sectionId);
    if (!section) return;
    const headerOffset = isMobile ? 64 : 95;
    const offsetValue = offset ? headerOffset + offset: headerOffset;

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
