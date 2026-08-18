import type { StatisticsFragmentFragment } from "@/lib/graphql/generated/graphql";

export interface StatisticsBlockProps {
  data: StatisticsFragmentFragment;
  enableLightTrail?: boolean;
  variant?: "blue" | "deep-blue";
}

export interface StatisticsProps {
  data: StatisticsFragmentFragment;
  enableLightTrail?: boolean;
}

