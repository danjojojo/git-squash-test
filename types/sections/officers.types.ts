import type {
  OfficersFragmentFragment,
  OfficerFragmentFragment,
} from "@/lib/graphql/generated/graphql";

export interface OfficersProps {
  data: OfficersFragmentFragment;
}

export interface OfficerCardProps {
  officer: OfficerFragmentFragment;
}
