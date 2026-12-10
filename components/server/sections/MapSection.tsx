import { Map } from "@/components/client/map/Map";
import type { MapProps } from "@/types/sections/map.types";

export function MapSection({ data }: MapProps) {
  if (!data) return null;

  return (
    <section className="bg-light-blue w-full">
      <Map data={data} />
    </section>
  );
}
