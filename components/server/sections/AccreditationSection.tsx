import { Overline } from "@/components/shared/Overline";
import { resolveMediaUrl } from "@/lib/url.util";
import type { AccreditationProps } from "@/types/sections/accreditation.types";
import Image from "next/image";

export function AccreditationSection({ data }: AccreditationProps) {
  if (!data) return null;
  const { text, certifications } = data;
  return (
    <section className="bg-ayala-blue w-full">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center gap-16 px-4 py-10 lg:px-10 lg:py-20">
        <div className="flex w-full flex-col items-center justify-center gap-6">
          <Overline text={text?.overline} />
          <h2 className="lg:desktop-heading-m mobile-heading-m w-full max-w-[900px] text-center">
            {text?.title}
          </h2>
          <p className="lg:desktop-label-s mobile-label-s w-full max-w-[554px] text-center">
            {text?.subtitle}
          </p>
        </div>
        {certifications && certifications.length > 0 && (
          <div className="flex h-full flex-row flex-wrap items-center justify-center">
            {certifications.map((certification, index) => (
              <div
                className="flex h-full w-full flex-col gap-6 lg:p-10 p-4 lg:w-[453px] border border-ac-white/75 lg:not-last:border-r-0"
                key={index}
              >
                {certification?.logo?.url && (
                  <Image
                    src={resolveMediaUrl(certification.logo.url)}
                    alt={certification.title}
                    width={120}
                    height={120}
                    className="object-contain lg:h-30 lg:w-30 h-16 w-16"
                  />
                )}
                <div className="flex flex-col gap-4">
                  <p className="lg:desktop-label-l mobile-label-l text-ac-white">
                    {certification?.title}
                  </p>
                  <p className="universal-body-l text-ac-white">
                    {certification?.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
