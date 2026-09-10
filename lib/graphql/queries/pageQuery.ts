import { gql } from "graphql-tag";
import { SEO_FRAGMENT } from "@/lib/graphql/fragments/globalFragments";
import * as CONTENT from "@/lib/graphql/fragments/pageContentFragments";

export const PAGE_QUERY = gql`
  query Page($status: PublicationStatus, $slug: String) {
    pages(status: $status, filters: { slug: { eqi: $slug } }) {
      __typename
      title
      slug
      template
      homeContent {
        ...HomePageContentFragment
      }
      servicesContent {
        ...ServicesPageContentFragment
      }
      industriesContent {
        ...IndustriesPageContentFragment
      }
      storiesContent {
        ...StoriesPageContentFragment
      }
      aboutUsContent {
        ...AboutUsPageContentFragment
      }
      careersContent {
        ...CareersPageContentFragment
      }
      contactUsContent {
        ...ContactUsPageContentFragment
      }
      utilityContent {
        ...UtilityPageContentFragment
      }
      seoFields {
        ...SEOFragment
      }
    }
  }
  ${CONTENT.HOME_PAGE_CONTENT}
  ${CONTENT.SERVICES_PAGE_CONTENT}
  ${CONTENT.INDUSTRIES_PAGE_CONTENT}
  ${CONTENT.STORIES_PAGE_CONTENT}
  ${CONTENT.ABOUT_US_PAGE_CONTENT}
  ${CONTENT.CAREERS_PAGE_CONTENT}
  ${CONTENT.CONTACT_US_PAGE_CONTENT}
  ${CONTENT.UTILITY_PAGE_CONTENT}
  ${SEO_FRAGMENT}
`;

export const PAGES_QUERY = gql`
  query Pages($status: PublicationStatus) {
    pages(status: $status, pagination: { limit: 100 }) {
      __typename
      title
      slug
    }
  }
`;
