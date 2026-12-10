import type { BrandsProps } from "@/types/sections/brands.types";
import { Brands } from "@/components/client/section/Brands";

export function BrandsSection({ data }: BrandsProps) {
  if (!data) return null;
  return <Brands data={data} />;
}
