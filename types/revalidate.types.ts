import { TAG_MAP } from "@/lib/constants/revalidate.constants";

export type TagMapUid = keyof typeof TAG_MAP;
export type TagName = (typeof TAG_MAP)[keyof typeof TAG_MAP];
