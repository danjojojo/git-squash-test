import Link from "next/link";
import Image from "next/image";
import { GSAPFade } from "./GSAPFade";
import { SOCIAL_PLATFORMS } from "@/lib/constants/shared.constants";
import type { SocialLinksProps } from "@/types/shared/social-links.types";

export function SocialLinks({ socials }: SocialLinksProps) {
  const activeLinks = SOCIAL_PLATFORMS.filter((p) => socials[p.key]);

  if (activeLinks.length === 0) return null;

  return (
    <GSAPFade flow="fade-to-top" stagger={0.1}>
      <div className="flex items-center gap-4">
        {activeLinks.map((platform) => (
          <Link
            key={platform.key}
            href={socials[platform.key] as string}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={platform.label}
            className="focus-visible:ring-ac-white fade-to-top relative block size-10 shrink-0 overflow-hidden outline-none focus-visible:rounded-full focus-visible:ring-2"
          >
            <Image
              src={platform.icon}
              alt={platform.label}
              fill
              className="object-contain"
            />
          </Link>
        ))}
      </div>
    </GSAPFade>
  );
}
