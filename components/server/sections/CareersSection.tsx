import { Careers } from "@/components/client/section/Careers";
import type { CareersProps } from "@/types/sections/careers.types";

export function CareersSection({ data }: CareersProps) {
  if (!data) return null;

  return (
    <section className="bg-light-blue relative w-full overflow-hidden px-4 pt-10 lg:px-10 lg:pt-20">
      <Careers data={data} />
    </section>
  );
}
