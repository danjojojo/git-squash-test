import { CornersOutIcon, PlusIcon, MinusIcon } from "@phosphor-icons/react";
import type { IconWeight } from "@phosphor-icons/react";
import type { MapButtonsProps } from "@/types/sections/map.types";
import { GSAPFade } from "@/components/shared/GSAPFade";

export function MapButtons({
  onZoomIn,
  onZoomOut,
  onResetZoom,
  isAtDefaultZoom,
  isAtMaxZoom,
  isAtMinZoom,
}: MapButtonsProps) {
  const button = {
    className:
      "border-ayala-blue cursor-pointer rounded-full border p-2 hover:bg-ayala-blue hover:text-ac-white text-ayala-blue transition-colors fade-to-top",
    weight: "thin" as IconWeight,
    size: 32,
  };

  return (
    <GSAPFade flow="fade-to-top" stagger={0.1}>
      <div className="mr-4 flex flex-col gap-2 md:mr-0 lg:mr-0 lg:gap-4">
        <button
          className={button.className}
          onClick={onResetZoom}
          disabled={isAtDefaultZoom}
          aria-label="Reset zoom to default"
        >
          <CornersOutIcon weight={button.weight} size={button.size} />
        </button>

        <button
          className={button.className}
          onClick={onZoomIn}
          disabled={isAtMaxZoom}
          aria-label="Zoom in"
        >
          <PlusIcon weight={button.weight} size={button.size} />
        </button>

        <button
          className={button.className}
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
