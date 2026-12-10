import type { IndustriesProps } from "@/types/sections/industries.types";
import { Industries } from "@/components/client/section/Industries";

export async function IndustriesSection({ data }: IndustriesProps) {
  if (!data) return null;

  return (
    <section className="bg-ayala-blue w-full">
      <Industries data={data} />
    </section>
  );
}
