import { gql } from "graphql-tag";
import * as TEXT from "./textFragments";

export const JOB_LISTING_FRAGMENT = gql`
  fragment JobListingFragment on ComponentCareersJobListing {
    __typename
    text {
      ...OverlineTitleFragment
    }
    shownCategories(pagination: { limit: 25 }) {
      name
    }
  }
  ${TEXT.OVERLINE_TITLE_FRAGMENT}
`;
