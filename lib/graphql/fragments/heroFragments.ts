import { gql } from "graphql-tag";
import * as GLOBAL from "./globalFragments";
import * as TEXT from "./textFragments";

export const PRIMARY_HERO_FRAGMENT = gql`
  fragment PrimaryHeroFragment on ComponentHeroPrimaryHero {
    __typename
    id
    text {
      ...TitleSubtitleTaglineFragment
    }
    cta {
      ...CTAFragment
    }
    backgroundMedia {
      ...MediaFragment
    }
    certifications {
      title
      logo {
        ...MediaFragment
      }
    }
  }
  ${TEXT.TITLE_SUBTITLE_TAGLINE_FRAGMENT}
  ${GLOBAL.CTA_FRAGMENT}
  ${GLOBAL.MEDIA_FRAGMENT}
`;

export const SECONDARY_HERO_FRAGMENT = gql`
  fragment SecondaryHeroFragment on ComponentHeroSecondaryHero {
    __typename
    id
    text {
      ...OverlineTitleSubtitleFragment
    }
  }
  ${TEXT.OVERLINE_TITLE_SUBTITLE_FRAGMENT}
`;

export const UTILITY_HERO_FRAGMENT = gql`
  fragment UtilityHeroFragment on ComponentHeroUtilityHero {
    __typename
    id
    text {
      overline
      title
    }
  }
`;
