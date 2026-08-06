import { Officers } from "@/components/client/section/Officers";
import type { OfficersProps } from "@/types/sections/officers.types";

export function OfficersSection({ data }: OfficersProps) {
  return <Officers data={data} />;
}
