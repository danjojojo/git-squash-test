"use client";

import type { FooterColumnProps } from "@/types/layout/footer.types";
import Link from "next/link";
import { GSAPFade } from "@/components/shared/GSAPFade";

export function FooterColumn({
  title,
  links,
  linkPrefix = "",
}: FooterColumnProps) {
  return (
    <GSAPFade flow="fade-to-top" stagger={0.1} delay={0.3}>
      <div className="flex flex-col gap-4">
        <p className="fade-to-top desktop-label-m text-ac-white max-lg:text-[18px] max-lg:leading-[1.2] max-lg:tracking-[-0.9px]">
          {title}
        </p>
        <ul className="flex flex-col gap-4 max-lg:gap-2">
          {links.map((item) => (
            <li key={item.slug}>
              <Link
                href={`${linkPrefix}/${item.slug}`}
                className="universal-button-l text-ac-white hover:text-light-blue focus-visible:ring-ac-white fade-to-top rounded capitalize transition-colors outline-none focus-visible:ring-2"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </GSAPFade>
  );
}
