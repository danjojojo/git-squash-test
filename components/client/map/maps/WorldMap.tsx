"use client";
import Image from "next/image";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { useMapZoom } from "@/hooks/useMap";
import { MapPins } from "../shared/MapPins";

export function WorldMap() {
  return (
    <div className="relative h-full max-h-[600px] w-full flex-1">
      <div className="w-full overflow-hidden">
        <TransformWrapper
          initialScale={1}
          initialPositionX={0}
          initialPositionY={0}
          minScale={1}
          maxScale={3}
          wheel={{ disabled: true }}
          pinch={{ step: 0.2 }}
          centerZoomedOut
          panning={{ velocityDisabled: true }}
          doubleClick={{ disabled: false }}
        >
          <MapContent />
        </TransformWrapper>
      </div>
    </div>
  );
}

function MapContent() {
  const { zoomValue } = useMapZoom();

  return (
    <div className="relative h-full w-full">
      <div className="flex justify-center">
        <TransformComponent
          wrapperClass={zoomValue !== 1 ? "map-inset-shadow" : ""}
        >
          <MapPins type="international" />
          <Image
            src="/assets/maps/world_map_highlighted.svg"
            alt="Philippine Map"
            className="h-auto w-full object-contain lg:h-[600px]"
            width={375}
            height={518}
            draggable={false}
            loading="lazy"
          />
        </TransformComponent>
      </div>
    </div>
  );
}
