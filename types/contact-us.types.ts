import {
  ContactUsFragmentFragment,
  OfficesFragmentFragment,
  RedirectionFragmentFragment,
} from "@/lib/graphql/generated/graphql";

export interface ContactSectionProps {
  data: ContactUsFragmentFragment;
}

export interface OfficesProps {
  data: OfficesFragmentFragment;
}

export interface RedirectionSectionProps {
  data: RedirectionFragmentFragment;
}

export interface CopyPhoneButtonProps {
  phoneNumber: string;
}
