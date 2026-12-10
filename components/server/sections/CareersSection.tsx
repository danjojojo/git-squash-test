import { Careers } from "@/components/client/section/Careers";
import type { CareersProps } from "@/types/sections/careers.types";

export function CareersSection({ data }: CareersProps) {
  if (!data) return null;

  return (
    <section className="bg-light-blue w-full overflow-hidden">
      <Careers data={data} />
    </section>
  );
}
