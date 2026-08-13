interface UseAnchorScrollOptions {
  offset?: number;
  behavior?: ScrollBehavior;
}

export function useAnchorScroll(options: UseAnchorScrollOptions = {}) {
  const { behavior = "smooth" } = options;
  const scrollToSection = (sectionId: string) => {
    setTimeout(() => {
      const section = document.getElementById(sectionId);
      if (section) {
        const y = section.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({ top: y, behavior });
      }
    }, 100);
  };

  return {
    scrollToSection,
  };
}
