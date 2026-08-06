import { Enum_Componentcardcardicon_Icon } from "@/lib/graphql/generated/graphql";
import { HandHeart, Handshake, Building, Star, Users } from "lucide-react";

export function IconShape({
  icon,
}: {
  icon: Enum_Componentcardcardicon_Icon | null;
}) {
  switch (icon) {
    case "HandHeart":
      return <HandHeart className="size-6" />;
    case "Handshake":
      return <Handshake className="size-6" />;
    case "Buildings":
      return <Building className="size-6" />;
    case "Star":
      return <Star className="size-6" />;
    case "UsersFour":
      return <Users className="size-6" />;
    default:
      return null;
  }
}
