"use client";

const ALL_JOBS = "All Jobs";

type Props = {
  categories: string[];
  selectedCategory: string;
  onSelect: (category: string) => void;
  variant: "dark" | "light";
};

export function JobListingCategories({
  categories,
  selectedCategory,
  variant,
  onSelect,
}: Props) {
  const tabs = [ALL_JOBS, ...categories];

  const pillVariant = {
    light: {
      active: "bg-ayala-blue text-ac-white",
      inactive: "text-deep-blue hover:bg-light-blue/50",
    },
    dark: {
      active: "bg-ac-white text-ayala-blue",
      inactive: "text-ac-white hover:bg-light-blue/50",
    }
  };

  return (
    <div className="w-full overflow-hidden overflow-x-auto lg:w-fit">
      <div className="border-light-gray flex w-max items-center rounded-full border p-1">
        {tabs.map((cat) => {
          const isActive = cat === selectedCategory;
          return (
            <button
              key={cat}
              onClick={() => onSelect(cat)}
              className={`universal-button-l h-11 shrink-0 cursor-pointer rounded-full px-4 transition-colors ${
                isActive
                  ? pillVariant[variant].active
                  : pillVariant[variant].inactive
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </div>
  );
}
