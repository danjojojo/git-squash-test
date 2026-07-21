import { gql } from "graphql-tag";
import * as GLOBAL from "../fragments/globalFragments";
import * as HERO from "../fragments/heroFragments";
import * as SECTION from "../fragments/sectionFragments";

export const PAGE_QUERY = gql`
  query Page($status: PublicationStatus, $slug: String) {
    pages(status: $status, filters: { slug: { eqi: $slug } }) {
      __typename
      title
      slug
      template
      contactUsContent {
        __typename
        ... on ComponentHeroSecondaryHero {
          ...SecondaryHeroFragment
        }
        ... on ComponentSectionContactUs {
          ...ContactUsFragment
        }
        ... on ComponentSectionOffices {
          ...OfficesFragment
        }
        ... on ComponentSectionRedirection {
          ...RedirectionFragment
        }
      }
    }
  }
  ${HERO.SECONDARY_HERO_FRAGMENT}
  ${SECTION.CONTACT_US_FRAGMENT}
  ${SECTION.OFFICES_FRAGMENT}
  ${SECTION.REDIRECTION_FRAGMENT}
`;

export const PAGE_SEO_QUERY = gql`
  query PageSEO($status: PublicationStatus, $slug: String) {
    pages(status: $status, filters: { slug: { eqi: $slug } }) {
      seoFields {
        ...SEOFragment
      }
    }
  }
  ${GLOBAL.SEO_FRAGMENT}
`;
