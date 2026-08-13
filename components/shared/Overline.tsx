import { OverlineProps } from "@/types/shared/overline.types";

export function Overline({
  text,
  className,
  variant = "light",
}: OverlineProps) {
  if (!text) return null;

  return (
    <div
      className={`flex items-center gap-2${className ? ` ${className}` : ""}`}
    >
      <div className="bg-ac-orange size-[11px] shrink-0" aria-hidden />
      <span
        className={`universal-overline ${
          variant === "dark" ? "text-deep-blue" : "text-ac-white"
        }`}
      >
        {text}
      </span>
    </div>
  );
}
