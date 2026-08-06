"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { DropdownFilter } from "@/components/ui/dropdown-filter";
import { resolveMediaUrl } from "@/lib/url.util";
import { fetchStoriesListing } from "@/app/actions/stories.action";
import { useSiteSettings } from "@/contexts/site-settings.context";
import type { StoriesListingQuery } from "@/lib/graphql/generated/graphql";

type Story = NonNullable<StoriesListingQuery["stories"][number]>;

const DESKTOP_LIMIT = 9;
const MOBILE_LIMIT = 6;

type Props = {
  initialStories: StoriesListingQuery["stories"];
  featuredStorySlug: string | null;
  categoryOptions: { value: string; label: string }[];
  typesOptions: { value: string; label: string }[];
  openLinkInNewTab: boolean;
  isMobile: boolean;
};

export function StoryCard({
  story,
  href,
  openLinkInNewTab,
}: {
  story: Story;
  href: string;
  openLinkInNewTab: boolean;
}) {
  return (
    <Link
      href={href}
      target={openLinkInNewTab ? "_blank" : undefined}
      className="group border-card-stroke bg-ac-white flex flex-col border"
    >
      {story.featuredImage?.url && (
        <div className="relative aspect-[555/312] w-full shrink-0 overflow-hidden">
          <Image
            src={resolveMediaUrl(story.featuredImage.url)}
            alt={story.featuredImage.alternativeText ?? story.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 33vw"
          />
        </div>
      )}
      <div className="flex flex-1 items-start justify-between gap-4 px-4 pt-4 pb-4">
        <div className="flex min-w-0 flex-col gap-4">
          {story.category?.name && (
            <p className="universal-overline text-dark-gray uppercase">
              {story.category.name}
            </p>
          )}
          <p className="mobile-label-s lg:desktop-label-s text-deep-blue line-clamp-3 lg:h-[87px]">
            {story.title}
          </p>
        </div>
        <div className="border-ayala-blue text-ayala-blue group-hover:bg-ayala-blue group-hover:text-ac-white mt-1 flex shrink-0 items-center justify-center rounded-full border p-2">
          <ArrowRight className="size-8" strokeWidth={1} />
        </div>
      </div>
    </Link>
  );
}

export function StoriesListingClient({
  initialStories,
  featuredStorySlug,
  categoryOptions,
  typesOptions,
  openLinkInNewTab,
  isMobile,
}: Props) {
  const settings = useSiteSettings();
  const storiesRoute = settings?.storiesRoute?.slug ?? "stories";

  const limit = isMobile ? MOBILE_LIMIT : DESKTOP_LIMIT;

  const [selectedType, setSelectedType] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [visibleCount, setVisibleCount] = useState(limit);

  const activeType = selectedType || null;
  const activeCategory = selectedCategory || null;

  const { data: stories = initialStories, isFetching } = useQuery({
    queryKey: ["stories", activeCategory, activeType],
    queryFn: () =>
      fetchStoriesListing(activeCategory, activeType, featuredStorySlug),
    initialData:
      activeCategory === null && activeType === null
        ? initialStories
        : undefined,
    // staleTime: 60 * 1000,
  });

  const visibleStories = stories
    .filter(Boolean)
    .slice(0, visibleCount) as Story[];
  const hasMore = visibleCount < stories.filter(Boolean).length;

  function handleTypeChange(value: string) {
    setSelectedType(value);
    setVisibleCount(limit);
  }

  function handleCategoryChange(value: string) {
    setSelectedCategory(value);
    setVisibleCount(limit);
  }

  function handleLoadMore() {
    setVisibleCount((prev) => prev + limit);
  }

  return (
    <>
      {/* Filters */}
      <div className="flex flex-col gap-4">
        <h2 className="universal-overline text-dark-gray uppercase">Filters</h2>
        <div className="flex flex-col gap-3 lg:flex-row">
          {typesOptions.length > 0 && (
            <DropdownFilter
              label="Type"
              options={typesOptions}
              value={selectedType}
              onChange={handleTypeChange}
              placeholder="All"
            />
          )}
          {categoryOptions.length > 0 && (
            <DropdownFilter
              label="Category"
              options={categoryOptions}
              value={selectedCategory}
              onChange={handleCategoryChange}
              placeholder="All"
            />
          )}
        </div>
      </div>

      {/* Grid */}
      <div
        className={`grid grid-cols-1 gap-5 lg:grid-cols-3 ${isFetching ? "opacity-60 transition-opacity" : ""}`}
      >
        {visibleStories.map((story) => (
          <StoryCard
            key={story.slug}
            story={story}
            href={`/${storiesRoute}/${story.slug}`}
            openLinkInNewTab={openLinkInNewTab}
          />
        ))}
      </div>

      {/* Load More */}
      {hasMore && (
        <div className="flex justify-center">
          <button
            onClick={handleLoadMore}
            className="border-ayala-blue text-ayala-blue universal-button-l flex cursor-pointer items-center gap-2 rounded-full border px-6 py-3"
          >
            Load More Stories
            <ChevronDown className="size-5" />
          </button>
        </div>
      )}
    </>
  );
}
