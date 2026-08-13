import type { JobTagProps } from "@/types/careers/job-tag.types";

export function JobTag({ label, variant }: JobTagProps) {
  return (
    <span
      className={`universal-body-s shrink-0 rounded-full px-2 py-1 whitespace-nowrap ${
        variant === "neutral"
          ? "text-charcoal-gray bg-[#dedede]"
          : "bg-light-blue text-ayala-blue"
      }`}
    >
      {label}
    </span>
  );
}
