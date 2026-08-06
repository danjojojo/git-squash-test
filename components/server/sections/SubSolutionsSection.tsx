import { Overline } from "@/components/shared/Overline";
import { resolveMediaUrl } from "@/lib/url.util";
import type { SubSolutionsProps } from "@/types/sections/sub-solutions.types";
import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function SubSolutionsSection({ data }: SubSolutionsProps) {
  if (!data) return null;

  const { text, featuredImage, solutions } = data;
  return (
    <section className="bg-ac-white w-full">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col-reverse lg:flex-row">
        <Image
          src={resolveMediaUrl(featuredImage?.url)}
          alt={featuredImage?.alternativeText || "Sub Solutions"}
          width={595}
          height={599}
          className="mt-auto h-full w-full object-cover lg:min-h-[599px] lg:max-w-[595px]"
        />
        <div className="flex flex-col gap-10 px-4 py-10 lg:gap-[58px] lg:py-20 lg:pr-10 lg:pl-14">
          <div className="flex flex-col gap-6">
            <Overline text={text?.overline} variant="dark" />
            <h2 className="lg:desktop-heading-m mobile-heading-m text-deep-blue">
              {text?.title}
            </h2>
            <p className="lg:desktop-label-s mobile-label-s text-charcoal-gray">
              {text?.subtitle}
            </p>
          </div>
          <div>
            <Accordion defaultValue={[0]}>
              {solutions?.map((solution, index) => (
                <AccordionItem
                  value={index}
                  key={index}
                  className="border-b-light-gray border-b py-6 lg:py-8"
                >
                  <AccordionTrigger className="!no-underline">
                    <span className="lg:!desktop-heading-xxs mobile-heading-xxs text-deep-blue cursor-pointer">
                      {solution?.title}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <span className="lg:desktop-label-s mobile-label-s text-charcoal-gray">
                      {solution?.subtitle}
                    </span>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
