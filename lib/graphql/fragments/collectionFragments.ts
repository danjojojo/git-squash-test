import { gql } from "graphql-tag";

export const PAGE_FRAGMENT = gql`
  fragment PageFragment on Page {
    __typename
    title
    slug
  }
`;

export const PAGE_FOR_HEADER_FRAGMENT = gql`
  fragment PageForHeaderFragment on Page {
    title
    slug
    headerMegaMenu {
      hasDropdownMenu
      content
    }
  }
`;

export const SERVICE_FRAGMENT = gql`
  fragment ServiceFragment on Service {
    title
    slug
  }
`;

export const INDUSTRY_FRAGMENT = gql`
  fragment IndustryFragment on Industry {
    title
    slug
  }
`;
