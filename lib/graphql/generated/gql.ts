/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  fragment CutoutTextLightTrailFragment on ComponentBlockCutoutTextLightTrail {\n    __typename\n    id\n    text {\n      ...TitleSubtitleFragment\n    }\n    cutoutImage {\n      ...MediaFragment\n    }\n    alignment\n  }\n  \n  \n": typeof types.CutoutTextLightTrailFragmentFragmentDoc,
    "\n  fragment GalleryMarqueeFragment on ComponentBlockGalleryMarquee {\n    __typename\n    id\n    gallery {\n      id\n      image {\n        ...MediaFragment\n      }\n      title\n      caption\n    }\n  }\n  \n": typeof types.GalleryMarqueeFragmentFragmentDoc,
    "\n  fragment ImageTextFragment on ComponentBlockImageText {\n    __typename\n    id\n    text {\n      ...OptionalOverlineTitleSubtitleFragment\n    }\n    addCta\n    cta {\n      ...CTAFragment\n    }\n    imageAsBackground\n    featuredImage {\n      ...MediaFragment\n    }\n  }\n  \n  \n  \n": typeof types.ImageTextFragmentFragmentDoc,
    "\n  fragment ImageTextItemsFragment on ComponentBlockImageTextItems {\n    __typename\n    id\n    text {\n      ...OverlineTitleFragment\n    }\n    featuredImage {\n      ...MediaFragment\n    }\n    items {\n      ...CardIconFragment\n    }\n  }\n  \n  \n  \n": typeof types.ImageTextItemsFragmentFragmentDoc,
    "\n  fragment StatisticsFragment on ComponentBlockStatistics {\n    __typename\n    id\n    stat {\n      ...TitleSubtitleFragment\n    }\n    backgroundColor\n  }\n  \n": typeof types.StatisticsFragmentFragmentDoc,
    "\n  fragment VideoTextFragment on ComponentBlockVideoText {\n    __typename\n    id\n    video {\n      ...MediaFragment\n    }\n    text {\n      ...TitleSubtitleFragment\n    }\n  }\n  \n  \n": typeof types.VideoTextFragmentFragmentDoc,
    "\n  fragment CardFragment on ComponentCardCard {\n    __typename\n    id\n    text {\n      ...OptionalOverlineTitleSubtitleFragment\n    }\n    cta {\n      ...CTAFragment\n    }\n  }\n  \n  \n": typeof types.CardFragmentFragmentDoc,
    "\n  fragment CardIconFragment on ComponentCardCardIcon {\n    __typename\n    id\n    text {\n      ...TitleSubtitleFragment\n    }\n    icon\n  }\n  \n": typeof types.CardIconFragmentFragmentDoc,
    "\n  fragment CardImageFragment on ComponentCardCardImage {\n    __typename\n    id\n    text {\n      ...OverlineTitleSubtitleFragment\n    }\n    cta {\n      ...CTAFragment\n    }\n    image {\n      ...MediaFragment\n    }\n  }\n  \n  \n  \n": typeof types.CardImageFragmentFragmentDoc,
    "\n  fragment FeaturedRedirectionFragment on ComponentCardFeaturedRedirection {\n    __typename\n    id\n    variant\n    type\n    service {\n      title\n      slug\n      excerpt\n    }\n    industry {\n      title\n      slug\n      excerpt\n    }\n    ctaLabel\n  }\n  \n": typeof types.FeaturedRedirectionFragmentFragmentDoc,
    "\n  fragment PageFragment on Page {\n    __typename\n    title\n    slug\n  }\n": typeof types.PageFragmentFragmentDoc,
    "\n  fragment PageForHeaderFragment on Page {\n    title\n    slug\n    headerMegaMenu {\n      hasDropdownMenu\n      content\n    }\n  }\n": typeof types.PageForHeaderFragmentFragmentDoc,
    "\n  fragment ServiceFragment on Service {\n    title\n    slug\n  }\n": typeof types.ServiceFragmentFragmentDoc,
    "\n  fragment IndustryFragment on Industry {\n    title\n    slug\n  }\n": typeof types.IndustryFragmentFragmentDoc,
    "\n  fragment ContactInfoFragment on ComponentContentContactInfo {\n    __typename\n    id\n    text {\n      ...OverlineTitleFragment\n    }\n  }\n  \n": typeof types.ContactInfoFragmentFragmentDoc,
    "\n  fragment ContactUsFormFragment on ComponentContentContactUsForm {\n    __typename\n    id\n    text {\n      ...TitleSubtitleFragment\n    }\n    ctaLabel\n    privacyPolicyLink {\n      ...LinkFragment\n    }\n    termsAndConditionLink {\n      ...LinkFragment\n    }\n  }\n  \n  \n": typeof types.ContactUsFormFragmentFragmentDoc,
    "\n  fragment GalleryFragment on ComponentContentGallery {\n    __typename\n    id\n    image {\n      ...MediaFragment\n    }\n    title\n    caption\n  }\n  \n": typeof types.GalleryFragmentFragmentDoc,
    "\n  fragment QuickLinkFragment on ComponentContentQuickLink {\n    __typename\n    id\n    title\n    page {\n      ...PageFragment\n    }\n  }\n  \n": typeof types.QuickLinkFragmentFragmentDoc,
    "\n  fragment MediaFragment on UploadFile {\n    alternativeText\n    url\n    height\n    width\n  }\n": typeof types.MediaFragmentFragmentDoc,
    "\n  fragment LinkFragment on ComponentGlobalLink {\n    newTab\n    redirectionType\n    url\n    page {\n      slug\n    }\n  }\n": typeof types.LinkFragmentFragmentDoc,
    "\n  fragment CTAFragment on ComponentGlobalCta {\n    label\n    link {\n      ...LinkFragment\n    }\n    variant\n  }\n\n  \n": typeof types.CtaFragmentFragmentDoc,
    "\n  fragment SEOFragment on ComponentGlobalSeo {\n    metaTitle\n    metaDescription\n    metaImage {\n      ...MediaFragment\n    }\n    canonicalUrl\n    robots {\n      index\n      follow\n    }\n  }\n  \n": typeof types.SeoFragmentFragmentDoc,
    "\n  fragment PrimaryHeroFragment on ComponentHeroPrimaryHero {\n    __typename\n    id\n    text {\n      ...TitleSubtitleTaglineFragment\n    }\n    cta {\n      ...CTAFragment\n    }\n    backgroundImage {\n      ...MediaFragment\n    }\n    certifications {\n      title\n      logo {\n        ...MediaFragment\n      }\n    }\n  }\n  \n  \n  \n": typeof types.PrimaryHeroFragmentFragmentDoc,
    "\n  fragment SecondaryHeroFragment on ComponentHeroSecondaryHero {\n    __typename\n    id\n    text {\n      ...OverlineTitleSubtitleFragment\n    }\n    backgroundColor\n  }\n  \n": typeof types.SecondaryHeroFragmentFragmentDoc,
    "\n  fragment ContactUsFragment on ComponentSectionContactUs {\n    __typename\n    id\n    contactInfo {\n      ...ContactInfoFragment\n    }\n    contactUsForm {\n      ...ContactUsFormFragment\n    }\n  }\n  \n  \n": typeof types.ContactUsFragmentFragmentDoc,
    "\n  fragment OfficesFragment on ComponentSectionOffices {\n    __typename\n    id\n    text {\n      ...OverlineTitleFragment\n    }\n    offices {\n      type {\n        name\n      }\n      title\n      location\n      contactNumber\n    }\n  }\n  \n": typeof types.OfficesFragmentFragmentDoc,
    "\n  fragment RedirectionFragment on ComponentSectionRedirection {\n    __typename\n    id\n    text {\n      ...OverlineTitleSubtitleFragment\n    }\n    cta {\n      ...CTAFragment\n    }\n    featuredImage {\n      ...MediaFragment\n    }  \n    featuredRedirection {\n      ...FeaturedRedirectionFragment\n    }\n  }\n  \n  \n  \n  \n": typeof types.RedirectionFragmentFragmentDoc,
    "\n  fragment OptionalOverlineTitleSubtitleFragment on ComponentTextOptionalOverlineTitleSubtitle {\n    addOverline\n    overline\n    title\n    subtitle\n  }\n": typeof types.OptionalOverlineTitleSubtitleFragmentFragmentDoc,
    "\n  fragment OverlineTitleFragment on ComponentTextOverlineTitle {\n    overline\n    title\n  }\n": typeof types.OverlineTitleFragmentFragmentDoc,
    "\n  fragment OverlineTitleSubtitleFragment on ComponentTextOverlineTitleSubtitle {\n    overline\n    title\n    subtitle\n  }\n": typeof types.OverlineTitleSubtitleFragmentFragmentDoc,
    "\n  fragment TitleSubtitleFragment on ComponentTextTitleSubtitle {\n    title\n    subtitle\n  }\n": typeof types.TitleSubtitleFragmentFragmentDoc,
    "\n  fragment TitleSubtitleTaglineFragment on ComponentTextTitleSubtitleTagline {\n    title\n    subtitle\n    tagline\n  }\n": typeof types.TitleSubtitleTaglineFragmentFragmentDoc,
    "\n  mutation ContactUs($data: ContactUsSubmissionInput!) {\n    createContactUsSubmission(data: $data) {\n      completeName\n      emailAddress\n      mobileNumber\n      linkedInProfile\n      serviceOfInterest\n      message\n    }\n  }\n": typeof types.ContactUsDocument,
    "\n  query Header {\n    header {\n      logoColored {\n        ...MediaFragment\n      }\n      logoLight {\n        ...MediaFragment\n      }\n      cta {\n        ...CTAFragment\n      }\n      pages {\n        ...PageForHeaderFragment\n      }\n    }\n  }\n  \n  \n  \n": typeof types.HeaderDocument,
    "\n  query Footer {\n    footer {\n      text {\n        ...OverlineTitleFragment\n      }\n      cta {\n        ...CTAFragment\n      }\n      pagesTitle\n      pages {\n        ...PageFragment\n      }\n      servicesTitle\n      services {\n        ...ServiceFragment\n      }\n      logo {\n        ...MediaFragment\n      }\n      copyright\n      privacyPolicyPage {\n        ...PageFragment\n      }\n      termsOfServicePage {\n        ...PageFragment\n      }\n      cookieSettingsPage {\n        ...PageFragment\n      }\n    }\n  }\n  \n  \n  \n  \n  \n": typeof types.FooterDocument,
    "\n  query NotFoundPage {\n    notFoundPage {\n      header {\n        ...OverlineTitleSubtitleFragment\n      }\n      cta {\n        ...CTAFragment\n      }\n      quickLinks {\n        text {\n          ...OverlineTitleFragment\n        }\n        pages {\n          title\n          page {\n            ...PageFragment\n          }\n        }\n        featuredImage {\n          ...MediaFragment\n        }\n      }\n    }\n  }\n  \n  \n  \n  \n  \n": typeof types.NotFoundPageDocument,
    "\n  query ServicesTabs {\n    services {\n      title\n      slug\n    }\n  }\n": typeof types.ServicesTabsDocument,
    "\n  query IndustriesTabs {\n    industries {\n      title\n      slug\n    }\n  }\n": typeof types.IndustriesTabsDocument,
    "\n  query Socials {\n    social {\n      facebook\n      instagram\n      tiktok\n      linkedIn\n    }\n  }\n": typeof types.SocialsDocument,
    "\n  query ContactInfo {\n    contactInfo {\n      info {\n        ...TitleSubtitleFragment\n      }\n    }\n  }\n  \n": typeof types.ContactInfoDocument,
    "\n  query SiteSettings {\n    siteSetting {\n      homepage {\n        ...PageFragment\n      }\n      favicon {\n        ...MediaFragment\n      }\n      servicesRoute {\n        ...PageFragment\n      }\n      industriesRoute {\n        ...PageFragment\n      }\n      storiesRoute {\n        ...PageFragment\n      }\n      jobPostingsRoute {\n        ...PageFragment\n      }\n    }\n  }\n  \n  \n": typeof types.SiteSettingsDocument,
    "\n  query Page($status: PublicationStatus, $slug: String) {\n    pages(status: $status, filters: { slug: { eqi: $slug } }) {\n      __typename\n      title\n      slug\n      template\n      contactUsContent {\n        __typename\n        ... on ComponentHeroSecondaryHero {\n          ...SecondaryHeroFragment\n        }\n        ... on ComponentSectionContactUs {\n          ...ContactUsFragment\n        }\n        ... on ComponentSectionOffices {\n          ...OfficesFragment\n        }\n        ... on ComponentSectionRedirection {\n          ...RedirectionFragment\n        }\n      }\n    }\n  }\n  \n  \n  \n  \n": typeof types.PageDocument,
    "\n  query PageSEO($status: PublicationStatus, $slug: String) {\n    pages(status: $status, filters: { slug: { eqi: $slug } }) {\n      seoFields {\n        ...SEOFragment\n      }\n    }\n  }\n  \n": typeof types.PageSeoDocument,
};
const documents: Documents = {
    "\n  fragment CutoutTextLightTrailFragment on ComponentBlockCutoutTextLightTrail {\n    __typename\n    id\n    text {\n      ...TitleSubtitleFragment\n    }\n    cutoutImage {\n      ...MediaFragment\n    }\n    alignment\n  }\n  \n  \n": types.CutoutTextLightTrailFragmentFragmentDoc,
    "\n  fragment GalleryMarqueeFragment on ComponentBlockGalleryMarquee {\n    __typename\n    id\n    gallery {\n      id\n      image {\n        ...MediaFragment\n      }\n      title\n      caption\n    }\n  }\n  \n": types.GalleryMarqueeFragmentFragmentDoc,
    "\n  fragment ImageTextFragment on ComponentBlockImageText {\n    __typename\n    id\n    text {\n      ...OptionalOverlineTitleSubtitleFragment\n    }\n    addCta\n    cta {\n      ...CTAFragment\n    }\n    imageAsBackground\n    featuredImage {\n      ...MediaFragment\n    }\n  }\n  \n  \n  \n": types.ImageTextFragmentFragmentDoc,
    "\n  fragment ImageTextItemsFragment on ComponentBlockImageTextItems {\n    __typename\n    id\n    text {\n      ...OverlineTitleFragment\n    }\n    featuredImage {\n      ...MediaFragment\n    }\n    items {\n      ...CardIconFragment\n    }\n  }\n  \n  \n  \n": types.ImageTextItemsFragmentFragmentDoc,
    "\n  fragment StatisticsFragment on ComponentBlockStatistics {\n    __typename\n    id\n    stat {\n      ...TitleSubtitleFragment\n    }\n    backgroundColor\n  }\n  \n": types.StatisticsFragmentFragmentDoc,
    "\n  fragment VideoTextFragment on ComponentBlockVideoText {\n    __typename\n    id\n    video {\n      ...MediaFragment\n    }\n    text {\n      ...TitleSubtitleFragment\n    }\n  }\n  \n  \n": types.VideoTextFragmentFragmentDoc,
    "\n  fragment CardFragment on ComponentCardCard {\n    __typename\n    id\n    text {\n      ...OptionalOverlineTitleSubtitleFragment\n    }\n    cta {\n      ...CTAFragment\n    }\n  }\n  \n  \n": types.CardFragmentFragmentDoc,
    "\n  fragment CardIconFragment on ComponentCardCardIcon {\n    __typename\n    id\n    text {\n      ...TitleSubtitleFragment\n    }\n    icon\n  }\n  \n": types.CardIconFragmentFragmentDoc,
    "\n  fragment CardImageFragment on ComponentCardCardImage {\n    __typename\n    id\n    text {\n      ...OverlineTitleSubtitleFragment\n    }\n    cta {\n      ...CTAFragment\n    }\n    image {\n      ...MediaFragment\n    }\n  }\n  \n  \n  \n": types.CardImageFragmentFragmentDoc,
    "\n  fragment FeaturedRedirectionFragment on ComponentCardFeaturedRedirection {\n    __typename\n    id\n    variant\n    type\n    service {\n      title\n      slug\n      excerpt\n    }\n    industry {\n      title\n      slug\n      excerpt\n    }\n    ctaLabel\n  }\n  \n": types.FeaturedRedirectionFragmentFragmentDoc,
    "\n  fragment PageFragment on Page {\n    __typename\n    title\n    slug\n  }\n": types.PageFragmentFragmentDoc,
    "\n  fragment PageForHeaderFragment on Page {\n    title\n    slug\n    headerMegaMenu {\n      hasDropdownMenu\n      content\n    }\n  }\n": types.PageForHeaderFragmentFragmentDoc,
    "\n  fragment ServiceFragment on Service {\n    title\n    slug\n  }\n": types.ServiceFragmentFragmentDoc,
    "\n  fragment IndustryFragment on Industry {\n    title\n    slug\n  }\n": types.IndustryFragmentFragmentDoc,
    "\n  fragment ContactInfoFragment on ComponentContentContactInfo {\n    __typename\n    id\n    text {\n      ...OverlineTitleFragment\n    }\n  }\n  \n": types.ContactInfoFragmentFragmentDoc,
    "\n  fragment ContactUsFormFragment on ComponentContentContactUsForm {\n    __typename\n    id\n    text {\n      ...TitleSubtitleFragment\n    }\n    ctaLabel\n    privacyPolicyLink {\n      ...LinkFragment\n    }\n    termsAndConditionLink {\n      ...LinkFragment\n    }\n  }\n  \n  \n": types.ContactUsFormFragmentFragmentDoc,
    "\n  fragment GalleryFragment on ComponentContentGallery {\n    __typename\n    id\n    image {\n      ...MediaFragment\n    }\n    title\n    caption\n  }\n  \n": types.GalleryFragmentFragmentDoc,
    "\n  fragment QuickLinkFragment on ComponentContentQuickLink {\n    __typename\n    id\n    title\n    page {\n      ...PageFragment\n    }\n  }\n  \n": types.QuickLinkFragmentFragmentDoc,
    "\n  fragment MediaFragment on UploadFile {\n    alternativeText\n    url\n    height\n    width\n  }\n": types.MediaFragmentFragmentDoc,
    "\n  fragment LinkFragment on ComponentGlobalLink {\n    newTab\n    redirectionType\n    url\n    page {\n      slug\n    }\n  }\n": types.LinkFragmentFragmentDoc,
    "\n  fragment CTAFragment on ComponentGlobalCta {\n    label\n    link {\n      ...LinkFragment\n    }\n    variant\n  }\n\n  \n": types.CtaFragmentFragmentDoc,
    "\n  fragment SEOFragment on ComponentGlobalSeo {\n    metaTitle\n    metaDescription\n    metaImage {\n      ...MediaFragment\n    }\n    canonicalUrl\n    robots {\n      index\n      follow\n    }\n  }\n  \n": types.SeoFragmentFragmentDoc,
    "\n  fragment PrimaryHeroFragment on ComponentHeroPrimaryHero {\n    __typename\n    id\n    text {\n      ...TitleSubtitleTaglineFragment\n    }\n    cta {\n      ...CTAFragment\n    }\n    backgroundImage {\n      ...MediaFragment\n    }\n    certifications {\n      title\n      logo {\n        ...MediaFragment\n      }\n    }\n  }\n  \n  \n  \n": types.PrimaryHeroFragmentFragmentDoc,
    "\n  fragment SecondaryHeroFragment on ComponentHeroSecondaryHero {\n    __typename\n    id\n    text {\n      ...OverlineTitleSubtitleFragment\n    }\n    backgroundColor\n  }\n  \n": types.SecondaryHeroFragmentFragmentDoc,
    "\n  fragment ContactUsFragment on ComponentSectionContactUs {\n    __typename\n    id\n    contactInfo {\n      ...ContactInfoFragment\n    }\n    contactUsForm {\n      ...ContactUsFormFragment\n    }\n  }\n  \n  \n": types.ContactUsFragmentFragmentDoc,
    "\n  fragment OfficesFragment on ComponentSectionOffices {\n    __typename\n    id\n    text {\n      ...OverlineTitleFragment\n    }\n    offices {\n      type {\n        name\n      }\n      title\n      location\n      contactNumber\n    }\n  }\n  \n": types.OfficesFragmentFragmentDoc,
    "\n  fragment RedirectionFragment on ComponentSectionRedirection {\n    __typename\n    id\n    text {\n      ...OverlineTitleSubtitleFragment\n    }\n    cta {\n      ...CTAFragment\n    }\n    featuredImage {\n      ...MediaFragment\n    }  \n    featuredRedirection {\n      ...FeaturedRedirectionFragment\n    }\n  }\n  \n  \n  \n  \n": types.RedirectionFragmentFragmentDoc,
    "\n  fragment OptionalOverlineTitleSubtitleFragment on ComponentTextOptionalOverlineTitleSubtitle {\n    addOverline\n    overline\n    title\n    subtitle\n  }\n": types.OptionalOverlineTitleSubtitleFragmentFragmentDoc,
    "\n  fragment OverlineTitleFragment on ComponentTextOverlineTitle {\n    overline\n    title\n  }\n": types.OverlineTitleFragmentFragmentDoc,
    "\n  fragment OverlineTitleSubtitleFragment on ComponentTextOverlineTitleSubtitle {\n    overline\n    title\n    subtitle\n  }\n": types.OverlineTitleSubtitleFragmentFragmentDoc,
    "\n  fragment TitleSubtitleFragment on ComponentTextTitleSubtitle {\n    title\n    subtitle\n  }\n": types.TitleSubtitleFragmentFragmentDoc,
    "\n  fragment TitleSubtitleTaglineFragment on ComponentTextTitleSubtitleTagline {\n    title\n    subtitle\n    tagline\n  }\n": types.TitleSubtitleTaglineFragmentFragmentDoc,
    "\n  mutation ContactUs($data: ContactUsSubmissionInput!) {\n    createContactUsSubmission(data: $data) {\n      completeName\n      emailAddress\n      mobileNumber\n      linkedInProfile\n      serviceOfInterest\n      message\n    }\n  }\n": types.ContactUsDocument,
    "\n  query Header {\n    header {\n      logoColored {\n        ...MediaFragment\n      }\n      logoLight {\n        ...MediaFragment\n      }\n      cta {\n        ...CTAFragment\n      }\n      pages {\n        ...PageForHeaderFragment\n      }\n    }\n  }\n  \n  \n  \n": types.HeaderDocument,
    "\n  query Footer {\n    footer {\n      text {\n        ...OverlineTitleFragment\n      }\n      cta {\n        ...CTAFragment\n      }\n      pagesTitle\n      pages {\n        ...PageFragment\n      }\n      servicesTitle\n      services {\n        ...ServiceFragment\n      }\n      logo {\n        ...MediaFragment\n      }\n      copyright\n      privacyPolicyPage {\n        ...PageFragment\n      }\n      termsOfServicePage {\n        ...PageFragment\n      }\n      cookieSettingsPage {\n        ...PageFragment\n      }\n    }\n  }\n  \n  \n  \n  \n  \n": types.FooterDocument,
    "\n  query NotFoundPage {\n    notFoundPage {\n      header {\n        ...OverlineTitleSubtitleFragment\n      }\n      cta {\n        ...CTAFragment\n      }\n      quickLinks {\n        text {\n          ...OverlineTitleFragment\n        }\n        pages {\n          title\n          page {\n            ...PageFragment\n          }\n        }\n        featuredImage {\n          ...MediaFragment\n        }\n      }\n    }\n  }\n  \n  \n  \n  \n  \n": types.NotFoundPageDocument,
    "\n  query ServicesTabs {\n    services {\n      title\n      slug\n    }\n  }\n": types.ServicesTabsDocument,
    "\n  query IndustriesTabs {\n    industries {\n      title\n      slug\n    }\n  }\n": types.IndustriesTabsDocument,
    "\n  query Socials {\n    social {\n      facebook\n      instagram\n      tiktok\n      linkedIn\n    }\n  }\n": types.SocialsDocument,
    "\n  query ContactInfo {\n    contactInfo {\n      info {\n        ...TitleSubtitleFragment\n      }\n    }\n  }\n  \n": types.ContactInfoDocument,
    "\n  query SiteSettings {\n    siteSetting {\n      homepage {\n        ...PageFragment\n      }\n      favicon {\n        ...MediaFragment\n      }\n      servicesRoute {\n        ...PageFragment\n      }\n      industriesRoute {\n        ...PageFragment\n      }\n      storiesRoute {\n        ...PageFragment\n      }\n      jobPostingsRoute {\n        ...PageFragment\n      }\n    }\n  }\n  \n  \n": types.SiteSettingsDocument,
    "\n  query Page($status: PublicationStatus, $slug: String) {\n    pages(status: $status, filters: { slug: { eqi: $slug } }) {\n      __typename\n      title\n      slug\n      template\n      contactUsContent {\n        __typename\n        ... on ComponentHeroSecondaryHero {\n          ...SecondaryHeroFragment\n        }\n        ... on ComponentSectionContactUs {\n          ...ContactUsFragment\n        }\n        ... on ComponentSectionOffices {\n          ...OfficesFragment\n        }\n        ... on ComponentSectionRedirection {\n          ...RedirectionFragment\n        }\n      }\n    }\n  }\n  \n  \n  \n  \n": types.PageDocument,
    "\n  query PageSEO($status: PublicationStatus, $slug: String) {\n    pages(status: $status, filters: { slug: { eqi: $slug } }) {\n      seoFields {\n        ...SEOFragment\n      }\n    }\n  }\n  \n": types.PageSeoDocument,
};

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = gql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function gql(source: string): unknown;

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment CutoutTextLightTrailFragment on ComponentBlockCutoutTextLightTrail {\n    __typename\n    id\n    text {\n      ...TitleSubtitleFragment\n    }\n    cutoutImage {\n      ...MediaFragment\n    }\n    alignment\n  }\n  \n  \n"): (typeof documents)["\n  fragment CutoutTextLightTrailFragment on ComponentBlockCutoutTextLightTrail {\n    __typename\n    id\n    text {\n      ...TitleSubtitleFragment\n    }\n    cutoutImage {\n      ...MediaFragment\n    }\n    alignment\n  }\n  \n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment GalleryMarqueeFragment on ComponentBlockGalleryMarquee {\n    __typename\n    id\n    gallery {\n      id\n      image {\n        ...MediaFragment\n      }\n      title\n      caption\n    }\n  }\n  \n"): (typeof documents)["\n  fragment GalleryMarqueeFragment on ComponentBlockGalleryMarquee {\n    __typename\n    id\n    gallery {\n      id\n      image {\n        ...MediaFragment\n      }\n      title\n      caption\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment ImageTextFragment on ComponentBlockImageText {\n    __typename\n    id\n    text {\n      ...OptionalOverlineTitleSubtitleFragment\n    }\n    addCta\n    cta {\n      ...CTAFragment\n    }\n    imageAsBackground\n    featuredImage {\n      ...MediaFragment\n    }\n  }\n  \n  \n  \n"): (typeof documents)["\n  fragment ImageTextFragment on ComponentBlockImageText {\n    __typename\n    id\n    text {\n      ...OptionalOverlineTitleSubtitleFragment\n    }\n    addCta\n    cta {\n      ...CTAFragment\n    }\n    imageAsBackground\n    featuredImage {\n      ...MediaFragment\n    }\n  }\n  \n  \n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment ImageTextItemsFragment on ComponentBlockImageTextItems {\n    __typename\n    id\n    text {\n      ...OverlineTitleFragment\n    }\n    featuredImage {\n      ...MediaFragment\n    }\n    items {\n      ...CardIconFragment\n    }\n  }\n  \n  \n  \n"): (typeof documents)["\n  fragment ImageTextItemsFragment on ComponentBlockImageTextItems {\n    __typename\n    id\n    text {\n      ...OverlineTitleFragment\n    }\n    featuredImage {\n      ...MediaFragment\n    }\n    items {\n      ...CardIconFragment\n    }\n  }\n  \n  \n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment StatisticsFragment on ComponentBlockStatistics {\n    __typename\n    id\n    stat {\n      ...TitleSubtitleFragment\n    }\n    backgroundColor\n  }\n  \n"): (typeof documents)["\n  fragment StatisticsFragment on ComponentBlockStatistics {\n    __typename\n    id\n    stat {\n      ...TitleSubtitleFragment\n    }\n    backgroundColor\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment VideoTextFragment on ComponentBlockVideoText {\n    __typename\n    id\n    video {\n      ...MediaFragment\n    }\n    text {\n      ...TitleSubtitleFragment\n    }\n  }\n  \n  \n"): (typeof documents)["\n  fragment VideoTextFragment on ComponentBlockVideoText {\n    __typename\n    id\n    video {\n      ...MediaFragment\n    }\n    text {\n      ...TitleSubtitleFragment\n    }\n  }\n  \n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment CardFragment on ComponentCardCard {\n    __typename\n    id\n    text {\n      ...OptionalOverlineTitleSubtitleFragment\n    }\n    cta {\n      ...CTAFragment\n    }\n  }\n  \n  \n"): (typeof documents)["\n  fragment CardFragment on ComponentCardCard {\n    __typename\n    id\n    text {\n      ...OptionalOverlineTitleSubtitleFragment\n    }\n    cta {\n      ...CTAFragment\n    }\n  }\n  \n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment CardIconFragment on ComponentCardCardIcon {\n    __typename\n    id\n    text {\n      ...TitleSubtitleFragment\n    }\n    icon\n  }\n  \n"): (typeof documents)["\n  fragment CardIconFragment on ComponentCardCardIcon {\n    __typename\n    id\n    text {\n      ...TitleSubtitleFragment\n    }\n    icon\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment CardImageFragment on ComponentCardCardImage {\n    __typename\n    id\n    text {\n      ...OverlineTitleSubtitleFragment\n    }\n    cta {\n      ...CTAFragment\n    }\n    image {\n      ...MediaFragment\n    }\n  }\n  \n  \n  \n"): (typeof documents)["\n  fragment CardImageFragment on ComponentCardCardImage {\n    __typename\n    id\n    text {\n      ...OverlineTitleSubtitleFragment\n    }\n    cta {\n      ...CTAFragment\n    }\n    image {\n      ...MediaFragment\n    }\n  }\n  \n  \n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment FeaturedRedirectionFragment on ComponentCardFeaturedRedirection {\n    __typename\n    id\n    variant\n    type\n    service {\n      title\n      slug\n      excerpt\n    }\n    industry {\n      title\n      slug\n      excerpt\n    }\n    ctaLabel\n  }\n  \n"): (typeof documents)["\n  fragment FeaturedRedirectionFragment on ComponentCardFeaturedRedirection {\n    __typename\n    id\n    variant\n    type\n    service {\n      title\n      slug\n      excerpt\n    }\n    industry {\n      title\n      slug\n      excerpt\n    }\n    ctaLabel\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment PageFragment on Page {\n    __typename\n    title\n    slug\n  }\n"): (typeof documents)["\n  fragment PageFragment on Page {\n    __typename\n    title\n    slug\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment PageForHeaderFragment on Page {\n    title\n    slug\n    headerMegaMenu {\n      hasDropdownMenu\n      content\n    }\n  }\n"): (typeof documents)["\n  fragment PageForHeaderFragment on Page {\n    title\n    slug\n    headerMegaMenu {\n      hasDropdownMenu\n      content\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment ServiceFragment on Service {\n    title\n    slug\n  }\n"): (typeof documents)["\n  fragment ServiceFragment on Service {\n    title\n    slug\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment IndustryFragment on Industry {\n    title\n    slug\n  }\n"): (typeof documents)["\n  fragment IndustryFragment on Industry {\n    title\n    slug\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment ContactInfoFragment on ComponentContentContactInfo {\n    __typename\n    id\n    text {\n      ...OverlineTitleFragment\n    }\n  }\n  \n"): (typeof documents)["\n  fragment ContactInfoFragment on ComponentContentContactInfo {\n    __typename\n    id\n    text {\n      ...OverlineTitleFragment\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment ContactUsFormFragment on ComponentContentContactUsForm {\n    __typename\n    id\n    text {\n      ...TitleSubtitleFragment\n    }\n    ctaLabel\n    privacyPolicyLink {\n      ...LinkFragment\n    }\n    termsAndConditionLink {\n      ...LinkFragment\n    }\n  }\n  \n  \n"): (typeof documents)["\n  fragment ContactUsFormFragment on ComponentContentContactUsForm {\n    __typename\n    id\n    text {\n      ...TitleSubtitleFragment\n    }\n    ctaLabel\n    privacyPolicyLink {\n      ...LinkFragment\n    }\n    termsAndConditionLink {\n      ...LinkFragment\n    }\n  }\n  \n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment GalleryFragment on ComponentContentGallery {\n    __typename\n    id\n    image {\n      ...MediaFragment\n    }\n    title\n    caption\n  }\n  \n"): (typeof documents)["\n  fragment GalleryFragment on ComponentContentGallery {\n    __typename\n    id\n    image {\n      ...MediaFragment\n    }\n    title\n    caption\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment QuickLinkFragment on ComponentContentQuickLink {\n    __typename\n    id\n    title\n    page {\n      ...PageFragment\n    }\n  }\n  \n"): (typeof documents)["\n  fragment QuickLinkFragment on ComponentContentQuickLink {\n    __typename\n    id\n    title\n    page {\n      ...PageFragment\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment MediaFragment on UploadFile {\n    alternativeText\n    url\n    height\n    width\n  }\n"): (typeof documents)["\n  fragment MediaFragment on UploadFile {\n    alternativeText\n    url\n    height\n    width\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment LinkFragment on ComponentGlobalLink {\n    newTab\n    redirectionType\n    url\n    page {\n      slug\n    }\n  }\n"): (typeof documents)["\n  fragment LinkFragment on ComponentGlobalLink {\n    newTab\n    redirectionType\n    url\n    page {\n      slug\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment CTAFragment on ComponentGlobalCta {\n    label\n    link {\n      ...LinkFragment\n    }\n    variant\n  }\n\n  \n"): (typeof documents)["\n  fragment CTAFragment on ComponentGlobalCta {\n    label\n    link {\n      ...LinkFragment\n    }\n    variant\n  }\n\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment SEOFragment on ComponentGlobalSeo {\n    metaTitle\n    metaDescription\n    metaImage {\n      ...MediaFragment\n    }\n    canonicalUrl\n    robots {\n      index\n      follow\n    }\n  }\n  \n"): (typeof documents)["\n  fragment SEOFragment on ComponentGlobalSeo {\n    metaTitle\n    metaDescription\n    metaImage {\n      ...MediaFragment\n    }\n    canonicalUrl\n    robots {\n      index\n      follow\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment PrimaryHeroFragment on ComponentHeroPrimaryHero {\n    __typename\n    id\n    text {\n      ...TitleSubtitleTaglineFragment\n    }\n    cta {\n      ...CTAFragment\n    }\n    backgroundImage {\n      ...MediaFragment\n    }\n    certifications {\n      title\n      logo {\n        ...MediaFragment\n      }\n    }\n  }\n  \n  \n  \n"): (typeof documents)["\n  fragment PrimaryHeroFragment on ComponentHeroPrimaryHero {\n    __typename\n    id\n    text {\n      ...TitleSubtitleTaglineFragment\n    }\n    cta {\n      ...CTAFragment\n    }\n    backgroundImage {\n      ...MediaFragment\n    }\n    certifications {\n      title\n      logo {\n        ...MediaFragment\n      }\n    }\n  }\n  \n  \n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment SecondaryHeroFragment on ComponentHeroSecondaryHero {\n    __typename\n    id\n    text {\n      ...OverlineTitleSubtitleFragment\n    }\n    backgroundColor\n  }\n  \n"): (typeof documents)["\n  fragment SecondaryHeroFragment on ComponentHeroSecondaryHero {\n    __typename\n    id\n    text {\n      ...OverlineTitleSubtitleFragment\n    }\n    backgroundColor\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment ContactUsFragment on ComponentSectionContactUs {\n    __typename\n    id\n    contactInfo {\n      ...ContactInfoFragment\n    }\n    contactUsForm {\n      ...ContactUsFormFragment\n    }\n  }\n  \n  \n"): (typeof documents)["\n  fragment ContactUsFragment on ComponentSectionContactUs {\n    __typename\n    id\n    contactInfo {\n      ...ContactInfoFragment\n    }\n    contactUsForm {\n      ...ContactUsFormFragment\n    }\n  }\n  \n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment OfficesFragment on ComponentSectionOffices {\n    __typename\n    id\n    text {\n      ...OverlineTitleFragment\n    }\n    offices {\n      type {\n        name\n      }\n      title\n      location\n      contactNumber\n    }\n  }\n  \n"): (typeof documents)["\n  fragment OfficesFragment on ComponentSectionOffices {\n    __typename\n    id\n    text {\n      ...OverlineTitleFragment\n    }\n    offices {\n      type {\n        name\n      }\n      title\n      location\n      contactNumber\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment RedirectionFragment on ComponentSectionRedirection {\n    __typename\n    id\n    text {\n      ...OverlineTitleSubtitleFragment\n    }\n    cta {\n      ...CTAFragment\n    }\n    featuredImage {\n      ...MediaFragment\n    }  \n    featuredRedirection {\n      ...FeaturedRedirectionFragment\n    }\n  }\n  \n  \n  \n  \n"): (typeof documents)["\n  fragment RedirectionFragment on ComponentSectionRedirection {\n    __typename\n    id\n    text {\n      ...OverlineTitleSubtitleFragment\n    }\n    cta {\n      ...CTAFragment\n    }\n    featuredImage {\n      ...MediaFragment\n    }  \n    featuredRedirection {\n      ...FeaturedRedirectionFragment\n    }\n  }\n  \n  \n  \n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment OptionalOverlineTitleSubtitleFragment on ComponentTextOptionalOverlineTitleSubtitle {\n    addOverline\n    overline\n    title\n    subtitle\n  }\n"): (typeof documents)["\n  fragment OptionalOverlineTitleSubtitleFragment on ComponentTextOptionalOverlineTitleSubtitle {\n    addOverline\n    overline\n    title\n    subtitle\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment OverlineTitleFragment on ComponentTextOverlineTitle {\n    overline\n    title\n  }\n"): (typeof documents)["\n  fragment OverlineTitleFragment on ComponentTextOverlineTitle {\n    overline\n    title\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment OverlineTitleSubtitleFragment on ComponentTextOverlineTitleSubtitle {\n    overline\n    title\n    subtitle\n  }\n"): (typeof documents)["\n  fragment OverlineTitleSubtitleFragment on ComponentTextOverlineTitleSubtitle {\n    overline\n    title\n    subtitle\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment TitleSubtitleFragment on ComponentTextTitleSubtitle {\n    title\n    subtitle\n  }\n"): (typeof documents)["\n  fragment TitleSubtitleFragment on ComponentTextTitleSubtitle {\n    title\n    subtitle\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment TitleSubtitleTaglineFragment on ComponentTextTitleSubtitleTagline {\n    title\n    subtitle\n    tagline\n  }\n"): (typeof documents)["\n  fragment TitleSubtitleTaglineFragment on ComponentTextTitleSubtitleTagline {\n    title\n    subtitle\n    tagline\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation ContactUs($data: ContactUsSubmissionInput!) {\n    createContactUsSubmission(data: $data) {\n      completeName\n      emailAddress\n      mobileNumber\n      linkedInProfile\n      serviceOfInterest\n      message\n    }\n  }\n"): (typeof documents)["\n  mutation ContactUs($data: ContactUsSubmissionInput!) {\n    createContactUsSubmission(data: $data) {\n      completeName\n      emailAddress\n      mobileNumber\n      linkedInProfile\n      serviceOfInterest\n      message\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query Header {\n    header {\n      logoColored {\n        ...MediaFragment\n      }\n      logoLight {\n        ...MediaFragment\n      }\n      cta {\n        ...CTAFragment\n      }\n      pages {\n        ...PageForHeaderFragment\n      }\n    }\n  }\n  \n  \n  \n"): (typeof documents)["\n  query Header {\n    header {\n      logoColored {\n        ...MediaFragment\n      }\n      logoLight {\n        ...MediaFragment\n      }\n      cta {\n        ...CTAFragment\n      }\n      pages {\n        ...PageForHeaderFragment\n      }\n    }\n  }\n  \n  \n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query Footer {\n    footer {\n      text {\n        ...OverlineTitleFragment\n      }\n      cta {\n        ...CTAFragment\n      }\n      pagesTitle\n      pages {\n        ...PageFragment\n      }\n      servicesTitle\n      services {\n        ...ServiceFragment\n      }\n      logo {\n        ...MediaFragment\n      }\n      copyright\n      privacyPolicyPage {\n        ...PageFragment\n      }\n      termsOfServicePage {\n        ...PageFragment\n      }\n      cookieSettingsPage {\n        ...PageFragment\n      }\n    }\n  }\n  \n  \n  \n  \n  \n"): (typeof documents)["\n  query Footer {\n    footer {\n      text {\n        ...OverlineTitleFragment\n      }\n      cta {\n        ...CTAFragment\n      }\n      pagesTitle\n      pages {\n        ...PageFragment\n      }\n      servicesTitle\n      services {\n        ...ServiceFragment\n      }\n      logo {\n        ...MediaFragment\n      }\n      copyright\n      privacyPolicyPage {\n        ...PageFragment\n      }\n      termsOfServicePage {\n        ...PageFragment\n      }\n      cookieSettingsPage {\n        ...PageFragment\n      }\n    }\n  }\n  \n  \n  \n  \n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query NotFoundPage {\n    notFoundPage {\n      header {\n        ...OverlineTitleSubtitleFragment\n      }\n      cta {\n        ...CTAFragment\n      }\n      quickLinks {\n        text {\n          ...OverlineTitleFragment\n        }\n        pages {\n          title\n          page {\n            ...PageFragment\n          }\n        }\n        featuredImage {\n          ...MediaFragment\n        }\n      }\n    }\n  }\n  \n  \n  \n  \n  \n"): (typeof documents)["\n  query NotFoundPage {\n    notFoundPage {\n      header {\n        ...OverlineTitleSubtitleFragment\n      }\n      cta {\n        ...CTAFragment\n      }\n      quickLinks {\n        text {\n          ...OverlineTitleFragment\n        }\n        pages {\n          title\n          page {\n            ...PageFragment\n          }\n        }\n        featuredImage {\n          ...MediaFragment\n        }\n      }\n    }\n  }\n  \n  \n  \n  \n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query ServicesTabs {\n    services {\n      title\n      slug\n    }\n  }\n"): (typeof documents)["\n  query ServicesTabs {\n    services {\n      title\n      slug\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query IndustriesTabs {\n    industries {\n      title\n      slug\n    }\n  }\n"): (typeof documents)["\n  query IndustriesTabs {\n    industries {\n      title\n      slug\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query Socials {\n    social {\n      facebook\n      instagram\n      tiktok\n      linkedIn\n    }\n  }\n"): (typeof documents)["\n  query Socials {\n    social {\n      facebook\n      instagram\n      tiktok\n      linkedIn\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query ContactInfo {\n    contactInfo {\n      info {\n        ...TitleSubtitleFragment\n      }\n    }\n  }\n  \n"): (typeof documents)["\n  query ContactInfo {\n    contactInfo {\n      info {\n        ...TitleSubtitleFragment\n      }\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query SiteSettings {\n    siteSetting {\n      homepage {\n        ...PageFragment\n      }\n      favicon {\n        ...MediaFragment\n      }\n      servicesRoute {\n        ...PageFragment\n      }\n      industriesRoute {\n        ...PageFragment\n      }\n      storiesRoute {\n        ...PageFragment\n      }\n      jobPostingsRoute {\n        ...PageFragment\n      }\n    }\n  }\n  \n  \n"): (typeof documents)["\n  query SiteSettings {\n    siteSetting {\n      homepage {\n        ...PageFragment\n      }\n      favicon {\n        ...MediaFragment\n      }\n      servicesRoute {\n        ...PageFragment\n      }\n      industriesRoute {\n        ...PageFragment\n      }\n      storiesRoute {\n        ...PageFragment\n      }\n      jobPostingsRoute {\n        ...PageFragment\n      }\n    }\n  }\n  \n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query Page($status: PublicationStatus, $slug: String) {\n    pages(status: $status, filters: { slug: { eqi: $slug } }) {\n      __typename\n      title\n      slug\n      template\n      contactUsContent {\n        __typename\n        ... on ComponentHeroSecondaryHero {\n          ...SecondaryHeroFragment\n        }\n        ... on ComponentSectionContactUs {\n          ...ContactUsFragment\n        }\n        ... on ComponentSectionOffices {\n          ...OfficesFragment\n        }\n        ... on ComponentSectionRedirection {\n          ...RedirectionFragment\n        }\n      }\n    }\n  }\n  \n  \n  \n  \n"): (typeof documents)["\n  query Page($status: PublicationStatus, $slug: String) {\n    pages(status: $status, filters: { slug: { eqi: $slug } }) {\n      __typename\n      title\n      slug\n      template\n      contactUsContent {\n        __typename\n        ... on ComponentHeroSecondaryHero {\n          ...SecondaryHeroFragment\n        }\n        ... on ComponentSectionContactUs {\n          ...ContactUsFragment\n        }\n        ... on ComponentSectionOffices {\n          ...OfficesFragment\n        }\n        ... on ComponentSectionRedirection {\n          ...RedirectionFragment\n        }\n      }\n    }\n  }\n  \n  \n  \n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query PageSEO($status: PublicationStatus, $slug: String) {\n    pages(status: $status, filters: { slug: { eqi: $slug } }) {\n      seoFields {\n        ...SEOFragment\n      }\n    }\n  }\n  \n"): (typeof documents)["\n  query PageSEO($status: PublicationStatus, $slug: String) {\n    pages(status: $status, filters: { slug: { eqi: $slug } }) {\n      seoFields {\n        ...SEOFragment\n      }\n    }\n  }\n  \n"];

export function gql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;