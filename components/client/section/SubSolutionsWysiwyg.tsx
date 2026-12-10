"use client";

import "@/styles/ckeditor.css";
import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { sanitizeCkeditorHtml } from "@/lib/sanitize.util";
import { View } from "@/components/layout/View";
import { CaretDownIcon } from "@phosphor-icons/react";
import { resolveMediaFormatUrl } from "@/lib/url.util";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { Overline } from "@/components/shared/Overline";
import { VerticalLine } from "@/lib/lines/vertical-line-util";
import type { SubSolutionsWysiwygProps } from "@/types/sections/sub-solutions.types";

export function SubSolutionsWysiwyg({ data }: SubSolutionsWysiwygProps) {
  const { text, featuredImage, solutions } = data;

  return (
    <View className="relative mx-auto flex w-full flex-col-reverse lg:flex-row">
      <VerticalLine className="border-deep-blue" />
      <Image
        src={resolveMediaFormatUrl(featuredImage, "large")}
        alt={featuredImage?.alternativeText || "Sub Solutions"}
        width={595}
        height={599}
        className="relative z-3 mt-auto h-full w-full object-cover lg:min-h-[599px] lg:max-w-[400px] xl:max-w-[595px]"
      />
      <div className="flex flex-col gap-10 px-4 py-10 lg:gap-[58px] lg:py-20 lg:pr-10 lg:pl-14">
        <GSAPFade
          flow="fade-to-top"
          stagger={0.2}
          className="flex flex-col gap-6 lg:max-w-[690px] xl:max-w-[900px]"
        >
          <Overline
            text={text?.overline}
            variant="dark"
            className="fade-to-top"
          />
          <h2 className="lg:desktop-heading-m mobile-heading-m text-deep-blue fade-to-top">
            {text?.title}
          </h2>
          <p className="lg:desktop-label-s mobile-label-s text-charcoal-gray fade-to-top">
            {text?.subtitle}
          </p>
        </GSAPFade>
        <GSAPFade flow="fade-to-top" stagger={0.2}>
          <Accordion defaultValue={[0]}>
            {solutions?.map((solution, index) => (
              <AccordionItem
                value={index}
                key={index}
                className="border-b-light-gray border-b py-6 lg:py-8"
              >
                <AccordionTrigger className="flex items-center justify-between !no-underline">
                  <span className="lg:!desktop-heading-xxs mobile-heading-xxs text-deep-blue fade-to-top cursor-pointer">
                    {solution?.title}
                  </span>
                  <CaretDownIcon className="text-ayala-blue ml-auto h-auto w-[32px] transition-transform duration-300 group-aria-expanded/accordion-trigger:rotate-180" />
                </AccordionTrigger>
                <AccordionContent>
                  <div
                    className="ckeditor-content sub-solutions-wysiwyg-content lg:desktop-label-s mobile-label-s text-charcoal-gray"
                    dangerouslySetInnerHTML={{
                      __html: solution?.wysiwyg
                        ? sanitizeCkeditorHtml(solution.wysiwyg).trim()
                        : "",
                    }}
                  />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </GSAPFade>
      </div>
    </View>
  );
}
