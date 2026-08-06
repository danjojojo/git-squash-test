import { ResourcesFragmentFragment } from "@/lib/graphql/generated/graphql";

export interface ResourcesProps {
  data: ResourcesFragmentFragment;
}

export type Resource = ResourcesFragmentFragment["resources"][number];
