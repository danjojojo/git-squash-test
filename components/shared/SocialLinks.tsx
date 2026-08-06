import Image from "next/image";
import { SocialLinksProps } from "@/types/shared/social-links.types";
import { SOCIAL_PLATFORMS } from "@/lib/constants/shared.constants";

export function SocialLinks({ socials }: SocialLinksProps) {
  const activeLinks = SOCIAL_PLATFORMS.filter((p) => socials[p.key]);

  if (activeLinks.length === 0) return null;

  return (
    <div className="flex items-center gap-4">
      {activeLinks.map((platform) => (
        <a
          key={platform.key}
          href={socials[platform.key] as string}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={platform.label}
          className="focus-visible:ring-ac-white relative block size-10 shrink-0 overflow-hidden outline-none focus-visible:rounded-full focus-visible:ring-2"
        >
          <Image
            src={platform.icon}
            alt={platform.label}
            fill
            className="object-contain"
          />
        </a>
      ))}
    </div>
  );
}
