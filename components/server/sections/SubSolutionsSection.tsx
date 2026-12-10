import { SubSolutions } from "@/components/client/section/SubSolutions";
import type { SubSolutionsProps } from "@/types/sections/sub-solutions.types";

export function SubSolutionsSection({ data }: SubSolutionsProps) {
  if (!data) return null;

  return (
    <section className="bg-ac-white w-full overflow-hidden">
      <SubSolutions data={data} />
    </section>
  );
}
