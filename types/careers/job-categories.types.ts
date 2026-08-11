import type { JobPostingsCategoriesQuery } from "@/lib/graphql/generated/graphql";

export type PillVariant = "dark" | "light";

export interface JobCategoriesProps {
  categories: JobPostingsCategoriesQuery["jobPostingsCategories"];
  selectedCategory: string;
  onSelect: (category: string) => void;
  variant: PillVariant;
}
