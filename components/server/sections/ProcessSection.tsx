import { Overline } from "@/components/shared/Overline";
import { resolveMediaUrl } from "@/lib/url.util";
import type { ProcessProps } from "@/types/sections/process.types";
import Image from "next/image";

export function ProcessSection({ data }: ProcessProps) {
  if (!data) return null;
  const { text, processes } = data;

  return (
    <section className="bg-light-blue w-full">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-16 px-4 pt-10 lg:flex-row lg:gap-0 lg:px-10 lg:pt-20">
        <div className="flex w-full flex-col gap-6 lg:max-w-[475px]">
          <Overline text={text?.overline} variant="dark" />
          <h2 className="lg:desktop-heading-m mobile-heading-m text-deep-blue">
            {text?.title}
          </h2>
          <p className="lg:desktop-label-s mobile-label-s text-charcoal-gray">
            {text?.subtitle}
          </p>
        </div>
        {processes && processes.length > 0 && (
          <div className="flex w-full flex-col items-center justify-end">
            {processes.map((process, index) => (
              <div
                className="flex w-full flex-row justify-end gap-5"
                key={index}
              >
                <div className="lg:w-[93px]">
                  <div className="bg-ac-orange mx-auto flex h-10 w-10 items-center justify-center rounded-full">
                    <span className="text-ac-white lg:desktop-label-s mobile-label-s">
                      {index + 1}
                    </span>
                  </div>
                  <div className="border-light-gray mx-auto h-full w-0 border" />
                </div>
                <div className="bg-ac-white mb-6 flex w-full flex-col lg:max-w-[672px] lg:flex-row lg:gap-5 lg:p-4">
                  {process?.image?.url && (
                    <Image
                      src={resolveMediaUrl(process.image.url)}
                      alt={process?.text?.title ?? `Process ${index + 1}`}
                      width={194}
                      height={109}
                      className="h-[120px] w-full object-cover lg:h-[109px] lg:w-[194px]"
                    />
                  )}
                  <div className="flex flex-col gap-4 p-4 lg:p-0">
                    <p className="universal-overline text-dark-gray">
                      {text?.overline}
                    </p>
                    <h3 className="lg:desktop-label-l mobile-label-l text-deep-blue">
                      {text?.title}
                    </h3>
                    <p className="universal-body-m text-charcoal-gray">
                      {text?.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
