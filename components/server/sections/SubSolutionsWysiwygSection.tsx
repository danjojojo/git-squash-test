import { SubSolutionsWysiwyg } from "@/components/client/section/SubSolutionsWysiwyg";
import type { SubSolutionsWysiwygProps } from "@/types/sections/sub-solutions.types";

export function SubSolutionsWysiwygSection({ data }: SubSolutionsWysiwygProps) {
  if (!data) return null;

  return (
    <section className="bg-ac-white w-full overflow-hidden">
      <SubSolutionsWysiwyg data={data} />
    </section>
  );
}
