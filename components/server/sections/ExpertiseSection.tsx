import { Expertise } from "@/components/client/section/Expertise";
import { getIndustriesListing } from "@/services/industries.service";
import type { ExpertiseSectionProps } from "@/types/sections/expertise.types";

export async function ExpertiseSection({ data }: ExpertiseSectionProps) {
  if (!data) return null;

  const industries = await getIndustriesListing();

  return (
    <section className="bg-deep-blue w-full py-10 lg:py-20">
      <Expertise data={data} industries={industries} />
    </section>
  );
}
