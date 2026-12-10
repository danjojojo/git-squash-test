import { Accreditation } from "@/components/client/section/Accreditation";
import type { AccreditationProps } from "@/types/sections/accreditation.types";

export function AccreditationSection({ data }: AccreditationProps) {
  if (!data) return null;
  return (
    <section className="bg-ayala-blue w-full overflow-hidden">
      <Accreditation data={data} />
    </section>
  );
}
