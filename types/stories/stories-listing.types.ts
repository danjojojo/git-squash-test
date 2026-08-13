import {
  StoriesListingQuery,
  StoriesListingFragmentFragment,
} from "@/lib/graphql/generated/graphql";

export type Story = NonNullable<StoriesListingQuery["stories"][number]>;

export interface Filter {
  value: string;
  label: string;
}

export interface StoryCardProps {
  story: Story;
  href: string;
  openLinkInNewTab: boolean;
  className?: string;
}

export interface StoriesListingServerProps {
  data: StoriesListingFragmentFragment;
}

export interface StoriesListingProps {
  initialStories: StoriesListingQuery["stories"];
  featuredStorySlug: string | null;
  categoryOptions: Filter[];
  typesOptions: Filter[];
  openLinkInNewTab: boolean;
  isMobile: boolean;
}

export interface UseStoriesListingProps {
  initialStories: StoriesListingQuery["stories"];
  isMobile: boolean;
  featuredStorySlug: string | null;
}
