import { gql } from "graphql-tag";
import * as HERO from "@/lib/graphql/fragments/heroFragments";
import * as BLOCK from "@/lib/graphql/fragments/blockFragments";
import * as SECTION from "@/lib/graphql/fragments/sectionFragments";
import * as CAREER from "@/lib/graphql/fragments/careerFragments";
import * as STORIES from "@/lib/graphql/fragments/storiesFragments";
import { ARTICLE_CONTENT_FRAGMENT } from "./articleFragments";

export const CONTACT_US_PAGE_CONTENT = gql`
  fragment ContactUsPageContentFragment on PageContactUsContentDynamicZone {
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
  ${HERO.SECONDARY_HERO_FRAGMENT}
  ${SECTION.CONTACT_US_FRAGMENT}
  ${SECTION.OFFICES_FRAGMENT}
  ${SECTION.REDIRECTION_FRAGMENT}
`;

export const CAREERS_PAGE_CONTENT = gql`
  fragment CareersPageContentFragment on PageCareersContentDynamicZone {
    __typename
    ... on ComponentHeroSecondaryHero {
      ...SecondaryHeroFragment
    }
    ... on ComponentBlockImageTextItems {
      ...ImageTextItemsFragment
    }
    ... on ComponentBlockImageText {
      ...ImageTextFragment
    }
    ... on ComponentCareersJobListing {
      ...JobListingFragment
    }
    ... on ComponentSectionTestimonialCarousel {
      ...TestimonialCarouselFragment
    }
    ... on ComponentSectionVideos {
      ...VideosFragment
    }
    ... on ComponentSectionRedirection {
      ...RedirectionFragment
    }
    ... on ComponentSectionImageSlides {
      ...ImageSlidesFragment
    }
  }
  ${HERO.SECONDARY_HERO_FRAGMENT}
  ${BLOCK.IMAGE_TEXT_ITEMS_FRAGMENT}
  ${BLOCK.IMAGE_TEXT_FRAGMENT}
  ${CAREER.JOB_LISTING_FRAGMENT}
  ${SECTION.TESTIMONIAL_CAROUSEL_FRAGMENT}
  ${SECTION.VIDEOS_FRAGMENT}
  ${SECTION.REDIRECTION_FRAGMENT}
  ${SECTION.IMAGE_SLIDES_FRAGMENT}
`;

export const ABOUT_US_PAGE_CONTENT = gql`
  fragment AboutUsPageContentFragment on PageAboutUsContentDynamicZone {
    __typename
    ... on ComponentHeroSecondaryHero {
      ...SecondaryHeroFragment
    }
    ... on ComponentBlockFixedImageText {
      ...FixedImageTextFragment
    }
    ... on ComponentSectionCredentials {
      ...CredentialsFragment
    }
    ... on ComponentSectionBenefits {
      ...BenefitsFragment
    }
    ... on ComponentSectionLogos {
      ...LogosFragment
    }
    ... on ComponentSectionOfficers {
      ...OfficersFragment
    }
    ... on ComponentSectionCareers {
      ...CareersFragment
    }
    ... on ComponentSectionMap {
      ...MapFragment
    }
  }
  ${HERO.SECONDARY_HERO_FRAGMENT}
  ${BLOCK.FIXED_IMAGE_TEXT_FRAGMENT}
  ${SECTION.CREDENTIALS_FRAGMENT}
  ${SECTION.BENEFITS_FRAGMENT}
  ${SECTION.LOGOS_FRAGMENT}
  ${SECTION.OFFICERS_FRAGMENT}
  ${SECTION.CAREERS_FRAGMENT}
  ${SECTION.MAP_FRAGMENT}
`;

export const STORIES_PAGE_CONTENT = gql`
  fragment StoriesPageContentFragment on PageStoriesContentDynamicZone {
    __typename
    ... on ComponentHeroSecondaryHero {
      ...SecondaryHeroFragment
    }
    ... on ComponentSectionVideos {
      ...VideosFragment
    }
    ... on ComponentStoriesStoriesListing {
      ...StoriesListingFragment
    }
    ... on ComponentSectionMap {
      ...MapFragment
    }
  }
  ${HERO.SECONDARY_HERO_FRAGMENT}
  ${SECTION.VIDEOS_FRAGMENT}
  ${STORIES.STORIES_LISTING_FRAGMENT}
  ${SECTION.MAP_FRAGMENT}
`;

export const INDUSTRIES_PAGE_CONTENT = gql`
  fragment IndustriesPageContentFragment on PageIndustriesContentDynamicZone {
    __typename
    ... on ComponentHeroSecondaryHero {
      ...SecondaryHeroFragment
    }
    ... on ComponentBlockImageText {
      ...ImageTextFragment
    }
    ... on ComponentSectionRedirection {
      ...RedirectionFragment
    }
    ... on ComponentSectionExpertise {
      ...ExpertiseFragment
    }
    ... on ComponentSectionCaseStudyFeatures {
      ...CaseStudyFeaturesFragment
    }
    ... on ComponentSectionResources {
      ...ResourcesFragment
    }
  }
  ${HERO.SECONDARY_HERO_FRAGMENT}
  ${BLOCK.IMAGE_TEXT_FRAGMENT}
  ${SECTION.REDIRECTION_FRAGMENT}
  ${SECTION.EXPERTISE_FRAGMENT}
  ${SECTION.CASE_STUDY_FEATURES_FRAGMENT}
  ${SECTION.RESOURCES_FRAGMENT}
`;

export const SERVICES_PAGE_CONTENT = gql`
  fragment ServicesPageContentFragment on PageServicesContentDynamicZone {
    __typename
    ... on ComponentHeroSecondaryHero {
      ...SecondaryHeroFragment
    }
    ... on ComponentBlockStatistics {
      ...StatisticsFragment
    }
    ... on ComponentBlockImageText {
      ...ImageTextFragment
    }
    ... on ComponentSectionResources {
      ...ResourcesFragment
    }
    ... on ComponentSectionRedirection {
      ...RedirectionFragment
    }
    ... on ComponentSectionVideos {
      ...VideosFragment
    }
    ... on ComponentSectionServices {
      ...ServicesFragment
    }
    ... on ComponentSectionMap {
      ...MapFragment
    }
    ... on ComponentSectionBenefits {
      ...BenefitsFragment 
    }
  }
  ${HERO.SECONDARY_HERO_FRAGMENT}
  ${BLOCK.STATISTICS_FRAGMENT}
  ${BLOCK.IMAGE_TEXT_FRAGMENT}
  ${SECTION.RESOURCES_FRAGMENT}
  ${SECTION.REDIRECTION_FRAGMENT}
  ${SECTION.VIDEOS_FRAGMENT}
  ${SECTION.SERVICES_FRAGMENT}
  ${SECTION.MAP_FRAGMENT}
  ${SECTION.BENEFITS_FRAGMENT}
`;

export const HOME_PAGE_CONTENT = gql`
  fragment HomePageContentFragment on PageHomeContentDynamicZone {
    ... on ComponentHeroPrimaryHero {
      ...PrimaryHeroFragment
    }
    ... on ComponentSectionFeaturedStories {
      ...FeaturedStoriesFragment
    }
    ... on ComponentBlockStatistics {
      ...StatisticsFragment
    }
    ... on ComponentSectionCareers {
      ...CareersFragment
    }
    ... on ComponentSectionServices {
      ...ServicesFragment
    }
    ... on ComponentSectionIndustries {
      ...IndustriesFragment
    }
    ... on ComponentBlockCutoutTextLightTrail {
      ...CutoutTextLightTrailFragment
    }
    ... on ComponentSectionLogos {
      ...LogosFragment
    }
    ... on ComponentStoriesMoreStories {
      ...MoreStoriesFragment
    }
    ... on ComponentSectionReels {
      ...ReelsFragment
    }
    ... on ComponentSectionMap {
      ...MapFragment
    }
  }
  ${HERO.PRIMARY_HERO_FRAGMENT}
  ${SECTION.FEATURED_STORIES_FRAGMENT}
  ${BLOCK.STATISTICS_FRAGMENT}
  ${SECTION.CAREERS_FRAGMENT}
  ${SECTION.SERVICES_FRAGMENT}
  ${SECTION.INDUSTRIES_FRAGMENT}
  ${BLOCK.CUTOUT_TEXT_LIGHT_TRAIL_FRAGMENT}
  ${SECTION.LOGOS_FRAGMENT}
  ${STORIES.MORE_STORIES_FRAGMENT}
  ${SECTION.REELS_FRAGMENT}
  ${SECTION.MAP_FRAGMENT}
`;

export const UTILITY_PAGE_CONTENT = gql`
  fragment UtilityPageContentFragment on PageUtilityContentDynamicZone {
    ... on ComponentHeroUtilityHero {
      ...UtilityHeroFragment
    }
    ... on ComponentArticleArticleContent {
      ...ArticleContentFragment
    }
    ... on ComponentBlockImageText {
      ...ImageTextFragment
    }
    ... on ComponentSectionResources {
      ...ResourcesFragment
    }
  }
  ${ARTICLE_CONTENT_FRAGMENT}
  ${HERO.UTILITY_HERO_FRAGMENT}
  ${BLOCK.IMAGE_TEXT_FRAGMENT}
  ${SECTION.RESOURCES_FRAGMENT}
`;
