"use client";

import {
  BuildingIcon,
  CopyIcon,
  HandHeartIcon,
  HandshakeIcon,
  MoneyIcon,
  ScalesIcon,
  StarIcon,
  TruckIcon,
  UsersFourIcon,
} from "@phosphor-icons/react";
import type { IconShapeProps } from "@/types/utils/icons.types";

export function IconShape({ icon }: IconShapeProps) {
  switch (icon) {
    case "Buildings":
      return <BuildingIcon className="size-6" />;
    case "Copy":
      return <CopyIcon className="size-6" />;
    case "HandHeart":
      return <HandHeartIcon className="size-6" />;
    case "Handshake":
      return <HandshakeIcon className="size-6" />;
    case "Money":
      return <MoneyIcon className="size-6" />;
    case "Scales":
      return <ScalesIcon className="size-6" />;
    case "Star":
      return <StarIcon className="size-6" />;
    case "Truck":
      return <TruckIcon className="size-6" />;
    case "UsersFour":
      return <UsersFourIcon className="size-6" />;
    default:
      return null;
  }
}
