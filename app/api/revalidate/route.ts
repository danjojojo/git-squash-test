import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { TAG_MAP } from "@/lib/constants/revalidate.constants";
import type { TagMapUid, TagName } from "@/types/revalidate.types";

export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-webhook-secret");
  if (secret !== process.env.STRAPI_WEBHOOK_SECRET) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  const body = await req.json();

  const event = body?.event;
  if (event === "trigger-test") {
    return NextResponse.json({ message: "Revalidation test successful." });
  }

  const uid = body?.uid;
  if (!isValidTagMapUid(uid)) {
    return NextResponse.json(
      { revalidated: false, message: "Invalid uid" },
      { status: 400 }
    );
  }

  const tag: TagName | undefined = TAG_MAP[uid];

  if (tag) {
    maxRevalidateTag(tag);
    RELATED_TAGS[tag]?.forEach(maxRevalidateTag);
    return NextResponse.json({ revalidated: true, tag });
  }

  return NextResponse.json({ revalidated: false, message: "No matching tag" });
}

function isValidTagMapUid(uid: unknown): uid is TagMapUid {
  return typeof uid === "string" && uid in TAG_MAP;
}

function maxRevalidateTag(tag: TagName) {
  return revalidateTag(tag, "max");
}

const RELATED_TAGS: Partial<Record<TagName, readonly TagName[]>> = {
  brands: ["services", "industries", "pages"],
  certifications: ["services", "pages"],
  resources: ["services", "industries", "pages"],
  testimonials: ["industries", "pages"],
  services: ["industries", "pages", "header", "footer", "map"],
  industries: ["services", "pages", "header"],
  stories: ["services", "industries", "pages"],
  "stories-types": ["stories", "pages"],
  "stories-categories": ["stories", "services", "industries", "pages"],
  "job-postings": ["pages"],
  "job-postings-employment-types": ["job-postings", "pages"],
  "job-postings-seniority-levels": ["job-postings", "pages"],
  "job-posting-categories": ["job-postings", "pages"],
  map: ["services", "pages"],
  offices: ["pages"],
  officers: ["pages"],
  "offices-types": ["pages"],
};
