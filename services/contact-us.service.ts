import { graphql } from "@/lib/graphql/client";
import {
  ContactUsMutation,
  ContactUsSubmissionInput,
} from "@/lib/graphql/generated/graphql";
import { CREATE_CONTACT_US } from "@/lib/graphql/mutations/contactUsMutation";

export const createContactUs = async (data: ContactUsSubmissionInput) => {
  return await graphql.mutate<ContactUsMutation>({
    query: CREATE_CONTACT_US,
    variables: { data },
  });
};
