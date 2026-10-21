import { MoreStoriesFragmentFragment } from "@/lib/graphql/generated/graphql";

export interface MoreStoriesProps {
  data: MoreStoriesFragmentFragment;
  slug?: string;
}

export type Stories = Exclude<
  MoreStoriesFragmentFragment["stories"],
  "excerpt"
>;

export interface MoreStoriesClientProps {
  stories: Stories;
  openLinkInNewTab: boolean;
  text: MoreStoriesFragmentFragment["text"];
  cta: MoreStoriesFragmentFragment["cta"];
}
