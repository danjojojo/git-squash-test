"use client";
import Image from "next/image";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { useMapZoom } from "@/hooks/useMap";
import { MapPins } from "../shared/MapPins";
import { GSAPFade } from "@/components/shared/GSAPFade";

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
          pinch={{ disabled: true }}
          centerZoomedOut
          panning={{ velocityDisabled: true }}
          doubleClick={{ disabled: true }}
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
          <GSAPFade flow="fade-to-top" stagger={0.1} delay={0.3} triggerOnMount>
            <MapPins type="international" />
          </GSAPFade>

          <GSAPFade flow="fade-to-top" stagger={0.1} triggerOnMount>
            <Image
              src="/visuals/maps/world_map_highlighted.svg"
              alt="Philippine Map"
              className="fade-to-top h-auto w-full object-contain lg:h-[600px]"
              width={1200}
              height={600}
              draggable={false}
            />
          </GSAPFade>
        </TransformComponent>
      </div>
    </div>
  );
}
