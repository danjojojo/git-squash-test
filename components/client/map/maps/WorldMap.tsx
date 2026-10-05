"use client";

import "@/styles/map.css";
import Image from "next/image";
import { useMapZoom } from "@/hooks/useMap";
import { MapPins } from "../shared/MapPins";
import { MapButtons } from "../shared/MapButtons";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { useMapPinContext } from "@/contexts/map-pin.context";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

export function WorldMap() {
  const { scale } = useMapPinContext();
  return (
    <div className="relative h-full max-h-[600px] w-full flex-1">
      <div className="w-full overflow-hidden">
        <TransformWrapper
          initialScale={1}
          initialPositionX={0}
          initialPositionY={0}
          minScale={1}
          maxScale={5}
          wheel={{ disabled: true }}
          pinch={{ step: 3 }}
          centerZoomedOut
          panning={{ velocityDisabled: true, disabled: scale === 1 }}
          doubleClick={{ disabled: true }}
        >
          <MapContent />
        </TransformWrapper>
      </div>
    </div>
  );
}

function MapContent() {
  const {
    zoomValue,
    handleZoomIn,
    handleZoomOut,
    handleResetZoom,
    isAtDefaultZoom,
    isAtMaxZoom,
    isAtMinZoom,
  } = useMapZoom();

  return (
    <div className="relative h-full w-full">
      <div className="absolute top-0 right-0 z-20 h-fit w-fit lg:top-auto lg:right-auto lg:bottom-0 lg:ml-20">
        <MapButtons
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onResetZoom={handleResetZoom}
          isAtDefaultZoom={isAtDefaultZoom}
          isAtMaxZoom={isAtMaxZoom}
          isAtMinZoom={isAtMinZoom}
        />
      </div>
      <div className="flex justify-center">
        <TransformComponent
          wrapperClass={zoomValue !== 1 ? "map-inset-shadow" : ""}
        >
          <GSAPFade
            flow="fade-to-top"
            stagger={0.1}
            triggerOnMount
            className="relative aspect-[1200/600] w-full"
          >
            <MapPins type="international" />
            <Image
              src="/visuals/maps/world_map_highlighted.svg"
              alt="Philippine Map"
              className="fade-to-top lg:max-w-[1200px]object-cover aspect-[1200/600] h-full w-screen md:w-screen xl:max-h-[600px] xl:max-w-[1200px]"
              width={1200}
              height={600}
              loading="eager"
              draggable={false}
            />
          </GSAPFade>
        </TransformComponent>
      </div>
    </div>
  );
}
