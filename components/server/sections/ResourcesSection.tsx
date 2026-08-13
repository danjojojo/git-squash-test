import { Resources } from "@/components/client/section/Resources";
import type { ResourcesProps } from "@/types/sections/resources.types";
import { ResourcesTextBlock } from "@/components/client/resources/ResourcesTextBlock";

export function ResourcesSection({ data }: ResourcesProps) {
  if (!data) return null;

  return (
    <section className="bg-ac-white w-full">
      <ResourcesTextBlock data={data} />
      <Resources data={data} />
    </section>
  );
}
