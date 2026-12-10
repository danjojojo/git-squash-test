import type { BenefitCardProps } from "@/types/sections/benefits.types";
import { IconShape } from "@/lib/icons.util";

export function BenefitCard({ icon, title, subtitle }: BenefitCardProps) {
  return (
    <div className="flex flex-1 flex-col gap-6 px-6 py-10">
      <div className="bg-ayala-blue text-ac-white flex size-14 shrink-0 items-center justify-center rounded-full">
        <IconShape icon={icon} />
      </div>
      <div className="flex flex-col gap-3">
        <p className="mobile-label-l lg:desktop-label-l text-deep-blue text-[24px] lg:text-[32px]">
          {title}
        </p>
        <p className="universal-body-l text-charcoal-gray text-[18px] lg:text-[20px]">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
