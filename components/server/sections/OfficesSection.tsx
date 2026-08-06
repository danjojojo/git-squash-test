import { Overline } from "@/components/shared/Overline";
import { CopyPhoneButton } from "@/components/client/contact-us/CopyPhoneButton";
import { OfficesProps } from "@/types/sections/offices.types";

export function OfficesSection({ data }: OfficesProps) {
  const { text, offices } = data;

  return (
    <section className="bg-light-blue w-full px-4 py-10 lg:px-10 lg:py-20">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-16">
        {text && (
          <div className="flex w-full max-w-[805px] flex-col items-center gap-6 text-center">
            <Overline text={text.overline} variant="dark" />
            <h2 className="mobile-heading-s lg:desktop-heading-s text-deep-blue w-full">
              {text.title}
            </h2>
          </div>
        )}

        {offices && offices.length > 0 && (
          <div className="grid w-full grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-4">
            {offices.map((office, index) => {
              if (!office) return null;
              return (
                <div
                  key={index}
                  className="bg-ac-white border-light-gray flex flex-col gap-4 border p-[25px]"
                >
                  {office.type?.name && (
                    <div className="bg-light-blue self-start rounded-full px-2 py-1">
                      <span className="universal-body-s text-ayala-blue whitespace-nowrap">
                        {office.type.name}
                      </span>
                    </div>
                  )}
                  <p className="text-deep-blue text-[28px] leading-[1.2] font-[var(--font-aptos-light)] tracking-[-1.4px]">
                    {office.title}
                  </p>
                  <p className="universal-body-s text-charcoal-gray">
                    {office.location}
                  </p>
                  <CopyPhoneButton phoneNumber={office.contactNumber} />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
