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
    switch (tag) {
      case "brands":
        maxRevalidateTag("services");
        maxRevalidateTag("industries");
        break;
      case "certifications":
        maxRevalidateTag("pages");
        maxRevalidateTag("services");
        break;
      case "job-postings-employment-types":
      case "job-postings-seniority-levels":
        maxRevalidateTag("job-postings");
        break;
      case "job-posting-categories":
        maxRevalidateTag("job-postings");
        maxRevalidateTag(tag);
        break;
      case "testimonials":
        maxRevalidateTag("industries");
        maxRevalidateTag("pages");
        break;
      case "offices":
      case "officers":
      case "offices-types":
        maxRevalidateTag("pages");
        break;
      default:
        break;
    }
    maxRevalidateTag(tag);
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
