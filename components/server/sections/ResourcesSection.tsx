import { ResourcesWrapper } from "@/components/client/resources/ResourcesWrapper";
import type { ResourcesProps } from "@/types/sections/resources.types";

export function ResourcesSection({ data }: ResourcesProps) {
  if (!data) return null;

  return (
    <section className="bg-ac-white w-full">
      <ResourcesWrapper data={data} />
    </section>
  );
}
