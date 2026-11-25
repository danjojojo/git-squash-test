import { getServicesListing } from "@/services/services.service";
import { getIndustriesListing } from "@/services/industries.service";
import { Recirculation } from "@/components/client/section/Recirculation";
import { RecirculationTextBlock } from "@/components/client/recirculation/RecirculationTextBlock";
import type { RecirculationSectionProps } from "@/types/sections/recirculation.types";

export async function RecirculationSection({
  data,
  exclude,
}: RecirculationSectionProps) {
  if (!data) return null;
  const { content } = data;
  let recirculationData: RecirculationSectionProps["content"] | null;

  if (content === "Industries") {
    recirculationData = await getIndustriesListing(null, exclude);
  } else {
    recirculationData = await getServicesListing(null, exclude);
  }

  return (
    <section className="bg-ayala-blue w-full overflow-hidden">
      <Recirculation type={content} data={data} recirculation={recirculationData} />
    </section>
  );
}
