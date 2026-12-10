import { gql } from "graphql-tag";

export const MEDIA_FRAGMENT = gql`
  fragment MediaFragment on UploadFile {
    alternativeText
    url
    height
    width
    mime
    formats
  }
`;

export const LINK_FRAGMENT = gql`
  fragment LinkFragment on ComponentGlobalLink {
    newTab
    redirectionType
    url
    page {
      slug
    }
    downloadUrl
  }
`;

export const CTA_FRAGMENT = gql`
  fragment CTAFragment on ComponentGlobalCta {
    label
    link {
      ...LinkFragment
    }
  }

  ${LINK_FRAGMENT}
`;

export const SEO_FRAGMENT = gql`
  fragment SEOFragment on ComponentGlobalSeo {
    metaTitle
    metaDescription
    metaImage {
      ...MediaFragment
    }
    canonicalUrl
    robots {
      index
      follow
    }
  }
  ${MEDIA_FRAGMENT}
`;
