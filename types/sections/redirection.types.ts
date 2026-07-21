import type { RedirectionFragmentFragment } from "@/lib/graphql/generated/graphql";

export interface RedirectionSectionProps {
  data: RedirectionFragmentFragment;
}

export interface CopyPhoneButtonProps {
  phoneNumber: string;
}
