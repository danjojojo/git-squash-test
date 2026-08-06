import Link from "next/link";
import { FooterBottomBarProps } from "@/types/layout/footer.types";

export function Credits(props: FooterBottomBarProps) {
  return (
    <div className="border-ac-white/20 mt-8 flex flex-wrap items-center gap-6 border-t pt-8 max-lg:flex-col max-lg:items-start max-lg:gap-4">
      {props.copyright && (
        <p className="universal-body-m text-ac-white">{props.copyright}</p>
      )}
      {props.privacyPolicyPage && (
        <Link
          href={`/${props.privacyPolicyPage.slug}`}
          className="universal-body-m text-ac-white hover:text-light-blue focus-visible:ring-ac-white rounded underline transition-colors outline-none focus-visible:ring-2"
        >
          {props.privacyPolicyPage.title}
        </Link>
      )}
      {props.termsOfServicePage && (
        <Link
          href={`/${props.termsOfServicePage.slug}`}
          className="universal-body-m text-ac-white hover:text-light-blue focus-visible:ring-ac-white rounded underline transition-colors outline-none focus-visible:ring-2"
        >
          {props.termsOfServicePage.title}
        </Link>
      )}
      {props.cookieSettingsPage && (
        <Link
          href={`/${props.cookieSettingsPage.slug}`}
          className="universal-body-m text-ac-white hover:text-light-blue focus-visible:ring-ac-white rounded underline transition-colors outline-none focus-visible:ring-2"
        >
          {props.cookieSettingsPage.title}
        </Link>
      )}
    </div>
  );
}
