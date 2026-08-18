import { Offices } from "@/components/client/section/Offices";
import type { OfficesProps } from "@/types/sections/offices.types";

export function OfficesSection({ data }: OfficesProps) {
  if (!data) return null;

  return (
    <section className="bg-light-blue w-full overflow-hidden">
      <Offices data={data} />
    </section>
  );
}
