import { LinkFragmentFragment } from "@/lib/graphql/generated/graphql";

export interface JobApplicationFormProps {
  jobPostingId: string;
  privacyPolicyLink?: LinkFragmentFragment | null;
  termsAndConditionLink?: LinkFragmentFragment | null;
}
