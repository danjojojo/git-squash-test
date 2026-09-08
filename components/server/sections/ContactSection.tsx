import { View } from "@/components/layout/View";
import { resolveLinkUrl } from "@/lib/url.util";
import { ContactInfo } from "@/components/client/contact-us/ContactInfo";
import { ContactForm } from "@/components/client/contact-us/ContactForm";
import type { ContactSectionProps } from "@/types/sections/contact.types";

export function ContactSection({ data }: ContactSectionProps) {
  const { contactUsForm } = data;

  return (
    <section className="relative flex flex-col lg:flex-row">
      {/* Contact Info Panel — rendered below form on mobile, left on desktop */}
      <View className="relative z-3 mx-auto flex w-full flex-col lg:flex-row">
        <ContactInfo data={data} />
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
        <div />
      </View>
      {/* BG */}
      <div className="absolute top-0 left-0 z-1 flex h-full w-full">
        <div className="bg-ayala-blue z-1 h-full w-1/2" />
        <div className="bg-ac-white z-1 h-full w-1/2" />
      </div>
    </section>
  );
}
