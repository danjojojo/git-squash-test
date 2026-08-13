"use client";

import {
  HandHeartIcon,
  HandshakeIcon,
  BuildingIcon,
  StarIcon,
  UsersIcon,
} from "@phosphor-icons/react";
import type { IconShapeProps } from "@/types/utils/icons.types";

export function IconShape({ icon }: IconShapeProps) {
  switch (icon) {
    case "HandHeart":
      return <HandHeartIcon className="size-6" />;
    case "Handshake":
      return <HandshakeIcon className="size-6" />;
    case "Buildings":
      return <BuildingIcon className="size-6" />;
    case "Star":
      return <StarIcon className="size-6" />;
    case "UsersFour":
      return <UsersIcon className="size-6" />;
    default:
      return null;
  }
}
