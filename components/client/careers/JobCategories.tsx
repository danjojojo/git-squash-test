"use client";

import { ALL_JOBS } from "@/lib/constants/job-listing.constants";
import { GSAPFade } from "@/components/shared/GSAPFade";
import type { JobCategoriesProps } from "@/types/careers/job-categories.types";
import { cn } from "@/lib/utils";

export function JobCategories({
  categories,
  selectedCategory,
  variant,
  onSelect,
}: JobCategoriesProps) {
  const tabs = [{ name: ALL_JOBS }, ...categories];

  const pillVariant = {
    light: {
      active: "bg-ac-white text-ayala-blue",
      inactive: "text-ac-white hover:bg-light-blue/50",
    },
    dark: {
      active: "bg-ayala-blue text-ac-white",
      inactive: "text-deep-blue hover:bg-light-blue/50",
    },
  };

  return (
    <GSAPFade
      flow="fade-to-top"
      className="w-full overflow-hidden overflow-x-auto lg:w-fit"
      stagger={0.1}
      delay={0.1}
    >
      <div className="fade-to-top border-light-gray flex w-max items-center rounded-full border p-1">
        {tabs.map((category) => {
          if (!category || !category.name) return null;
          const isActive = category.name === selectedCategory;
          return (
            <button
              key={category.name}
              onClick={() => onSelect(category.name)}
              aria-pressed={isActive}
              className={cn(
                isActive
                  ? pillVariant[variant].active
                  : pillVariant[variant].inactive,
                "universal-button-l fade-to-top h-11 shrink-0 cursor-pointer rounded-full px-4 transition-colors"
              )}
            >
              {category.name}
            </button>
          );
        })}
      </div>
    </GSAPFade>
  );
}
