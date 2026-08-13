import { BrandsFragmentFragment } from "@/lib/graphql/generated/graphql";

export interface BrandsProps {
  data: BrandsFragmentFragment;
}

export interface BrandCardProps {
  brand: BrandsFragmentFragment["brands"][number];
  className?: string;
}
