import { cn } from "@/lib/utils";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { CornersOutIcon, PlusIcon, MinusIcon } from "@phosphor-icons/react";
import type { MapButtonsProps } from "@/types/sections/map.types";
import type { IconWeight } from "@phosphor-icons/react";

export function MapButtons({
  onZoomIn,
  onZoomOut,
  onResetZoom,
  isAtDefaultZoom,
  isAtMaxZoom,
  isAtMinZoom,
  triggerOnMount = false,
}: MapButtonsProps) {
  const button = {
    className:
      "border-ayala-blue cursor-pointer rounded-full border p-2 hover:bg-ayala-blue hover:text-ac-white text-ayala-blue transition-colors fade-to-top",
    weight: "thin" as IconWeight,
    size: 32,
    disabled:
      "hover:text-ayala-blue text-ayala-blue cursor-default hover:bg-transparent",
  };

  return (
    <GSAPFade flow="fade-to-top" stagger={0.1} triggerOnMount={triggerOnMount}>
      <div className="mr-4 flex flex-col gap-2 md:mr-0 lg:mr-0 lg:gap-4">
        <button
          className={cn(button.className, isAtDefaultZoom && button.disabled)}
          onClick={onResetZoom}
          disabled={isAtDefaultZoom}
          aria-label="Reset zoom to default"
        >
          <CornersOutIcon weight={button.weight} size={button.size} />
        </button>

        <button
          className={cn(button.className, isAtMaxZoom && button.disabled)}
          onClick={onZoomIn}
          disabled={isAtMaxZoom}
          aria-label="Zoom in"
        >
          <PlusIcon weight={button.weight} size={button.size} />
        </button>

        <button
          className={cn(button.className, isAtMinZoom && button.disabled)}
          onClick={onZoomOut}
          disabled={isAtMinZoom}
          aria-label="Zoom out"
        >
          <MinusIcon weight={button.weight} size={button.size} />
        </button>
      </div>
    </GSAPFade>
  );
}
