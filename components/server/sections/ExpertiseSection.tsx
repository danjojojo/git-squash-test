import { Expertise } from "@/components/client/section/Expertise";
import { getIndustriesListing } from "@/services/industries.service";
import type { ExpertiseSectionProps } from "@/types/sections/expertise.types";

export async function ExpertiseSection({ data }: ExpertiseSectionProps) {
  if (!data) return null;

  const industries =
    data?.industries?.length > 0
      ? data.industries
      : await getIndustriesListing();

  return (
    <section className="bg-deep-blue w-full overflow-hidden">
      <Expertise data={data} industries={industries} />
    </section>
  );
}
