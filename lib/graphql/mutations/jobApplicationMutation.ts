import { gql } from "graphql-tag";

export const CREATE_JOB_APPLICATION = gql`
  mutation ApplicationForm($data: JobApplicationInput!) {
    createJobApplication(data: $data) {
      completeName
      emailAddress
      linkedInProfile
      mobileNumber
    }
  }
`;
