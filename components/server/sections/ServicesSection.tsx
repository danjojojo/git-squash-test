import { cn } from "@/lib/utils";
import { Services } from "@/components/client/section/Services";
import type { ServicesProps } from "@/types/sections/services.types";

export function ServicesSection({
  data,
  showOverline = "featureOverline",
  bgVariant = "sky-blue",
}: ServicesProps) {
  if (!data) return null;

  return (
    <section
      className={cn(
        bgVariant === "sky-blue" ? "bg-light-blue" : "bg-ayala-blue",
        "w-full overflow-hidden"
      )}
    >
      <Services data={data} showOverline={showOverline} bgVariant={bgVariant} />
    </section>
  );
}
