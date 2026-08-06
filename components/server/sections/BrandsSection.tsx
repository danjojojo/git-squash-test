import type { BrandsProps } from "@/types/sections/brands.types";
import { Brands } from "@/components/client/section/Brands";

export function BrandsSection({ data }: BrandsProps) {
  return <Brands data={data} />;
}
