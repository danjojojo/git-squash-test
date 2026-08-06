import type { NotFoundPageQuery } from "@/lib/graphql/generated/graphql";

type NotFoundQuickLinks = NonNullable<
  NonNullable<NotFoundPageQuery["notFoundPage"]>["quickLinks"]
>;

export type QuickLinksData = NotFoundQuickLinks;

export type QuickLinksItem = NonNullable<
  NonNullable<NotFoundQuickLinks["pages"]>[number]
>;

export type QuickLinksProps = {
  data?: QuickLinksData | null;
  backgroundImageUrl: string;
  backgroundImageAlt?: string;
};

export type QuickLinkRow = {
  item: QuickLinksItem;
  title?: string;
  url?: string;
  className?: string;
};
