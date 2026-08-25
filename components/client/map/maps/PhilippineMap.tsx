"use client";
import Image from "next/image";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { useGlobal } from "@/contexts/global.context";
import { useMapZoom } from "@/hooks/useMap";
import { MapButtons } from "../shared/MapButtons";
import { Filter } from "../filters/Filter";
import { MapPins } from "../shared/MapPins";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { useMapPinContext } from "@/contexts/map-pin.context";

export function PhilippineMap() {
  const { map } = useGlobal();
  const { scale } = useMapPinContext();

  return (
    <div className="relative h-full max-h-[600px] w-full lg:w-[670px]">
      {map?.mapDomesticServices && <Filter />}
      <div className="w-full overflow-hidden lg:ml-auto">
        <TransformWrapper
          initialScale={1}
          initialPositionX={0}
          initialPositionY={0}
          minScale={1}
          maxScale={3}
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
      <div className="fade-to-top flex w-full justify-center lg:ml-auto lg:w-[404px]">
        <TransformComponent
          wrapperClass={zoomValue !== 1 ? "map-inset-shadow" : ""}
        >
          <GSAPFade flow="fade-to-top" stagger={0.1} delay={0.3}>
            <MapPins type="domestic" />
          </GSAPFade>

          <GSAPFade flow="fade-to-top" stagger={0.1}>
            <Image
              src="/visuals/maps/philippine_map_highlighted.svg"
              alt="Philippine Map"
              className="fade-to-top h-[518px] w-[375px] object-cover md:h-[600px] md:w-[404px] lg:h-[600px] lg:w-[404px]"
              width={375}
              height={518}
              draggable={false}
            />
          </GSAPFade>
        </TransformComponent>
      </div>
    </div>
  );
}
