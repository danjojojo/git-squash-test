import { gql } from "graphql-tag";
import {
  MEDIA_FRAGMENT,
  SEO_FRAGMENT,
} from "@/lib/graphql/fragments/globalFragments";
import * as SECTION from "@/lib/graphql/fragments/sectionFragments";
import {
  IMAGE_TEXT_FRAGMENT,
  STATISTICS_FRAGMENT,
} from "../fragments/blockFragments";

export const INDUSTRIES_LISTING_QUERY = gql`
  query IndustriesListing(
    $status: PublicationStatus
    $limit: Int
    $exclude: String
  ) {
    industries(
      status: $status
      filters: { not: { slug: { eqi: $exclude } } }
      pagination: { limit: $limit }
      sort: ["title:ASC"]
    ) {
      title
      slug
      featuredImage {
        ...MediaFragment
      }
      excerpt
      overline
    }
  }
  ${MEDIA_FRAGMENT}
`;

export const INDUSTRY_QUERY = gql`
  query Industry($status: PublicationStatus, $slug: String) {
    industries(filters: { slug: { eqi: $slug } }, status: $status) {
      __typename
      overline
      title
      slug
      excerpt
      featuredImage {
        ...MediaFragment
      }
      content {
        ... on ComponentBlockImageText {
          ...ImageTextFragment
        }
        ... on ComponentBlockStatistics {
          ...StatisticsFragment
        }
        ... on ComponentSectionTestimonialCarousel {
          ...TestimonialCarouselFragment
        }
        ... on ComponentSectionServices {
          ...ServicesFragment
        }
        ... on ComponentSectionRecirculation {
          ...RecirculationFragment
        }
        ... on ComponentSectionCaseStudyFeatures {
          ...CaseStudyFeaturesFragment
        }
        ... on ComponentSectionBrands {
          ...BrandsFragment
        }
        ... on ComponentSectionResources {
          ...ResourcesFragment
        }
        ... on ComponentSectionBenefits {
          ...BenefitsFragment
        }
      }
      seoFields {
        ...SEOFragment
      }
    }
  }
  ${MEDIA_FRAGMENT}
  ${IMAGE_TEXT_FRAGMENT}
  ${STATISTICS_FRAGMENT}
  ${SECTION.TESTIMONIAL_CAROUSEL_FRAGMENT}
  ${SECTION.SERVICES_FRAGMENT}
  ${SECTION.RECIRCULATION_FRAGMENT}
  ${SECTION.CASE_STUDY_FEATURES_FRAGMENT}
  ${SECTION.BRANDS_FRAGMENT}
  ${SECTION.RESOURCES_FRAGMENT}
  ${SECTION.BENEFITS_FRAGMENT}
  ${SEO_FRAGMENT}
`;
