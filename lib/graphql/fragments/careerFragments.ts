import { gql } from "graphql-tag";
import * as TEXT from "./textFragments";

export const JOB_LISTING_FRAGMENT = gql`
  fragment JobListingFragment on ComponentCareersJobListing {
    __typename
    text {
      ...OverlineTitleFragment
    }
  }
  ${TEXT.OVERLINE_TITLE_FRAGMENT}
`;
