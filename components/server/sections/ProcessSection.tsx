import { Process } from "@/components/client/section/Process";
import type { ProcessProps } from "@/types/sections/process.types";

export function ProcessSection({ data }: ProcessProps) {
  if (!data) return null;
  return <Process data={data} />;
}
