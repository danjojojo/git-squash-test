import { gql } from "graphql-tag";
import { LINK_FRAGMENT, SEO_FRAGMENT } from "../fragments/globalFragments";
import { TITLE_SUBTITLE_FRAGMENT } from "../fragments/textFragments";

export const JOB_POSTING_LISTING_QUERY = gql`
  query JobPostings(
    $status: PublicationStatus
    $categoryName: String
    $exclude: String
    $start: Int
    $limit: Int
  ) {
    jobPostings_connection(
      status: $status
      filters: {
        category: { name: { eqi: $categoryName } }
        closeApplications: { eq: false }
        or: { slug: { not: { eqi: $exclude } } }
      }
      sort: ["publishedDate:DESC", "publishedAt:DESC"]
      pagination: { start: $start, limit: $limit }
    ) {
      nodes {
        category {
          name
        }
        title
        slug
        location
        employmentType {
          name
        }
        seniorityLevel {
          name
        }
      }
      pageInfo {
        total
      }
    }
  }
`;

export const JOB_POSTING_CATEGORIES_QUERY = gql`
  query JobPostingsCategories($status: PublicationStatus) {
    jobPostingsCategories(status: $status) {
      name
    }
  }
`;

export const JOB_LISTING_SHOWN_CATEGORIES_QUERY = gql`
  query JobListingShownCategories($status: PublicationStatus, $slug: String) {
    pages(status: $status, filters: { slug: { eqi: $slug } }) {
      careersContent {
        ... on ComponentCareersJobListing {
          __typename
          shownCategories(pagination: { limit: 25 }) {
            name
          }
        }
      }
    }
  }
`;

export const JOB_POSTING_IS_OPEN_QUERY = gql`
  query JobPostingIsOpen($documentId: ID!) {
    jobPosting(documentId: $documentId) {
      closeApplications
    }
  }
`;

export const JOB_POSTING_QUERY = gql`
  query JobPosting($status: PublicationStatus, $slug: String) {
    jobPostings(
      status: $status
      filters: { slug: { eqi: $slug }, closeApplications: { eq: false } }
    ) {
      __typename
      documentId
      company
      category {
        name
      }
      title
      slug
      location
      employmentType {
        name
      }
      seniorityLevel {
        name
      }
      jobRequirements {
        overline
        content
      }
      closeApplications
      seoFields {
        ...SEOFragment
      }
    }
  }
  ${SEO_FRAGMENT}
`;

export const JOB_POSTING_FORM_QUERY = gql`
  query JobPostingForm($status: PublicationStatus) {
    jobPostingForm(status: $status) {
      text {
        ...TitleSubtitleFragment
      }
      privacyPolicyLink {
        ...LinkFragment
      }
      termsAndConditionLink {
        ...LinkFragment
      }
      ctaLabel
      disclaimer
    }
  }
  ${TITLE_SUBTITLE_FRAGMENT}
  ${LINK_FRAGMENT}
`;
