import { Logos } from "@/components/client/section/Logos";
import type { LogosProps } from "@/types/sections/logos.types";

export function LogosSection({ data }: LogosProps) {
  if (!data) return null;
  return <Logos data={data} />;
}
