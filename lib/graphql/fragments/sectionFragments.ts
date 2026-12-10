import { gql } from "graphql-tag";
import * as TEXT from "./textFragments";
import * as CONTENT from "./contentFragments";
import * as GLOBAL from "./globalFragments";
import * as CARD from "./cardFragments";
import * as COLLECTION from "./collectionFragments";
import * as SOCIAL from "./socialFragments";

export const CONTACT_US_FRAGMENT = gql`
  fragment ContactUsFragment on ComponentSectionContactUs {
    __typename
    id
    contactInfo {
      ...ContactInfoFragment
    }
    contactUsForm {
      ...ContactUsFormFragment
    }
  }
  ${CONTENT.CONTACT_INFO_FRAGMENT}
  ${CONTENT.CONTACT_US_FORM_FRAGMENT}
`;

export const OFFICES_FRAGMENT = gql`
  fragment OfficesFragment on ComponentSectionOffices {
    __typename
    id
    text {
      ...OverlineTitleFragment
    }
    offices {
      type {
        name
      }
      title
      location
      contactNumber
    }
  }
  ${TEXT.OVERLINE_TITLE_FRAGMENT}
`;

export const REDIRECTION_FRAGMENT = gql`
  fragment RedirectionFragment on ComponentSectionRedirection {
    __typename
    id
    text {
      ...OverlineTitleSubtitleFragment
    }
    cta {
      ...CTAFragment
    }
    featuredImage {
      ...MediaFragment
    }
    featuredRedirection {
      ...FeaturedRedirectionFragment
    }
  }
  ${TEXT.OVERLINE_TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.CTA_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
  ${CARD.FEATURED_REDIRECTION_FRAGMENT}
`;

export const TESTIMONIAL_CAROUSEL_FRAGMENT = gql`
  fragment TestimonialCarouselFragment on ComponentSectionTestimonialCarousel {
    __typename
    testimonials {
      testimony
      profilePicture {
        ...MediaFragment
      }
      name
      company
      role
    }
  }
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const VIDEOS_FRAGMENT = gql`
  fragment VideosFragment on ComponentSectionVideos {
    __typename
    text {
      ...OverlineTitleFragment
    }
    videos {
      video {
        ...MediaFragment
      }
      text {
        ...TitleSubtitleFragment
      }
      thumbnail {
        ...MediaFragment
      }
    }
  }
  ${TEXT.OVERLINE_TITLE_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
  ${TEXT.TITLE_SUBTITLE_FRAGMENT}
`;

export const ACCREDITATION_FRAGMENT = gql`
  fragment AccreditationFragment on ComponentSectionAccreditation {
    __typename
    text {
      ...OverlineTitleSubtitleFragment
    }
    certifications(pagination: { limit: 3 }) {
      logo {
        ...MediaFragment
      }
      title
      description
    }
  }
  ${TEXT.OVERLINE_TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const CREDENTIALS_FRAGMENT = gql`
  fragment CredentialsFragment on ComponentSectionCredentials {
    __typename
    text {
      ...TitleSubtitleFragment
    }
    certifications(pagination: { limit: 3 }) {
      title
      logo {
        ...MediaFragment
      }
    }
  }
  ${TEXT.TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const CERTIFICATION_FRAGMENT = gql`
  fragment CertificationFragment on ComponentSectionCertification {
    __typename
    text {
      ...TitleSubtitleFragment
    }
    certifications(pagination: { limit: 3 }) {
      logo {
        ...MediaFragment
      }
      title
      description
    }
  }
  ${TEXT.TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const BENEFITS_FRAGMENT = gql`
  fragment BenefitsFragment on ComponentSectionBenefits {
    __typename
    text {
      ...OverlineTitleSubtitleFragment
    }
    cards {
      ...CardIconFragment
    }
  }
  ${TEXT.OVERLINE_TITLE_SUBTITLE_FRAGMENT}
  ${CARD.CARD_ICON_FRAGMENT}
`;

export const LOGOS_FRAGMENT = gql`
  fragment LogosFragment on ComponentSectionLogos {
    __typename
    text {
      ...OverlineTitleFragment
    }
    brands(pagination: { limit: 20 }) {
      logo {
        ...MediaFragment
      }
      title
      url
    }
  }
  ${TEXT.OVERLINE_TITLE_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const OFFICERS_FRAGMENT = gql`
  fragment OfficersFragment on ComponentSectionOfficers {
    __typename
    text {
      ...OverlineTitleFragment
    }
    cta {
      ...CTAFragment
    }
    officers(pagination: { limit: 25 }) {
      ...OfficerFragment
    }
  }
  ${TEXT.OVERLINE_TITLE_FRAGMENT}
  ${GLOBAL.CTA_FRAGMENT}
  ${COLLECTION.OFFICER_FRAGMENT}
`;

export const CAREERS_FRAGMENT = gql`
  fragment CareersFragment on ComponentSectionCareers {
    __typename
    text {
      ...OverlineTitleSubtitleFragment
    }
    cta {
      ...CTAFragment
    }
    cutoutImage {
      ...MediaFragment
    }
    largeImageLeft {
      ...MediaFragment
    }
    largeImageRight {
      ...MediaFragment
    }
  }
  ${TEXT.OVERLINE_TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.CTA_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const EXPERTISE_FRAGMENT = gql`
  fragment ExpertiseFragment on ComponentSectionExpertise {
    __typename
    text {
      ...OverlineTitleSubtitleFragment
    }
    cta {
      ...CTAFragment
    }
    industries(pagination: { limit: 25 }) {
      ...IndustryFragment
    }
  }
  ${TEXT.OVERLINE_TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.CTA_FRAGMENT}
  ${COLLECTION.INDUSTRY_FRAGMENT}
`;

export const CASE_STUDY_FEATURES_FRAGMENT = gql`
  fragment CaseStudyFeaturesFragment on ComponentSectionCaseStudyFeatures {
    __typename
    text {
      ...OverlineTitleFragment
    }
    stories(pagination: { limit: 5 }) {
      ...StoryFragment
    }
    openLinkInNewTab
  }
  ${TEXT.OVERLINE_TITLE_FRAGMENT}
  ${COLLECTION.STORY_FRAGMENT}
`;

export const RESOURCES_FRAGMENT = gql`
  fragment ResourcesFragment on ComponentSectionResources {
    __typename
    text {
      ...OverlineTitleFragment
    }
    resources(pagination: { limit: 12 }) {
      title
      type
      file {
        ...MediaFragment
      }
    }
  }
  ${TEXT.OVERLINE_TITLE_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const SUB_SOLUTIONS_FRAGMENT = gql`
  fragment SubSolutionsFragment on ComponentSectionSubSolutions {
    __typename
    text {
      ...OverlineTitleSubtitleFragment
    }
    featuredImage {
      ...MediaFragment
    }
    solutions {
      ...TitleSubtitleFragment
    }
  }
  ${TEXT.OVERLINE_TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
  ${TEXT.TITLE_SUBTITLE_FRAGMENT}
`;

export const SUB_SOLUTIONS_WYSIWYG_FRAGMENT = gql`
  fragment SubSolutionsWysiwygFragment on ComponentSectionSubSolutionsWysiwyg {
    __typename
    text {
      ...OverlineTitleSubtitleFragment
    }
    featuredImage {
      ...MediaFragment
    }
    solutions {
      ...TitleWysiwygFragment
    }
  }
  ${TEXT.OVERLINE_TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
  ${TEXT.TITLE_WYSIWYG_FRAGMENT}
`;

export const INDUSTRIES_FRAGMENT = gql`
  fragment IndustriesFragment on ComponentSectionIndustries {
    __typename
    text {
      ...OverlineTitleFragment
    }
    cta {
      ...CTAFragment
    }
    industries {
      title
      slug
      featuredImage {
        ...MediaFragment
      }
    }
    openLinkInNewTab
  }
  ${TEXT.OVERLINE_TITLE_FRAGMENT}
  ${GLOBAL.CTA_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const PROCESS_FRAGMENT = gql`
  fragment ProcessFragment on ComponentSectionProcess {
    __typename
    text {
      ...OverlineTitleSubtitleFragment
    }
    processes {
      ...CardImageFragment
    }
  }
  ${TEXT.OVERLINE_TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.CTA_FRAGMENT}
  ${CARD.CARD_IMAGE_FRAGMENT}
`;

export const SERVICES_FRAGMENT = gql`
  fragment ServicesFragment on ComponentSectionServices {
    __typename
    text {
      ...OverlineTitleSubtitleFragment
    }
    cta {
      ...CTAFragment
    }
    services {
      title
      slug
      overline
      questionOverline
      featureOverline
      featuredImage {
        ...MediaFragment
      }
    }
    openLinkInNewTab
  }
  ${TEXT.OVERLINE_TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.CTA_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const BRANDS_FRAGMENT = gql`
  fragment BrandsFragment on ComponentSectionBrands {
    __typename
    text {
      ...OverlineTitleFragment
    }
    brands {
      overline
      title
      subtitle
      url
      logo {
        ...MediaFragment
      }
      dateIntegrated
      coreServices
      details
    }
  }
  ${TEXT.OVERLINE_TITLE_SUBTITLE_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const RECIRCULATION_FRAGMENT = gql`
  fragment RecirculationFragment on ComponentSectionRecirculation {
    __typename
    text {
      ...OverlineTitleFragment
    }
    cta {
      ...CTAFragment
    }
    content
    openLinkInNewTab
  }
  ${TEXT.OVERLINE_TITLE_FRAGMENT}
  ${GLOBAL.CTA_FRAGMENT}
`;

export const CASE_STUDIES_FRAGMENT = gql`
  fragment CaseStudiesFragment on ComponentSectionCaseStudies {
    __typename
    text {
      ...OverlineTitleFragment
    }
    featuredImage {
      ...MediaFragment
    }
    stories {
      title
      excerpt
      slug
    }
    openLinkInNewTab
  }
  ${TEXT.OVERLINE_TITLE_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const FEATURED_STORIES_FRAGMENT = gql`
  fragment FeaturedStoriesFragment on ComponentSectionFeaturedStories {
    __typename
    stories(pagination: { limit: 2 }) {
      category {
        name
      }
      title
      slug
      featuredImage {
        ...MediaFragment
      }
    }
    openLinkInNewTab
  }
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const REELS_FRAGMENT = gql`
  fragment ReelsFragment on ComponentSectionReels {
    __typename
    text {
      ...OverlineTitleFragment
    }
    reels {
      ...ReelFragment
    }
  }
  ${TEXT.OVERLINE_TITLE_FRAGMENT}
  ${SOCIAL.REEL_FRAGMENT}
`;

export const MAP_FRAGMENT = gql`
  fragment MapFragment on ComponentSectionMap {
    __typename
    text {
      ...OverlineTitleSubtitleFragment
    }
  }
  ${TEXT.OVERLINE_TITLE_SUBTITLE_FRAGMENT}
`;

export const IMAGE_SLIDES_FRAGMENT = gql`
  fragment ImageSlidesFragment on ComponentSectionImageSlides {
    __typename
    text {
      ...OverlineTitleFragment
    }
    imageSlides {
      ...ImageSlideFragment
    }
  }
  ${TEXT.OVERLINE_TITLE_FRAGMENT}
  ${CONTENT.IMAGE_SLIDE_FRAGMENT}
`;
