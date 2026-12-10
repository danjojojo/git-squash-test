import { MAP_LOCATION_LABEL_OVERRIDES } from "@/lib/constants/map.constants";

export function getMapLocationLabel(location: string): string {
  return MAP_LOCATION_LABEL_OVERRIDES[location] ?? location.replace(/_/g, " ");
}
