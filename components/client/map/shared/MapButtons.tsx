import { CornersOutIcon, PlusIcon, MinusIcon } from "@phosphor-icons/react";
import type { IconWeight } from "@phosphor-icons/react";
import type { MapButtonsProps } from "@/types/sections/map.types";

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
      "border-ayala-blue cursor-pointer rounded-full border p-2 hover:bg-ayala-blue hover:text-ac-white text-ayala-blue transition-colors",
    weight: "thin" as IconWeight,
    size: 32,
  };

  return (
    <div className="flex flex-col lg:gap-4 gap-2 lg:mr-0 md:mr-0 mr-4">
      <button
        className={button.className}
        onClick={onResetZoom}
        disabled={isAtDefaultZoom}
        aria-label="Reset zoom to default"
      >
        <CornersOutIcon
          weight={button.weight}
          size={button.size}
        />
      </button>

      <button
        className={button.className}
        onClick={onZoomIn}
        disabled={isAtMaxZoom}
        aria-label="Zoom in"
      >
        <PlusIcon
          weight={button.weight}
          size={button.size}
        />
      </button>

      <button
        className={button.className}
        onClick={onZoomOut}
        disabled={isAtMinZoom}
        aria-label="Zoom out"
      >
        <MinusIcon
          weight={button.weight}
          size={button.size}
        />
      </button>
    </div>
  );
}
