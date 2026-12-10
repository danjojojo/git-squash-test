import { gql } from "graphql-tag";

export const REEL_FRAGMENT = gql`
  fragment ReelFragment on ComponentSocialsReel {
    url
    title
  }
`;
