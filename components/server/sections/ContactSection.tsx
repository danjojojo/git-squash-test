import { Overline } from "@/components/shared/Overline";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { ContactForm } from "@/components/client/contact-us/ContactForm";
import { getContactInfo, getSocials } from "@/services/global.service";
import type { ContactSectionProps } from "@/types/sections/contact.types";
import { resolveLinkUrl } from "@/lib/url.util";

export async function ContactSection({ data }: ContactSectionProps) {
  const [contactInfoData, socials] = await Promise.all([
    getContactInfo(),
    getSocials(),
  ]);

  const { contactInfo, contactUsForm } = data;
  const infoItems = contactInfoData?.info?.filter(Boolean) ?? [];

  return (
    <section className="flex flex-col lg:flex-row">
      {/* Contact Info Panel — rendered below form on mobile, left on desktop */}
      <div className="bg-ayala-blue order-2 flex flex-col gap-10 px-4 py-10 lg:order-1 lg:shrink-0 lg:py-20 lg:pr-10 lg:pl-[133px]">
        <div className="flex flex-col gap-6">
          <Overline text={contactInfo?.text?.overline} />
          <h2 className="desktop-heading-xxs text-ac-white">
            {contactInfo?.text?.title}
          </h2>
        </div>

        {infoItems.length > 0 && (
          <div className="flex flex-col gap-6">
            {infoItems.map((item, i) => (
              <div key={i} className="flex flex-col gap-1">
                <span className="universal-overline text-neutral-orange max-w-[281px] lg:max-w-full">
                  {item?.title}
                </span>
                <span className="universal-body-m text-ac-white">
                  {item?.subtitle}
                </span>
              </div>
            ))}
          </div>
        )}

        {socials && <SocialLinks socials={socials} />}
      </div>

      {/* Form Panel — rendered first on mobile (top), right on desktop */}
      <div className="order-1 flex-1 bg-white px-4 py-10 lg:order-2 lg:px-10 lg:py-20">
        <ContactForm
          title={contactUsForm?.text?.title ?? "Send Us a Message"}
          subtitle={contactUsForm?.text?.subtitle}
          ctaLabel={contactUsForm?.ctaLabel}
          privacyPolicyHref={resolveLinkUrl(contactUsForm?.privacyPolicyLink)}
          termsHref={resolveLinkUrl(contactUsForm?.termsAndConditionLink)}
        />
      </div>
    </section>
  );
}
