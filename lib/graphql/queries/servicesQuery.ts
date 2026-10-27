import { gql } from "graphql-tag";
import { MEDIA_FRAGMENT, SEO_FRAGMENT } from "../fragments/globalFragments";
import * as BLOCK from "@/lib/graphql/fragments/blockFragments";
import * as SECTION from "@/lib/graphql/fragments/sectionFragments";
import { MORE_STORIES_FRAGMENT } from "../fragments/storiesFragments";

export const SERVICES_LISTING_QUERY = gql`
  query ServicesListing(
    $status: PublicationStatus
    $limit: Int
    $exclude: String
  ) {
    services(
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
      featureOverline
      questionOverline
    }
  }
  ${MEDIA_FRAGMENT}
`;

export const SERVICE_QUERY = gql`
  query Service($status: PublicationStatus, $slug: String) {
    services(filters: { slug: { eqi: $slug } }, status: $status) {
      __typename
      overline
      title
      slug
      excerpt
      featuredImage {
        ...MediaFragment
      }
      content {
        ... on ComponentSectionAccreditation {
          ...AccreditationFragment
        }
        ... on ComponentBlockImageText {
          ...ImageTextFragment
        }
        ... on ComponentSectionBenefits {
          ...BenefitsFragment
        }
        ... on ComponentSectionIndustries {
          ...IndustriesFragment
        }
        ... on ComponentSectionResources {
          ...ResourcesFragment
        }
        ... on ComponentSectionCaseStudies {
          ...CaseStudiesFragment
        }
        ... on ComponentSectionProcess {
          ...ProcessFragment
        }
        ... on ComponentSectionBrands {
          ...BrandsFragment
        }
        ... on ComponentSectionSubSolutions {
          ...SubSolutionsFragment
        }
        ... on ComponentSectionRecirculation {
          ...RecirculationFragment
        }
        ... on ComponentBlockGalleryMarquee {
          ...GalleryMarqueeFragment
        }
        ... on ComponentSectionMap {
          ...MapFragment
        }
        ... on ComponentStoriesMoreStories {
          ...MoreStoriesFragment
        }
        ... on ComponentBlockStatistics {
          ...StatisticsFragment
        }
        ... on ComponentSectionSubSolutionsWysiwyg {
          ...SubSolutionsWysiwygFragment
        }
      }
      seoFields {
        ...SEOFragment
      }
    }
  }
  ${MEDIA_FRAGMENT}
  ${SECTION.ACCREDITATION_FRAGMENT}
  ${BLOCK.IMAGE_TEXT_FRAGMENT}
  ${SECTION.BENEFITS_FRAGMENT}
  ${SECTION.INDUSTRIES_FRAGMENT}
  ${SECTION.RESOURCES_FRAGMENT}
  ${SECTION.CASE_STUDIES_FRAGMENT}
  ${SECTION.PROCESS_FRAGMENT}
  ${SECTION.BRANDS_FRAGMENT}
  ${SECTION.SUB_SOLUTIONS_FRAGMENT}
  ${SECTION.RECIRCULATION_FRAGMENT}
  ${BLOCK.GALLERY_MARQUEE_FRAGMENT}
  ${SECTION.MAP_FRAGMENT}
  ${MORE_STORIES_FRAGMENT}
  ${BLOCK.STATISTICS_FRAGMENT}
  ${SECTION.SUB_SOLUTIONS_WYSIWYG_FRAGMENT}
  ${SEO_FRAGMENT}
`;
