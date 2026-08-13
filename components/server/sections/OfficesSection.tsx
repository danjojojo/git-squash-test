import { Offices } from "@/components/client/section/Offices";
import type { OfficesProps } from "@/types/sections/offices.types";

export function OfficesSection({ data }: OfficesProps) {
  if (!data) return null;

  return (
    <section className="bg-light-blue w-full px-4 py-10 lg:px-10 lg:py-20">
      <Offices data={data} />
    </section>
  );
}
