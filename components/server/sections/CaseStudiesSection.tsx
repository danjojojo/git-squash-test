import { CaseStudies } from "@/components/client/section/CaseStudies";
import type { CaseStudiesProps } from "@/types/sections/case-studies.types";

export function CaseStudiesSection({ data }: CaseStudiesProps) {
  if (!data) return null;

  return (
    <section className="w-full">
      <CaseStudies data={data} />
    </section>
  );
}
