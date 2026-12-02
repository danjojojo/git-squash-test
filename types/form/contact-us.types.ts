import { LinkFragmentFragment } from "@/lib/graphql/generated/graphql";

export interface ContactFormProps {
  title: string;
  subtitle?: string | null;
  ctaLabel?: string | null;
  privacyPolicyLink?: LinkFragmentFragment | null;
  termsAndConditionLink?: LinkFragmentFragment | null;
}
