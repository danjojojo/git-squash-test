import { gql } from "graphql-tag";

export const CREATE_CONTACT_US = gql`
  mutation ContactUs($data: ContactUsSubmissionInput!) {
    createContactUsSubmission(data: $data) {
      completeName
      emailAddress
      mobileNumber
      linkedInProfile
      serviceOfInterest
      message
    }
  }
`;
