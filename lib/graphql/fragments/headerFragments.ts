import { gql } from "graphql-tag";
import { LINK_FRAGMENT } from "./globalFragments";

export const NAVIGATION_BASE = gql`
  fragment NavigationBaseFragment on ComponentHeaderNavigationBase {
    title
    link {
      ...LinkFragment
    }
  }
  ${LINK_FRAGMENT}
`;

export const NAVIGATION_SERVICES = gql`
  fragment NavigationServicesFragment on ComponentHeaderNavigationServices {
    title
    link {
      ...LinkFragment
    }
    services(pagination: { limit: 100 })  {
      title
      slug
    }
  }
  ${LINK_FRAGMENT}
`;

export const NAVIGATION_INDUSTRIES = gql`
  fragment NavigationIndustriesFragment on ComponentHeaderNavigationIndustries {
    title
    link {
      ...LinkFragment
    }
    industries(pagination: { limit: 100 }) {
      title
      slug
    }
  }
  ${LINK_FRAGMENT}
`;
